/* ================================================================
 * Pátio · CONTAS A PAGAR
 * Aba "Contas a pagar" no Financeiro: lançar (única, todo mês ou parcelada),
 * pagar (com opção de tirar do caixa), desfazer e cancelar.
 * Desenvolvido por Adilton Andre · adiltonandre@gmail.com
 * ================================================================ */
(function () {
  var CAT_PAGAR = { FORNECEDORES: 'Fornecedores / peças', ALUGUEL: 'Aluguel', ENERGIA_AGUA: 'Luz e água', TELEFONE_INTERNET: 'Telefone e internet', SALARIOS: 'Salários', IMPOSTOS: 'Impostos e taxas', FERRAMENTAS: 'Ferramentas', MANUTENCAO: 'Manutenção', OUTROS: 'Outras' };
  var ST_CP = { ABERTA: ['warn', 'A pagar'], VENCIDA: ['bad', 'Vencida'], HOJE: ['bad', 'Vence hoje'], PAGA: ['ok', 'Paga'], CANCELADA: ['', 'Cancelada'] };
  var FORMAS_PAGAR = [['PIX', 'PIX'], ['BOLETO', 'Boleto'], ['DINHEIRO', 'Dinheiro'], ['CARTAO_DEBITO', 'Cartão de débito'], ['CARTAO_CREDITO', 'Cartão de crédito'], ['OUTROS', 'Outros']];

  function contas() { return (S.d && S.d.contas_pagar) || []; }
  function stConta(c) {
    if (c.status !== 'ABERTA') return c.status;
    var d = String(c.data_vencimento), h = hoje();
    return d < h ? 'VENCIDA' : d === h ? 'HOJE' : 'ABERTA';
  }
  function abertas() { return contas().filter(function (c) { return c.status === 'ABERTA'; }).sort(function (a, b) { return String(a.data_vencimento).localeCompare(String(b.data_vencimento)); }); }
  function nomeForn(id) { var f = id && by('fornecedores', 'id_fornecedor', id); return f ? (f.nome_fantasia || f.razao_social) : ''; }
  function guardar(lista) { (lista || []).forEach(function (c) { upsert('contas_pagar', 'id_conta', c); }); }
  function soma(l, k) { return l.reduce(function (s, c) { return s + num(c[k || 'valor']); }, 0); }

  function corpo() {
    var f = S.f.pagar_f || 'ABERTAS', mes = S.f.fin_mes || hoje().slice(0, 7);
    var ab = abertas(), venc = ab.filter(function (c) { return stConta(c) === 'VENCIDA' || stConta(c) === 'HOJE'; });
    var fim7 = (function () { var d = new Date(hoje() + 'T12:00:00'); d.setDate(d.getDate() + 7); return d.toISOString().slice(0, 10); })();
    var semana = ab.filter(function (c) { return String(c.data_vencimento) > hoje() && String(c.data_vencimento) <= fim7; });
    var pagasMes = contas().filter(function (c) { return c.status === 'PAGA' && String(c.data_pagamento).slice(0, 7) === mes; });
    var lista = f === 'ABERTAS' ? ab : f === 'PAGAS' ? pagasMes.slice().sort(function (a, b) { return String(b.data_pagamento).localeCompare(String(a.data_pagamento)); })
      : contas().filter(function (c) { return String(c.data_vencimento).slice(0, 7) === mes; }).sort(function (a, b) { return String(a.data_vencimento).localeCompare(String(b.data_vencimento)); });
    var filtros = [['ABERTAS', 'Em aberto', ab.length], ['PAGAS', 'Pagas no mês', pagasMes.length], ['MES', 'Vencem no mês', null]];
    return '<div class="grid g-kpi" style="margin-bottom:14px">' +
      '<div class="card kpi"><div class="lbl">Vencidas e de hoje</div><div class="val" style="' + (venc.length ? 'color:var(--bad)' : '') + '">' + brl(soma(venc)) + '</div><div class="sub">' + venc.length + ' conta(s)</div></div>' +
      '<div class="card kpi"><div class="lbl">Próximos 7 dias</div><div class="val">' + brl(soma(semana)) + '</div><div class="sub">' + semana.length + ' conta(s)</div></div>' +
      '<div class="card kpi"><div class="lbl">Total em aberto</div><div class="val">' + brl(soma(ab)) + '</div><div class="sub">' + ab.length + ' conta(s)</div></div>' +
      '<div class="card kpi"><div class="lbl">Pago em ' + mesNome(mes) + '</div><div class="val">' + brl(soma(pagasMes, 'valor_pago')) + '</div><div class="sub">' + pagasMes.length + ' conta(s)</div></div></div>' +
      '<div class="toolbar"><div class="tabs sm" id="cpf">' + filtros.map(function (x) { return '<button data-act="pagar-filtro" data-f="' + x[0] + '" class="' + (f === x[0] ? 'on' : '') + '">' + x[1] + (x[2] !== null ? ' <span class="n">' + x[2] + '</span>' : '') + '</button>'; }).join('') + '</div></div>' +
      '<div class="card">' + (lista.length ? tabelaHTML([
        { h: f === 'PAGAS' ? 'Pago em' : 'Vencimento', first: true, f: function (c) { return '<span class="strong">' + dBR(f === 'PAGAS' ? c.data_pagamento : c.data_vencimento) + '</span>'; } },
        { h: 'Conta', f: function (c) { var fo = nomeForn(c.id_fornecedor); return '<span class="strong">' + esc(c.descricao) + (c.total_parcelas ? ' · ' + c.parcela + '/' + c.total_parcelas : '') + '</span><span class="sub">' + esc([CAT_PAGAR[c.categoria] || c.categoria, fo && fo !== c.descricao && c.descricao.indexOf(fo) < 0 ? fo : '', c.documento ? 'doc. ' + c.documento : ''].filter(Boolean).join(' · ')) + '</span>'; } },
        { h: 'Status', pos: true, f: function (c) { return pill(ST_CP, stConta(c)); } },
        { h: 'Valor', cls: 'r', l: 'Valor', f: function (c) { return '<b class="num">' + brl(c.status === 'PAGA' ? c.valor_pago : c.valor) + '</b>'; } },
        { h: '', cls: 'r', f: function (c) { return c.status === 'ABERTA' && pode('CONTAS_PAGAR', 'ATUALIZAR') ? '<div class="row-act"><button class="btn sm ok" data-act="pagar-baixar" data-id="' + c.id_conta + '">' + ic('check', 'sm') + 'Pagar</button></div>' : ''; } }
      ], lista, function (c) { return 'class="click" data-act="pagar-abrir" data-id="' + c.id_conta + '"'; })
        : vazio('wallet', f === 'ABERTAS' ? 'Nenhuma conta a pagar em aberto' : 'Nenhuma conta aqui', '<span>Lance aluguel, luz, fornecedores e boletos. Os boletos da nota fiscal de compra entram sozinhos.</span>',
          pode('CONTAS_PAGAR', 'CRIAR') ? '<button class="btn primary" data-act="pagar-nova">' + ic('plus', 'sm') + 'Nova conta a pagar</button>' : '')) + '</div>';
  }

  ACT['pagar-ver'] = function () { S.f.fin_aba = 'PAG'; S.f.pagar_f = 'ABERTAS'; go('financeiro'); };
  ACT['pagar-filtro'] = function (d) { S.f.pagar_f = d.f; render(); };

  /* ---------- lançar / editar ---------- */
  function formConta(c) {
    var novo = !c; c = c || { categoria: 'FORNECEDORES', data_vencimento: hoje() };
    var forns = S.d.fornecedores.filter(function (f) { return f.status !== 'INATIVO' || f.id_fornecedor === c.id_fornecedor; })
      .sort(function (a, b) { return String(a.nome_fantasia || a.razao_social).localeCompare(String(b.nome_fantasia || b.razao_social)); });
    var campos = [
      { k: 'descricao', l: 'Descrição', c: 'c6', max: 150, ph: 'Ex.: Aluguel, Conta de luz, Peças Norte', hint: 'Se escolher o fornecedor, pode deixar em branco.' },
      { k: 'id_fornecedor', l: 'Fornecedor (se tiver)', t: 'select', c: 'c3', opts: [['', '— Nenhum —']].concat(forns.map(function (f) { return [f.id_fornecedor, f.nome_fantasia || f.razao_social]; })) },
      { k: 'categoria', l: 'Tipo de conta', t: 'select', c: 'c3', opts: Object.keys(CAT_PAGAR).map(function (k) { return [k, CAT_PAGAR[k]]; }) },
      { k: 'valor', l: novo ? 'Valor (de cada mês, ou o total se for parcelado)' : 'Valor', t: 'money', req: 1, c: 'c3' },
      { k: 'data_vencimento', l: novo ? 'Vencimento (1º)' : 'Vencimento', t: 'date', req: 1, c: 'c3' },
      { k: 'documento', l: 'Nº do boleto ou documento', c: 'c3', max: 60, hint: 'Ajuda a não lançar o mesmo boleto duas vezes.' },
      { k: 'obs', l: 'Observações', t: 'textarea', c: 'c6', rows: 2, max: 500 }
    ];
    var repetir = novo ? '<div class="form-sec">Repetir</div><div class="form-grid"><div class="field c3"><label>Como é esta conta?</label><div class="seg" id="cp-modo"><label><input type="radio" name="cp-modo" value="UMA" checked><span>Só uma vez</span></label><label><input type="radio" name="cp-modo" value="MENSAL"><span>Todo mês</span></label><label><input type="radio" name="cp-modo" value="PARCELAS"><span>Parcelada</span></label></div></div>' +
      '<div class="field c3" id="cp-nbox" style="display:none"><label for="cp-n" id="cp-nl">Quantos meses?</label><input class="inp r" id="cp-n" inputmode="numeric" data-mask="int" value="12"><span class="hint" id="cp-nh"></span></div></div>' : '';
    modal({
      title: novo ? 'Nova conta a pagar' : 'Editar conta a pagar', cls: 'lg',
      body: formHTML(campos, c) + repetir,
      foot: '<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="salvar">' + ic('check', 'sm') + 'Salvar</button>',
      onMount: function (el, close) {
        function dica() {
          var m = $('input[name="cp-modo"]:checked', el); if (!m) return;
          $('#cp-nbox', el).style.display = m.value === 'UMA' ? 'none' : '';
          $('#cp-nl', el).textContent = m.value === 'PARCELAS' ? 'Em quantas parcelas?' : 'Por quantos meses?';
          var n = parseInt($('#cp-n', el).value, 10) || 0, v = num($('#f_valor', el).value);
          $('#cp-nh', el).textContent = m.value === 'PARCELAS' && n > 1 && v ? n + ' parcelas de ' + brl(v / n) + ' (total ' + brl(v) + ')' : m.value === 'MENSAL' && n > 1 && v ? n + ' contas de ' + brl(v) + ', uma por mês' : '';
        }
        el.addEventListener('input', dica); el.addEventListener('change', dica);
        function salvar(confirmado) {
          var reg; try { reg = lerForm(el, campos); } catch (e) { return erro(e); }
          if (!novo) reg.id_conta = c.id_conta;
          var m = $('input[name="cp-modo"]:checked', el), modo = m ? m.value : 'UMA', n = modo === 'UMA' ? 1 : parseInt($('#cp-n', el).value, 10) || 0;
          if (modo !== 'UMA' && (n < 2 || n > 60)) { $('#cp-n', el).classList.add('invalid'); return erro(new Error('Informe de 2 a 60 ' + (modo === 'PARCELAS' ? 'parcelas.' : 'meses.'))); }
          busy($('#salvar', el), function () {
            return api('pagar.salvar', { conta: reg, vezes: n, modo: modo === 'PARCELAS' ? 'PARCELAS' : 'MENSAL', confirmado: !!confirmado }).then(function (r) {
              guardar(r.contas); toast(r.contas.length > 1 ? r.contas.length + ' contas lançadas.' : 'Conta salva.'); close(); render(); recarregar(true).catch(function () { });
            }, function (e) {
              if (!e || String(e.codigo || '').indexOf('PARECIDO') !== 0) throw e;
              confirmar('Parece repetida', esc(e.message), { ok: 'Lançar assim mesmo' }).then(function (ok) { if (ok) salvar(true); });
            });
          });
        }
        $('#salvar', el).onclick = function () { salvar(false); };
      }
    });
  }
  ACT['pagar-nova'] = function () { formConta(null); };

  /* ---------- detalhes ---------- */
  ACT['pagar-abrir'] = function (d) {
    var c = by('contas_pagar', 'id_conta', d.id); if (!c) return;
    var st = stConta(c), fo = nomeForn(c.id_fornecedor);
    var linhas = [['Vencimento', dBR(c.data_vencimento)], ['Valor', brl(c.valor)], ['Tipo', CAT_PAGAR[c.categoria] || c.categoria], fo ? ['Fornecedor', esc(fo)] : null, c.documento ? ['Documento', esc(c.documento)] : null,
      c.total_parcelas ? ['Parcela', c.parcela + ' de ' + c.total_parcelas] : null, String(c.id_origem).indexOf('NFE:') === 0 ? ['Origem', 'Nota fiscal de compra'] : null,
      c.status === 'PAGA' ? ['Pago em', dBR(c.data_pagamento) + ' · ' + brl(c.valor_pago) + ' · ' + esc((FORMAS_PAGAR.filter(function (x) { return x[0] === c.forma_pagamento; })[0] || ['', c.forma_pagamento])[1]) + (c.id_caixa ? ' (saiu do caixa)' : '')] : null,
      c.obs ? ['Observações', esc(c.obs)] : null, ['Lançada por', esc(c.id_usuario || '—')]].filter(Boolean);
    var bt = '';
    if (c.status === 'ABERTA' && pode('CONTAS_PAGAR', 'EXCLUIR')) bt += '<button class="btn ghost danger" id="cp-canc">Cancelar conta</button>';
    if (c.status === 'PAGA' && pode('CONTAS_PAGAR', 'EXCLUIR')) bt += '<button class="btn ghost" id="cp-desf">Desfazer pagamento</button>';
    if (c.status === 'ABERTA' && pode('CONTAS_PAGAR', 'ATUALIZAR')) bt += '<button class="btn" id="cp-edit">Editar</button><button class="btn ok" id="cp-pagar">' + ic('check', 'sm') + 'Pagar</button>';
    modal({
      title: c.descricao, sub: pill(ST_CP, st),
      body: '<div class="kv">' + linhas.map(function (l) { return '<div><span class="muted">' + l[0] + '</span><b>' + l[1] + '</b></div>'; }).join('') + '</div>',
      foot: '<button class="btn ghost" data-close>Fechar</button>' + bt,
      onMount: function (el, close) {
        var x;
        if ((x = $('#cp-edit', el))) x.onclick = function () { close(); formConta(c); };
        if ((x = $('#cp-pagar', el))) x.onclick = function () { close(); ACT['pagar-baixar']({ id: c.id_conta }); };
        if ((x = $('#cp-desf', el))) x.onclick = function () {
          certeza('Desfazer pagamento?', ['A conta volta a ficar em aberto.', c.id_caixa ? 'Se o caixa daquele dia ainda estiver aberto, o dinheiro volta para ele.' : ''], 'Desfazer').then(function (ok) {
            if (ok) busy(x, function () { return api('pagar.desfazer', { id: c.id_conta }).then(function (r) { guardar(r.contas); close(); toast(r.aviso || 'Pagamento desfeito.', r.aviso ? 'warn' : 'ok'); render(); }); });
          });
        };
        if ((x = $('#cp-canc', el))) x.onclick = function () {
          var grupo = c.id_grupo && contas().filter(function (y) { return y.id_grupo === c.id_grupo && y.status === 'ABERTA' && String(y.data_vencimento) > String(c.data_vencimento); }).length;
          modal({
            title: 'Cancelar conta?', body: '<div class="banner bad" style="margin:0">' + ic('alert') + '<div class="tx"><b>O que acontece</b><ul class="conseq"><li>A conta some das contas a pagar e o app para de avisar o vencimento.</li><li>Cancelar aqui <b>não cancela o boleto</b> nem a dívida com o fornecedor.</li><li>Não dá para desfazer.</li></ul></div></div>',
            foot: '<button class="btn ghost" data-close>Voltar</button>' + (grupo ? '<button class="btn danger" id="cc-todas">Esta e as ' + grupo + ' próximas</button>' : '') + '<button class="btn danger solid" id="cc-uma">Só esta</button>',
            onMount: function (e2, close2) {
              function vai(escopo, b) { busy(b, function () { return api('pagar.cancelar', { id: c.id_conta, escopo: escopo }).then(function (r) { guardar(r.contas); close2(); close(); toast(r.contas.length > 1 ? r.contas.length + ' contas canceladas.' : 'Conta cancelada.'); render(); }); }); }
              $('#cc-uma', e2).onclick = function () { vai('UMA', this); };
              if ($('#cc-todas', e2)) $('#cc-todas', e2).onclick = function () { vai('PROXIMAS', this); };
            }
          });
        };
      }
    });
  };

  /* ---------- pagar ---------- */
  ACT['pagar-baixar'] = function (d, el, e) {
    if (e) e.stopPropagation();
    var c = by('contas_pagar', 'id_conta', d.id); if (!c) return;
    var cx = S.d.caixa_aberto;
    modal({
      title: 'Pagar conta', sub: esc(c.descricao) + ' · vence ' + dBR(c.data_vencimento),
      body: '<div class="form-grid">' +
        campoHTML({ k: 'valor_pago', l: 'Valor pago', t: 'money', req: 1, c: 'c3', hint: 'Mude se pagou com juros ou desconto.' }, c.valor) +
        campoHTML({ k: 'data_pagamento', l: 'Data do pagamento', t: 'date', req: 1, c: 'c3' }, hoje()) +
        campoHTML({ k: 'forma', l: 'Pago com', t: 'select', c: 'c3', opts: FORMAS_PAGAR }, 'PIX') +
        '<div class="field c3"><label>&nbsp;</label><label class="chk"><input type="checkbox" id="cp-cx"' + (cx ? '' : ' disabled') + '> Saiu do dinheiro do caixa</label><span class="hint">' + (cx ? 'Lança uma retirada no caixa aberto.' : 'O caixa está fechado.') + '</span></div></div>',
      foot: '<button class="btn ghost" data-close>Voltar</button><button class="btn ok" id="salvar">' + ic('check', 'sm') + 'Confirmar pagamento</button>',
      onMount: function (m, close) {
        var cxb = $('#cp-cx', m), forma = $('#f_forma', m);
        cxb.onchange = function () { if (cxb.checked) forma.value = 'DINHEIRO'; forma.disabled = cxb.checked; };
        $('#salvar', m).onclick = function () {
          var v = num($('#f_valor_pago', m).value), dt = $('#f_data_pagamento', m).value;
          if (!(v > 0)) return erro(new Error('Informe o valor pago.'));
          if (!dt) return erro(new Error('Informe a data do pagamento.'));
          busy(this, function () {
            return api('pagar.baixar', { id: c.id_conta, valor_pago: v, data_pagamento: dt, forma: forma.value, do_caixa: cxb.checked }).then(function (r) {
              guardar(r.contas); close(); toast('Conta paga.'); render(); recarregar(true).catch(function () { });
            });
          });
        };
      }
    });
  };

  window.PatioPagar = { corpo: corpo, abertas: abertas, stConta: stConta, CAT: CAT_PAGAR };
})();
