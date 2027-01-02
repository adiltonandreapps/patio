/* ================================================================
 * Pátio · CONTAS A RECEBER AVULSAS
 * Dinheiro a receber que não veio de uma OS nem de uma venda do app:
 * uma vez, todo mês ou parcelado. Ficam junto com as parcelas das vendas.
 * Desenvolvido por Adilton Andre · adiltonandre@gmail.com
 * ================================================================ */
(function () {
  /* De onde veio um recebimento: da OS/venda ou de um lançamento avulso. */
  function origem(p) {
    var parc = num(p.total_parcelas) > 1 ? ' · parcela ' + p.parcela_atual + '/' + p.total_parcelas : '';
    if (!p.id_ordem_servico) {
      var ca = cliente(p.id_cliente) || null;
      return { avulsa: true, c: ca || {}, nome: ca ? ca.nome_razao : p.descricao, ref: (ca ? p.descricao : 'Lançamento avulso') + parc, curto: p.descricao };
    }
    var o = by('ordens', 'id_ordem_servico', p.id_ordem_servico) || {}, c = cliente(o.id_cliente) || {};
    return { avulsa: false, c: c, nome: c.nome_razao || '—', ref: (o.numero_sequencial || '') + parc, curto: o.numero_sequencial || '' };
  }
  function guardar(l) {
    l.forEach(function (p) { upsert('pagamentos', 'id_pagamento', p); });
    render();
    recarregar(true).catch(function () { });
  }

  function form(p) {
    var novo = !p; p = p || { data_vencimento: hoje() };
    var campos = [
      { k: 'id_cliente', l: 'Cliente (se tiver)', t: 'combo', src: 'clientes', c: 'c6', ph: 'Buscar cliente…' },
      { k: 'descricao', l: 'O que é', c: 'c6', max: 150, req: 1, ph: 'Ex.: Serviço antigo, aluguel do box' },
      { k: 'valor', l: novo ? 'Valor (de cada mês, ou o total se for parcelado)' : 'Valor', t: 'money', req: 1, c: 'c3' },
      { k: 'data_vencimento', l: novo ? 'Vencimento (1º)' : 'Vencimento', t: 'date', req: 1, c: 'c3' },
      { k: 'documento', l: 'Nº da nota ou documento', c: 'c3', max: 60, hint: 'Ajuda a não lançar a mesma nota duas vezes.' },
      { k: 'obs', l: 'Observações', t: 'textarea', c: 'c6', rows: 2, max: 500 }
    ];
    modal({
      title: novo ? 'Nova conta a receber' : 'Editar conta a receber', cls: 'lg',
      sub: novo ? 'Venda a prazo feita no app já entra sozinha. Não lance de novo aqui.' : '',
      body: formHTML(campos, Object.assign({}, p, { valor: p.valor_parcela === undefined ? '' : p.valor_parcela })) + (novo ? '<div class="form-sec">Repetir</div><div class="form-grid"><div class="field c3"><label>Como vai receber?</label><div class="seg">' +
        [['UMA', 'Só uma vez'], ['MENSAL', 'Todo mês'], ['PARCELAS', 'Parcelado']].map(function (x, i) { return '<label><input type="radio" name="cr-modo" value="' + x[0] + '"' + (i ? '' : ' checked') + '><span>' + x[1] + '</span></label>'; }).join('') +
        '</div></div><div class="field c3" id="cr-box" style="display:none"><label for="cr-n" id="cr-l"></label><input class="inp r" id="cr-n" inputmode="numeric" data-mask="int" value="12"><span class="hint" id="cr-h"></span></div></div>' : ''),
      foot: '<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="salvar">' + ic('check', 'sm') + 'Salvar</button>',
      onMount: function (el, close) {
        function modo() { var m = $('input[name="cr-modo"]:checked', el); return m ? m.value : 'UMA'; }
        function dica() {
          if (!novo) return;
          var m = modo(), n = parseInt($('#cr-n', el).value, 10) || 0, v = num($('#f_valor', el).value);
          $('#cr-box', el).style.display = m === 'UMA' ? 'none' : '';
          $('#cr-l', el).textContent = m === 'PARCELAS' ? 'Em quantas parcelas?' : 'Por quantos meses?';
          $('#cr-h', el).textContent = n > 1 && v ? (m === 'PARCELAS' ? n + ' parcelas de ' + brl(v / n) + ' (total ' + brl(v) + ')' : n + ' contas de ' + brl(v) + ', uma por mês') : '';
        }
        el.addEventListener('input', dica); el.addEventListener('change', dica);
        function salvar(confirmado) {
          var r; try { r = lerForm(el, campos); } catch (e) { return erro(e); }
          if (!novo) r.id_pagamento = p.id_pagamento;
          var m = modo(), n = m === 'UMA' ? 1 : parseInt($('#cr-n', el).value, 10) || 0;
          if (m !== 'UMA' && (n < 2 || n > 60)) { $('#cr-n', el).classList.add('invalid'); return erro(new Error('Informe de 2 a 60.')); }
          busy($('#salvar', el), function () {
            return api('receber.salvar', { conta: r, vezes: n, modo: m === 'PARCELAS' ? 'PARCELAS' : 'MENSAL', confirmado: !!confirmado }).then(function (x) {
              close(); toast(x.pagamentos.length > 1 ? x.pagamentos.length + ' contas lançadas.' : 'Conta salva.'); S.f.fin_aba = 'PEN'; guardar(x.pagamentos);
              if (!/^#\/financeiro/.test(location.hash)) go('financeiro');
            }, function (e) {
              if (String(e.codigo || '').indexOf('PARECIDO') !== 0) throw e;
              confirmar('Parece repetida', esc(e.message), { ok: 'Lançar assim mesmo' }).then(function (ok) { if (ok) salvar(true); });
            });
          });
        }
        $('#salvar', el).onclick = function () { salvar(false); };
      }
    });
  }
  ACT['rec-nova'] = function () { form(null); };

  ACT['rec-abrir'] = function (d) {
    var p = by('pagamentos', 'id_pagamento', d.id); if (!p) return;
    var o = origem(p), st = stPag(p), linhas = [['Vencimento', dBR(p.data_vencimento)], ['Valor', brl(p.valor_parcela)], o.c.nome_razao ? ['Cliente', esc(o.c.nome_razao)] : null, num(p.total_parcelas) > 1 ? ['Parcela', p.parcela_atual + ' de ' + p.total_parcelas] : null,
      p.documento ? ['Documento', esc(p.documento)] : null, p.status === 'PAGO' ? ['Recebido em', dBR(p.data_pagamento) + ' · ' + esc(S.d.formas[p.forma_recebimento] || p.forma_recebimento)] : null, p.obs ? ['Observações', esc(p.obs)] : null].filter(Boolean);
    var ab = p.status === 'PENDENTE';
    modal({
      title: p.descricao, sub: pill(ST_PAG, st),
      body: '<div class="kv">' + linhas.map(function (l) { return '<div><span class="muted">' + l[0] + '</span><b>' + l[1] + '</b></div>'; }).join('') + '</div>',
      foot: '<button class="btn ghost" data-close>Fechar</button>' + (pode('PAGAMENTOS', 'EXCLUIR') ? (ab ? '<button class="btn ghost danger" id="rc-canc">Cancelar conta</button>' : p.status === 'PAGO' ? '<button class="btn ghost" id="rc-desf">Desfazer recebimento</button>' : '') : '') +
        (ab && pode('PAGAMENTOS', 'ATUALIZAR') ? '<button class="btn" id="rc-edit">Editar</button>' : '') + (ab && pode('PAGAMENTOS', 'CRIAR') ? '<button class="btn ok" id="rc-rec">' + ic('check', 'sm') + 'Receber</button>' : ''),
      onMount: function (el, close) {
        var x;
        if ((x = $('#rc-edit', el))) x.onclick = function () { close(); form(p); };
        if ((x = $('#rc-rec', el))) x.onclick = function () { close(); ACT['baixar']({ id: p.id_pagamento }); };
        if ((x = $('#rc-desf', el))) x.onclick = function () {
          certeza('Desfazer recebimento?', ['A conta volta a ficar a receber.', 'O valor sai do total recebido.', p.forma_recebimento === 'DINHEIRO' ? 'O dinheiro sai do caixa. Se o daquele dia já fechou, sai do de hoje.' : ''], 'Desfazer').then(function (ok) {
            if (ok) busy(x, function () { return api('receber.desfazer', { id: p.id_pagamento }).then(function (r) { close(); toast('Recebimento desfeito.'); guardar(r.pagamentos); }); });
          });
        };
        if ((x = $('#rc-canc', el))) x.onclick = function () {
          var n = p.id_grupo ? S.d.pagamentos.filter(function (y) { return y.id_grupo === p.id_grupo && y.status === 'PENDENTE' && String(y.data_vencimento) > String(p.data_vencimento); }).length : 0;
          modal({
            title: 'Cancelar conta?', body: '<div class="banner bad" style="margin:0">' + ic('alert') + '<div class="tx"><b>O que acontece</b><ul class="conseq"><li>A conta some das contas a receber, e o app para de lembrar você de cobrar.</li><li>Não dá para desfazer.</li></ul></div></div>',
            foot: '<button class="btn ghost" data-close>Voltar</button>' + (n ? '<button class="btn danger" id="rk-todas">Esta e as ' + n + ' próximas</button>' : '') + '<button class="btn danger solid" id="rk-uma">Só esta</button>',
            onMount: function (e2, close2) {
              function vai(escopo, b) { busy(b, function () { return api('receber.cancelar', { id: p.id_pagamento, escopo: escopo }).then(function (r) { close2(); close(); toast(r.pagamentos.length > 1 ? r.pagamentos.length + ' contas canceladas.' : 'Conta cancelada.'); guardar(r.pagamentos); }); }); }
              $('#rk-uma', e2).onclick = function () { vai('UMA', this); };
              if ($('#rk-todas', e2)) $('#rk-todas', e2).onclick = function () { vai('PROXIMAS', this); };
            }
          });
        };
      }
    });
  };
  window.PatioReceber = { origem: origem };
})();
