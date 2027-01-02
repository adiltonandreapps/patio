/* ================================================================
 * Pátio · MENSAGENS PARA OS CLIENTES
 * Aniversários, lembretes de revisão e promoções pelo WhatsApp.
 * O app prepara o texto e o cartão com a logo; a pessoa toca para enviar.
 * Cada envio fica anotado, para ninguém receber a mesma mensagem duas vezes.
 * Desenvolvido por Adilton Andre · adiltonandre@gmail.com
 * ================================================================ */
(function () {
  var TEXTO = {
    ANIVERSARIO: 'Olá, {nome}! A equipe da {oficina} deseja a você um feliz aniversário, com muita saúde e bons caminhos. Conte sempre com a gente! 🎉',
    REVISAO: 'Olá, {nome}! Aqui é da {oficina}. A revisão do seu {carro} (placa {placa}) {situacao}. Quer marcar um horário?'
  };
  var NA_OFICINA = ['ABERTA', 'EM_EXECUCAO', 'AGUARDANDO_PECA', 'PRONTA'];

  /* ---------- base ---------- */
  function podeEnviar() { return pode('CLIENTES', 'ATUALIZAR'); }
  function dias(data) { return Math.round((Date.parse(data + 'T12:00:00Z') - Date.parse(hoje() + 'T12:00:00Z')) / 864e5); }
  function somaMeses(n) {
    var p = hoje().split('-').map(Number), ult = new Date(Date.UTC(p[0], p[1] + n, 0)).getUTCDate();
    return new Date(Date.UTC(p[0], p[1] - 1 + n, Math.min(p[2], ult))).toISOString().slice(0, 10);
  }
  function fone(c) { var d = dig(c && (c.whatsapp || c.telefone)); return d.length >= 10 ? d : ''; }
  function chaveFone(c) { var d = fone(c); return d.length > 11 && d.indexOf('55') === 0 ? d.slice(2) : d; }
  function tratar(c) { return c.tipo_pessoa === 'PJ' ? c.nome_razao : String(c.nome_razao).trim().split(/\s+/)[0]; }
  function enviada(tipo, idC, idV, ref) {
    return (S.d.mensagens || []).filter(function (m) { return m.tipo === tipo && m.id_cliente === idC && String(m.id_veiculo || '') === String(idV || '') && String(m.referencia) === String(ref); })[0];
  }
  function trocar(t, v) { return t.replace(/\{(\w+)\}/g, function (x, k) { return v[k] === undefined ? x : v[k]; }); }
  /* Uma atualização da tela pode estar a caminho com o dado antigo: guarda de novo quando ela chegar. */
  function guardar(lista, chave, r) {
    upsert(lista, chave, r);
    if (recarregando) recarregando.then(function () { upsert(lista, chave, r); render1(); }, function () { });
  }
  function render1() { if (!S.editing && !modais.length) render(); }
  function quando(n) { return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n === -1 ? 'ontem' : n > 0 ? 'em ' + n + ' dias' : 'há ' + (-n) + ' dias'; }

  /* ---------- quem faz aniversário (de 7 dias atrás até 30 dias à frente) ---------- */
  function aniversarios() {
    var ano = Number(hoje().slice(0, 4)), l = [];
    S.d.clientes.forEach(function (c) {
      var m = String(c.data_nascimento || '').match(/(\d{2})-(\d{2})$/);
      if (!m || c.status === 'INATIVO') return;
      [ano - 1, ano, ano + 1].forEach(function (a) {
        var dia = m[1] === '02' && m[2] === '29' && new Date(Date.UTC(a, 1, 29)).getUTCMonth() !== 1 ? '28' : m[2];
        var data = a + '-' + m[1] + '-' + dia, n = dias(data);
        if (n >= -7 && n <= 30) l.push({ c: c, data: data, dias: n, ref: String(a), msg: enviada('ANIVERSARIO', c.id_cliente, '', a) });
      });
    });
    return l.sort(function (x, y) { return x.dias - y.dias || String(x.c.nome_razao).localeCompare(String(y.c.nome_razao), 'pt-BR'); });
  }
  /* ---------- revisões: some da lista se o carro já está na oficina ---------- */
  function revisoes() {
    var dentro = {}, l = [];
    S.d.ordens.forEach(function (o) { if (NA_OFICINA.indexOf(o.status) >= 0) dentro[o.id_veiculo] = true; });
    S.d.veiculos.forEach(function (v) {
      var c = cliente(v.id_cliente);
      if (!v.proxima_revisao || v.status === 'INATIVO' || !c || c.status === 'INATIVO' || dentro[v.id_veiculo]) return;
      var d = String(v.proxima_revisao).slice(0, 10);
      l.push({ c: c, v: v, data: d, dias: dias(d), ref: d, msg: enviada('REVISAO', c.id_cliente, v.id_veiculo, d) });
    });
    return l.sort(function (x, y) { return x.dias - y.dias; });
  }
  function antecedencia() { var n = parseInt(cfg('MSG_REVISAO_DIAS', '7'), 10); return n >= 0 ? n : 7; }
  function naHora(r) { return r.dias <= antecedencia(); }
  function quer(x) { return x.c.aceita_mensagens !== 'NAO'; }
  function pendentes() {
    if (!S.d || !podeEnviar()) return 0;
    return aniversarios().filter(function (a) { return a.dias === 0 && !a.msg && quer(a); }).length + revisoes().filter(function (r) { return naHora(r) && !r.msg && quer(r); }).length;
  }

  function carro(v) { return String((v.marca || '') + ' ' + (v.modelo || '')).trim() || 'carro'; }
  function textoAniversario(a) { return trocar(cfg('MSG_ANIVERSARIO', TEXTO.ANIVERSARIO), { nome: tratar(a.c), oficina: nomeOficina() }); }
  function textoRevisao(r) {
    return trocar(cfg('MSG_REVISAO', TEXTO.REVISAO), { nome: tratar(r.c), oficina: nomeOficina(), carro: carro(r.v), placa: r.v.placa, data: dBR(r.data), situacao: r.dias === 0 ? 'vence hoje' : (r.dias < 0 ? 'venceu em ' : 'vence em ') + dBR(r.data) });
  }
  function textoPromocao(p, c) {
    return 'Olá, ' + tratar(c) + '! Promoção na ' + nomeOficina() + ':\n\n*' + p.titulo + '*\n' + p.texto + (p.valida_ate ? '\n\nVálida até ' + dBR(p.valida_ate) + '.' : '') + '\n\nSe não quiser receber promoções, é só avisar por aqui.';
  }

  /* ---------- cartão com a logo ---------- */
  function carregarLogo() {
    return new Promise(function (ok) {
      var src = S.marca && S.marca.logo; if (!src) return ok(null);
      var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src;
    });
  }
  function cor(k, padrao) { var v = cfg(k, padrao); return /^#[0-9a-f]{6}$/i.test(v) ? v : padrao; }
  function cartao(o) { // o: {tipo, nome, titulo, texto, rodape}
    return Promise.all([carregarLogo(), document.fonts ? document.fonts.ready : null]).then(function (r) {
      var L = 1080, cv = document.createElement('canvas'), g = cv.getContext('2d'), logo = r[0];
      var niver = o.tipo === 'ANIVERSARIO', fundo = cor('TEMA_COR_PRIMARIA', '#18181b'), acento = cor('TEMA_COR_SECUNDARIA', '#d97706');
      var base = niver ? fundo : acento, letra = contraste(base), fam = getComputedStyle(document.body).fontFamily;
      cv.width = cv.height = L;
      g.fillStyle = base; g.fillRect(0, 0, L, L);
      function fonte(px, peso) { g.font = (peso || 700) + ' ' + px + 'px ' + fam; }
      function linhas(t, max) {
        var out = [];
        String(t).split('\n').forEach(function (par) {
          var at = '';
          par.split(/\s+/).forEach(function (p) { var n = at ? at + ' ' + p : p; if (at && g.measureText(n).width > max) { out.push(at); at = p; } else at = n; });
          out.push(at);
        });
        return out;
      }
      /* diminui a letra até caber na largura e no número de linhas */
      function caber(t, px, min, peso, max, n) { var l; for (; ; px -= 4) { fonte(px, peso); l = linhas(t, max); if (px <= min || (l.length <= n && l.every(function (x) { return g.measureText(x).width <= max; }))) break; } if (l.length > n) { l = l.slice(0, n); l[n - 1] = l[n - 1].replace(/.{1,2}$/, '') + '…'; } return { l: l, px: px }; }
      function escrever(b, x, y, alt) { b.l.forEach(function (t, i) { g.fillText(t, x, y + i * b.px * alt); }); return y + b.l.length * b.px * alt; }
      function marcaEm(x, y, lado) {
        g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect ? g.roundRect(x, y, lado, lado, lado * .2) : g.rect(x, y, lado, lado); g.fill();
        if (logo) { var m = lado * .8, k = Math.min(m / logo.width, m / logo.height), w = logo.width * k, h = logo.height * k; g.drawImage(logo, x + (lado - w) / 2, y + (lado - h) / 2, w, h); }
        else { g.fillStyle = '#18181b'; g.textAlign = 'center'; g.textBaseline = 'middle'; fonte(lado * .4, 800); g.fillText(marca(nomeOficina()), x + lado / 2, y + lado / 2 + lado * .02); }
        g.textBaseline = 'alphabetic';
      }
      var b;
      if (niver) {
        var cores = [acento, '#ffffff', '#f472b6', '#38bdf8', '#4ade80', '#facc15'];
        for (var i = 0; i < 70; i++) { // confete só em cima e embaixo, sempre igual
          var j = i % 35, px = 20 + j * 31 + (i * 7) % 11, py = (i < 35 ? 18 : L - 150) + [0, 88, 44, 120, 20, 70, 105][j % 7] + (i * 5) % 17;
          g.save(); g.translate(px, py); g.rotate(i * 1.3); g.fillStyle = cores[(i * 5 + (i / 7 | 0)) % cores.length];
          if (i % 3) g.fillRect(-13, -6, 26, 12); else { g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); }
          g.restore();
        }
        marcaEm(L / 2 - 120, 205, 240);
        g.textAlign = 'center'; g.fillStyle = letra;
        fonte(74, 600); g.fillText('Feliz aniversário,', L / 2, 560);
        b = caber(o.nome + '!', 128, 56, 800, 940, 1); g.fillStyle = acento; fonte(b.px, 800); g.fillText(b.l[0], L / 2, 690);
        g.fillStyle = letra; fonte(38, 500); g.globalAlpha = .88; g.fillText('Muita saúde e bons caminhos!', L / 2, 775); g.globalAlpha = 1;
        b = caber(nomeOficina(), 44, 26, 700, 900, 1); g.fillText(b.l[0], L / 2, 880);
      } else {
        g.textAlign = 'left'; g.fillStyle = letra;
        fonte(40, 700); g.globalAlpha = .85; g.fillText('PROMOÇÃO', 80, 130); g.globalAlpha = 1;
        b = caber(o.titulo, 112, 60, 800, 920, 3); var y = escrever(b, 80, 150 + b.px, 1.08);
        b = caber(o.texto, 50, 32, 500, 920, Math.max(3, Math.floor((790 - y) / 58))); y = escrever(b, 80, y + 20, 1.3);
        fundo = contraste(fundo) === '#ffffff' ? fundo : '#18181b';
        g.fillStyle = fundo; g.fillRect(0, 850, L, 230);
        marcaEm(80, 885, 160);
        g.textAlign = 'left'; g.fillStyle = '#ffffff';
        b = caber(nomeOficina(), 52, 30, 800, 730, 1); fonte(b.px, 800); g.fillText(b.l[0], 275, 950);
        fonte(34, 500); g.globalAlpha = .85; if (o.rodape) { b = caber(o.rodape, 34, 24, 500, 730, 1); g.fillText(b.l[0], 275, 1008); } g.globalAlpha = 1;
      }
      return new Promise(function (ok, no) { cv.toBlob(function (bl) { bl ? ok({ blob: bl, url: cv.toDataURL('image/png') }) : no(new Error('Não deu para montar o cartão.')); }, 'image/png'); });
    });
  }

  /* ---------- enviar ----------
     O WhatsApp não deixa um site mandar imagem direto para um número. Por isso:
     no celular, o cartão vai pelo Compartilhar; no computador, copia e cola na conversa. */
  function enviar(o) { // o: {tipo, c, v, ref, texto, cartao, fila, pos, total}
    var c = o.c, f = fone(c), cel = window.matchMedia && matchMedia('(pointer: coarse)').matches, pronto = null;
    function proximo() { if (o.fila) { if (o.fila.length) enviar(o.fila[0]()); else { toast('Você chegou ao fim da lista.'); render(); } } else render(); }
    modal({
      title: { ANIVERSARIO: 'Enviar parabéns', REVISAO: 'Lembrar da revisão', PROMOCAO: 'Enviar promoção' }[o.tipo],
      sub: esc(c.nome_razao) + (f ? ' · ' + esc(fFone(f)) : '') + (o.total ? ' · cliente ' + o.pos + ' de ' + o.total : ''),
      body: (f ? '' : '<div class="banner warn">' + ic('alert') + '<div class="tx"><b>Cliente sem WhatsApp</b>Cadastre o número com DDD para poder enviar.</div></div>') +
        (o.cartao ? '<div class="msg-cartao" id="mc"><span class="spin"></span></div>' : '') +
        '<div class="field"><label for="mt">Mensagem</label><textarea class="inp" id="mt" rows="' + (o.tipo === 'PROMOCAO' ? 8 : 5) + '">' + esc(o.texto) + '</textarea></div>' +
        (o.cartao && f ? '<p class="hint" style="margin:10px 0 0">' + (cel ? 'Com o cartão: escolha o WhatsApp e depois ' + esc(tratar(c)) + '. Só o texto: a conversa já abre certa.' : 'Para mandar o cartão: toque em <b>Copiar cartão</b>, depois em <b>Abrir WhatsApp</b> e, na conversa, aperte <b>Ctrl + V</b>.') + '</p>' : '') +
        '<button class="lk msg-nao" id="mn">' + esc(tratar(c)) + ' não quer receber mensagens</button>',
      foot: (o.fila ? '<button class="btn ghost" id="mp">Pular</button>' : '<button class="btn ghost" data-close>Voltar</button>') + '<span class="sp"></span>' +
        (f ? (o.cartao ? '<button class="btn" id="mi" disabled>' + ic(cel ? 'ext' : 'file', 'sm') + (cel ? 'Com o cartão' : 'Copiar cartão') + '</button>' : '') + '<button class="btn ok" id="mw">' + ic('chat', 'sm') + (cel && o.cartao ? 'Só o texto' : 'Abrir WhatsApp') + '</button>'
          : '<button class="btn primary" id="mf">Abrir cadastro</button>'),
      onMount: function (el, close) {
        var x, bi = $('#mi', el);
        function anotar() {
          return api('msg.registrar', { tipo: o.tipo, id_cliente: c.id_cliente, id_veiculo: o.v ? o.v.id_veiculo : '', referencia: o.ref }).then(function (r) {
            guardar('mensagens', 'id_mensagem', r.mensagem); close();
            toast(r.repetida ? 'Esta mensagem já estava marcada como enviada.' : 'Marcada como enviada.'); proximo();
          });
        }
        if (o.cartao) cartao(o.cartao).then(function (k) { pronto = k; $('#mc', el).innerHTML = '<img src="' + k.url + '" alt="Cartão com a logo da oficina">'; if (bi) bi.disabled = false; }, function (e) { $('#mc', el).remove(); erro(e); });
        if (bi) bi.onclick = function () {
          var nome = 'cartao.png', arq = new File([pronto.blob], nome, { type: 'image/png' });
          if (cel && navigator.canShare && navigator.canShare({ files: [arq] })) {
            navigator.share({ files: [arq], text: $('#mt', el).value }).then(function () { busy(bi, anotar); }, function (e) { if (e.name !== 'AbortError') erro(new Error('Não deu para compartilhar. Use Só o texto.')); });
            return;
          }
          function baixar() { var a = document.createElement('a'); a.href = pronto.url; a.download = nome; a.click(); toast('Cartão salvo no aparelho. Anexe na conversa.'); }
          try { navigator.clipboard.write([new ClipboardItem({ 'image/png': pronto.blob })]).then(function () { bi.innerHTML = ic('check', 'sm') + 'Copiado'; }, baixar); } catch (e) { baixar(); }
        };
        if ((x = $('#mw', el))) x.onclick = function () { window.open(waLink(f, $('#mt', el).value), '_blank', 'noopener'); busy(this, anotar); };
        if ((x = $('#mf', el))) x.onclick = function () { close(); formCliente(c); };
        if ((x = $('#mp', el))) x.onclick = function () { close(); proximo(); };
        $('#mn', el).onclick = function () {
          confirmar('Não enviar mais mensagens?', esc(c.nome_razao) + ' não vai mais aparecer para receber parabéns, lembretes nem promoções. Você pode mudar isso no cadastro do cliente.', { ok: 'Não enviar mais' }).then(function (ok) {
            if (ok) api('cliente.aceite', { id: c.id_cliente, aceita: 'NAO' }).then(function (r) { guardar('clientes', 'id_cliente', r.cliente); close(); toast('Anotado.'); proximo(); }).catch(erro);
          });
        };
      }
    });
  }
  function enviarAniversario(a) { enviar({ tipo: 'ANIVERSARIO', c: a.c, ref: a.ref, texto: textoAniversario(a), cartao: { tipo: 'ANIVERSARIO', nome: tratar(a.c) } }); }
  function enviarRevisao(r) { enviar({ tipo: 'REVISAO', c: r.c, v: r.v, ref: r.ref, texto: textoRevisao(r) }); }

  ACT['msg-aniv'] = function (d) { var a = aniversarios().filter(function (x) { return x.c.id_cliente === d.id && x.ref === d.ref; })[0]; if (a) enviarAniversario(a); };
  ACT['msg-rev'] = function (d) { var r = revisoes().filter(function (x) { return x.v.id_veiculo === d.id; })[0]; if (r) enviarRevisao(r); };
  ACT['msg-desfazer'] = function (d, el) {
    confirmar('Desmarcar o envio?', 'A mensagem volta a aparecer como não enviada.', { ok: 'Desmarcar' }).then(function (ok) {
      if (ok) busy(el, function () { return api('msg.desfazer', { id: d.id }).then(function () { S.d.mensagens = S.d.mensagens.filter(function (m) { return m.id_mensagem !== d.id; }); render(); }); });
    });
  };

  /* ---------- telas ---------- */
  function situacao(x, botao) {
    if (x.msg) return '<div class="row-act"><button class="btn sm ghost" data-act="msg-desfazer" data-id="' + x.msg.id_mensagem + '" title="Enviada em ' + dhBR(x.msg.data_hora) + ' por ' + esc(x.msg.id_usuario) + '. Toque para desmarcar.">' + ic('check', 'sm') + 'Enviada</button></div>';
    if (!quer(x)) return '<span class="pill">Não quer receber</span>';
    return '<div class="row-act">' + botao + '</div>';
  }
  function bloco(titulo, lista, cols, nada) {
    return '<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>' + titulo + '</h3><span class="muted small">' + lista.length + '</span></div>' + (lista.length ? tabelaHTML(cols, lista, function (x) { return 'class="click" data-act="row" data-kind="' + (x.v ? 'veiculo' : 'cliente') + '" data-id="' + (x.v ? x.v.id_veiculo : x.c.id_cliente) + '"'; }) : '<div class="card-b muted">' + nada + '</div>') + '</div>';
  }
  function telaAniversarios() {
    var l = aniversarios(), com = S.d.clientes.filter(function (c) { return c.data_nascimento && c.status !== 'INATIVO'; }).length;
    function cols(envia) {
      return [
        { h: 'Cliente', first: true, f: function (a) { return '<span class="strong">' + esc(a.c.nome_razao) + '</span><span class="sub">' + (esc(fFone(fone(a.c))) || 'Sem WhatsApp') + '</span>'; } },
        { h: 'Aniversário', f: function (a) { return dBR(a.data).slice(0, 5) + ' <span class="muted">' + quando(a.dias) + '</span>'; } },
        { h: '', cls: 'r', f: function (a) { return envia || a.msg || !quer(a) ? situacao(a, '<button class="btn sm ok" data-act="msg-aniv" data-id="' + a.c.id_cliente + '" data-ref="' + a.ref + '">' + ic('chat', 'sm') + 'Parabenizar</button>') : ''; } }
      ];
    }
    if (!com) return '<div class="card">' + vazio('calendar', 'Nenhum aniversário cadastrado', '<span>Abra o cliente e preencha o aniversário. Basta o dia e o mês.</span>', '<button class="btn primary" data-act="go" data-to="clientes">Ver clientes</button>') + '</div>';
    var passou = l.filter(function (a) { return a.dias < 0; }).reverse();
    return bloco('Hoje', l.filter(function (a) { return a.dias === 0; }), cols(true), 'Ninguém faz aniversário hoje.') +
      (passou.length ? bloco('Nos últimos 7 dias', passou, cols(true), '') : '') +
      bloco('Próximos 30 dias', l.filter(function (a) { return a.dias > 0; }), cols(false), 'Nenhum aniversário nos próximos 30 dias.') +
      '<p class="muted small">' + com + ' cliente(s) com aniversário cadastrado.</p>';
  }
  function telaRevisoes() {
    var l = revisoes(), agora = l.filter(naHora), depois = l.filter(function (r) { return !naHora(r); });
    function cols(envia) {
      return [
        { h: 'Veículo', first: true, f: function (r) { return plate(r.v.placa) + '<span class="sub">' + esc(carro(r.v)) + '</span>'; } },
        { h: 'Cliente', f: function (r) { return '<span class="strong">' + esc(r.c.nome_razao) + '</span><span class="sub">' + (esc(fFone(fone(r.c))) || 'Sem WhatsApp') + '</span>'; } },
        { h: 'Revisão', f: function (r) { return dBR(r.data) + ' <span style="color:var(--' + (r.dias < 0 ? 'bad' : 'muted') + ')">' + quando(r.dias) + '</span>'; } },
        { h: '', cls: 'r', f: function (r) { return envia || r.msg ? situacao(r, '<button class="btn sm ok" data-act="msg-rev" data-id="' + r.v.id_veiculo + '">' + ic('chat', 'sm') + 'Avisar</button>') : ''; } }
      ];
    }
    if (!l.length) return '<div class="card">' + vazio('wrench', 'Nenhuma revisão marcada', '<span>Ao finalizar uma OS, escolha em quantos meses o carro deve voltar. Também dá para marcar no cadastro do veículo.</span>') + '</div>';
    return bloco('Está na hora de avisar', agora, cols(true), 'Nenhum carro com revisão vencida ou perto de vencer.') + bloco('Mais para a frente', depois, cols(false), 'Nenhuma outra revisão marcada.');
  }

  /* ---------- promoções ---------- */
  function promo(id) { return by('promocoes', 'id_promocao', id); }
  function ativa(p) { return p.status === 'ATIVA' && (!p.valida_ate || String(p.valida_ate) >= hoje()); }
  /* Um envio por número: dois cadastros com o mesmo WhatsApp recebem uma vez só. */
  function publico(p, todos) {
    var visto = {}, l = [];
    S.d.clientes.filter(function (c) { return c.status !== 'INATIVO' && fone(c) && !/consumidor final/i.test(c.nome_razao); })
      .map(function (c) { return { c: c, ref: p.id_promocao, msg: enviada('PROMOCAO', c.id_cliente, '', p.id_promocao) }; })
      .sort(function (a, b) { return (b.msg ? 1 : 0) - (a.msg ? 1 : 0) || String(a.c.nome_razao).localeCompare(String(b.c.nome_razao), 'pt-BR'); })
      .forEach(function (x) { var k = chaveFone(x.c); if (visto[k] || !(x.msg || x.c.aceita_mensagens === 'SIM' || (todos && quer(x)))) return; visto[k] = true; l.push(x); });
    return l.sort(function (a, b) { return (a.msg ? 1 : 0) - (b.msg ? 1 : 0); });
  }
  function mandarPromo(p, x) {
    return { tipo: 'PROMOCAO', c: x.c, ref: p.id_promocao, texto: textoPromocao(p, x.c), cartao: { tipo: 'PROMOCAO', titulo: p.titulo, texto: p.texto, rodape: [p.valida_ate ? 'Até ' + dBR(p.valida_ate) : '', fFone(cfg('EMPRESA_WHATSAPP', '')) || cfg('EMPRESA_TELEFONE', '')].filter(Boolean).join(' · ') } };
  }
  function telaPromocoes(id) {
    var p = id && promo(id);
    if (p) {
      var todos = S.f.promo_pub === 'TODOS', l = publico(p, todos), faltam = l.filter(function (x) { return !x.msg; }).length, vale = ativa(p);
      return '<div class="toolbar"><button class="btn ghost" data-act="go" data-to="mensagens/promo">' + ic('back', 'sm') + 'Promoções</button><div class="sp"></div>' + (vale && faltam ? '<button class="btn ok" data-act="promo-fila" data-id="' + p.id_promocao + '">' + ic('chat', 'sm') + 'Enviar um por um (' + faltam + ')</button>' : '') + '</div>' +
        '<div class="card" style="margin-bottom:16px"><div class="card-b"><h3 style="margin:0 0 6px">' + esc(p.titulo) + '</h3><p style="margin:0;white-space:pre-line">' + esc(p.texto) + '</p><p class="muted small" style="margin:10px 0 0">' + (p.valida_ate ? 'Válida até ' + dBR(p.valida_ate) + ' · ' : '') + (l.length - faltam) + ' enviada(s)</p></div></div>' +
        '<div class="toolbar"><div class="tabs"><button data-act="promo-pub" data-p="ACEITOU" class="' + (todos ? '' : 'on') + '">Quem aceitou receber</button><button data-act="promo-pub" data-p="TODOS" class="' + (todos ? 'on' : '') + '">Todos, menos quem não quer</button></div></div>' +
        '<div class="banner info">' + ic('info') + '<div class="tx"><b>Envie aos poucos</b>Muitas mensagens iguais de uma vez podem fazer o WhatsApp bloquear o número da oficina. Prefira quem aceitou receber.</div></div>' +
        '<div class="card">' + (l.length ? tabelaHTML([
          { h: 'Cliente', first: true, f: function (x) { return '<span class="strong">' + esc(x.c.nome_razao) + '</span><span class="sub">' + esc(fFone(fone(x.c))) + '</span>'; } },
          { h: 'Aceita mensagens?', f: function (x) { return x.c.aceita_mensagens === 'SIM' ? '<span class="pill ok">Sim</span>' : x.c.aceita_mensagens === 'NAO' ? '<span class="pill">Não</span>' : '<span class="pill warn">Não perguntei</span>'; } },
          { h: '', cls: 'r', f: function (x) { return x.msg || vale ? situacao(x, '<button class="btn sm ok" data-act="promo-um" data-id="' + x.c.id_cliente + '" data-p="' + p.id_promocao + '">' + ic('chat', 'sm') + 'Enviar</button>') : ''; } }
        ], l) : vazio('users', 'Ninguém nesta lista', '<span>' + (todos ? 'Cadastre o WhatsApp dos clientes.' : 'No cadastro do cliente, marque que ele aceita receber mensagens.') + '</span>')) + '</div>';
    }
    var ps = (S.d.promocoes || []).slice().sort(function (a, b) { return (ativa(b) ? 1 : 0) - (ativa(a) ? 1 : 0) || String(b.criado_em).localeCompare(String(a.criado_em)); });
    return '<div class="toolbar"><div class="sp"></div><button class="btn primary" data-act="promo-nova">' + ic('plus', 'sm') + 'Nova promoção</button></div><div class="card">' + (ps.length ? tabelaHTML([
      { h: 'Promoção', first: true, f: function (p) { return '<span class="strong">' + esc(p.titulo) + '</span><span class="sub">' + esc(String(p.texto).slice(0, 80)) + '</span>'; } },
      { h: 'Validade', l: 'Validade', f: function (p) { return p.valida_ate ? dBR(p.valida_ate) : 'Sem prazo'; } },
      { h: 'Enviadas', l: 'Enviadas', f: function (p) { return S.d.mensagens.filter(function (m) { return m.tipo === 'PROMOCAO' && m.referencia === p.id_promocao; }).length; } },
      { h: 'Situação', pos: true, f: function (p) { return ativa(p) ? '<span class="pill ok">Ativa</span>' : '<span class="pill">Encerrada</span>'; } },
      { h: '', cls: 'r', f: function (p) { return ativa(p) ? '<div class="row-act"><button class="btn sm ghost" data-act="promo-editar" data-id="' + p.id_promocao + '">Editar</button><button class="btn sm ghost danger" data-act="promo-fim" data-id="' + p.id_promocao + '">Encerrar</button></div>' : ''; } }
    ], ps, function (p) { return 'class="click" data-act="go" data-to="mensagens/promo/' + p.id_promocao + '"'; }) : vazio('tag', 'Nenhuma promoção', '<span>Crie a promoção e envie aos clientes pelo WhatsApp, com a logo da oficina.</span>')) + '</div>';
  }
  function formPromo(p) {
    var campos = [
      { k: 'titulo', l: 'Nome da promoção', req: 1, c: 'c6', max: 60, ph: 'Ex.: Troca de óleo com filtro grátis' },
      { k: 'texto', l: 'O que está em promoção', t: 'textarea', req: 1, c: 'c6', rows: 4, max: 600, ph: 'Ex.: Trocando o óleo nesta semana, o filtro é por nossa conta.' },
      { k: 'valida_ate', l: 'Válida até', t: 'date', c: 'c3', hint: 'Em branco: sem prazo.' }
    ];
    modal({
      title: p ? 'Editar promoção' : 'Nova promoção', body: formHTML(campos, p || {}),
      foot: '<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="salvar">' + ic('check', 'sm') + 'Salvar</button>',
      onMount: function (el, close) {
        function salvar(confirmado) {
          var r; try { r = lerForm(el, campos); } catch (e) { return erro(e); }
          if (p) r.id_promocao = p.id_promocao;
          busy($('#salvar', el), function () {
            return api('promo.salvar', { promocao: r, confirmado: !!confirmado }).then(function (x) {
              guardar('promocoes', 'id_promocao', x.promocao); close(); toast('Promoção salva.'); go('mensagens/promo/' + x.promocao.id_promocao);
            }, function (e) {
              if (String(e.codigo || '').indexOf('PARECIDO') !== 0) throw e;
              confirmar('Parece repetida', esc(e.message), { ok: 'Criar assim mesmo' }).then(function (ok) { if (ok) salvar(true); });
            });
          });
        }
        $('#salvar', el).onclick = function () { salvar(false); };
      }
    });
  }
  ACT['promo-nova'] = function () { formPromo(null); };
  ACT['promo-editar'] = function (d) { formPromo(promo(d.id)); };
  ACT['promo-pub'] = function (d) { S.f.promo_pub = d.p; render(); };
  ACT['promo-um'] = function (d) { var p = promo(d.p), c = cliente(d.id); if (p && c) enviar(mandarPromo(p, { c: c })); };
  ACT['promo-fila'] = function (d) {
    var p = promo(d.id), l = publico(p, S.f.promo_pub === 'TODOS').filter(function (x) { return !x.msg; }), n = l.length;
    var fila = l.map(function (x, i) { return function () { return Object.assign(mandarPromo(p, x), { fila: fila.slice(i + 1), pos: i + 1, total: n }); }; });
    if (n) enviar(fila[0]());
  };
  ACT['promo-fim'] = function (d, el) {
    certeza('Encerrar promoção?', ['Ela não pode mais ser enviada a ninguém.', '<b>Não dá para reabrir.</b> Se precisar, crie outra.'], 'Encerrar').then(function (ok) {
      if (ok) busy(el, function () { return api('promo.encerrar', { id: d.id }).then(function (r) { guardar('promocoes', 'id_promocao', r.promocao); toast('Promoção encerrada.'); render(); }); });
    });
  };

  VIEWS.mensagens = {
    perm: 'CLIENTES',
    render: function (a) {
      if (!podeEnviar()) return { title: 'Mensagens', html: '<div class="card">' + vazio('lock', 'Sem permissão', '<span>Peça ao dono para liberar Clientes › Editar.</span>') + '</div>' };
      var aba = ['aniversarios', 'revisoes', 'promo'].indexOf(a[0]) >= 0 ? a[0] : 'aniversarios';
      var n1 = aniversarios().filter(function (x) { return x.dias === 0 && !x.msg && quer(x); }).length, n2r = revisoes().filter(function (r) { return naHora(r) && !r.msg && quer(r); }).length;
      return {
        title: 'Mensagens',
        html: '<div class="toolbar"><div class="tabs">' + [['aniversarios', 'Aniversários', n1], ['revisoes', 'Revisões', n2r], ['promo', 'Promoções', 0]].map(function (x) { return '<button data-act="go" data-to="mensagens/' + x[0] + '" class="' + (x[0] === aba ? 'on' : '') + '">' + x[1] + (x[2] ? ' <span class="n">' + x[2] + '</span>' : '') + '</button>'; }).join('') + '</div><div class="sp"></div>' +
          (pode('CONFIGURACOES', 'ATUALIZAR') && aba !== 'promo' ? '<button class="btn ghost" data-act="go" data-to="config/mensagens">' + ic('edit', 'sm') + 'Mudar os textos</button>' : '') + '</div>' +
          (aba === 'aniversarios' ? telaAniversarios() : aba === 'revisoes' ? telaRevisoes() : telaPromocoes(a[1]))
      };
    }
  };

  /* ---------- aviso no painel ---------- */
  function painel() {
    if (!podeEnviar()) return '';
    var n = aniversarios().filter(function (a) { return a.dias === 0 && !a.msg && quer(a); }), r = revisoes().filter(function (x) { return naHora(x) && !x.msg && quer(x); });
    if (!n.length && !r.length) return '';
    function linha(icone, t, s, b) { return '<div class="a"><div class="ic" style="background:var(--accent-soft);color:var(--accent)">' + ic(icone, 'sm') + '</div><div class="tx"><b>' + t + '</b><small>' + s + '</small></div>' + b + '</div>'; }
    var l = n.slice(0, 4).map(function (a) { return linha('bolo', esc(a.c.nome_razao), 'Faz aniversário hoje', '<button class="btn sm ok" data-act="msg-aniv" data-id="' + a.c.id_cliente + '" data-ref="' + a.ref + '">Parabenizar</button>'); })
      .concat(r.slice(0, 3).map(function (x) { return linha('wrench', esc(x.c.nome_razao + ' · ' + carro(x.v)), 'Revisão ' + (x.dias < 0 ? 'vencida ' : 'vence ') + quando(x.dias), '<button class="btn sm" data-act="msg-rev" data-id="' + x.v.id_veiculo + '">Avisar</button>'); }));
    var mais = n.length + r.length - l.length;
    return '<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>Clientes para lembrar</h3><div class="sp"></div><a class="btn sm ghost" href="#/mensagens' + (n.length ? '' : '/revisoes') + '">' + (mais ? 'Mais ' + mais : 'Ver tudo') + ' ' + ic('right', 'sm') + '</a></div><div class="card-b"><div class="alist">' + l.join('') + '</div></div></div>';
  }

  /* ---------- ao finalizar a OS: quando o carro volta? ---------- */
  function caixaRevisao(os) {
    if (os.tipo === 'VENDA' || !os.id_veiculo || !pode('VEICULOS', 'ATUALIZAR')) return '';
    return '<div class="msg-rev" id="rv"><b>Lembrar da próxima revisão?</b><div class="btn-row">' + [3, 6, 12].map(function (m) { return '<button class="btn sm" data-m="' + m + '">' + m + ' meses</button>'; }).join('') + '<button class="btn sm ghost" data-m="0">Não lembrar</button></div><small class="muted" id="rvt"></small></div>';
  }
  function ligarRevisao(el, os) {
    var b = $('#rv', el); if (!b) return;
    var v = veiculo(os.id_veiculo) || {}, t = $('#rvt', el);
    function mostra(d) { t.textContent = d ? (d > hoje() ? 'Lembrete marcado para ' + dBR(d) + '.' : 'O lembrete atual era para ' + dBR(d) + '. Escolha o próximo.') : 'Sem lembrete marcado.'; }
    mostra(String(v.proxima_revisao || ''));
    b.onclick = function (e) {
      var x = e.target.closest('[data-m]'); if (!x) return;
      var m = Number(x.dataset.m), data = m ? somaMeses(m) : '';
      busy(x, function () { return api('veiculo.revisao', { id: os.id_veiculo, data: data }).then(function (r) { guardar('veiculos', 'id_veiculo', r.veiculo); mostra(data); $$('[data-m]', b).forEach(function (y) { y.classList.toggle('dark', y === x); }); }); });
    };
  }

  window.PatioMsg = { pendentes: pendentes, painel: painel, caixaRevisao: caixaRevisao, ligarRevisao: ligarRevisao, TEXTO: TEXTO };
})();
