/* ================================================================
 * Pátio · VOZ
 * Falar em vez de digitar: escreve no campo, procura e abre telas.
 * Quem transforma a fala em texto é o próprio navegador (sem custo).
 * A voz nunca salva, recebe, cancela nem apaga: só abre, procura e escreve.
 * Desenvolvido por Adilton Andre · adiltonandre@gmail.com
 * ================================================================ */
ICONS.mic = '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>';
var PatioVoz = (function () {
  var atual = null;
  function Motor() { return window.SpeechRecognition || window.webkitSpeechRecognition; }
  function tem() { return !!Motor(); }
  var ERROS = {
    'not-allowed': 'O microfone está bloqueado. Toque no cadeado, ao lado do endereço do site, e permita o microfone.',
    'service-not-allowed': 'Este aparelho não liberou a voz. Use o microfone do teclado do celular.',
    'audio-capture': 'Nenhum microfone encontrado. Ligue um microfone ou use o celular.',
    'no-speech': 'Não ouvi nada. Toque no microfone e fale perto dele.',
    'network': 'A voz precisa de internet. Confira a conexão e tente de novo.',
    'language-not-supported': 'Este navegador não entende português por voz. Use o Google Chrome.'
  };
  var SEM = 'Este navegador não entende voz. Abra o app no Google Chrome ou no Microsoft Edge.';

  /* o: {parcial(texto), fim(texto), erro(mensagem), parou()} */
  function ouvir(o) {
    parar();
    if (!tem()) { o.erro(SEM); return null; }
    var r = new (Motor())(), texto = '', falhou = '', s = { r: r, fora: false };
    r.lang = 'pt-BR'; r.continuous = false; r.interimResults = true; r.maxAlternatives = 1;
    r.onresult = function (e) {
      if (s.fora) return;
      texto = Array.prototype.map.call(e.results, function (x) { return x[0].transcript; }).join(' ').replace(/\s+/g, ' ').trim();
      if (texto && o.parcial) o.parcial(texto);
    };
    r.onerror = function (e) { falhou = e.error || 'outro'; };
    r.onend = function () {
      if (s.fora) return;
      s.fora = true; if (atual === s) atual = null;
      if (o.parou) o.parou();
      if (texto) o.fim(texto);
      else if (falhou !== 'aborted') o.erro(ERROS[falhou || 'no-speech'] || 'A voz falhou. Tente de novo.');
    };
    s.parou = o.parou;
    atual = s;
    try { r.start(); } catch (e) { s.fora = true; atual = null; if (o.parou) o.parou(); o.erro('A voz falhou. Tente de novo.'); return null; }
    return s;
  }
  /* Joga fora o que estava ouvindo. */
  function parar() { var s = atual; if (!s) return; atual = null; s.fora = true; try { s.r.abort(); } catch (e) { } if (s.parou) s.parou(); }
  /* A pessoa terminou de falar: aproveita o que já ouviu. */
  function terminar() { if (atual) try { atual.r.stop(); } catch (e) { parar(); } }

  /* ---------------- Escrever no campo ---------------- */
  function limpo(t) { return t.replace(/[.,;:!?]+$/, '').trim(); }
  function ditar(inp, b) {
    if (b.classList.contains('ouvindo')) return terminar();
    var longo = inp.tagName === 'TEXTAREA', base = longo ? inp.value.replace(/\s+$/, '') : '', antes = inp.value, ph = inp.placeholder;
    function por(t) {
      if (!inp.isConnected) return parar();
      if (longo) { if (!base || /[.!?]$/.test(base)) t = t.charAt(0).toUpperCase() + t.slice(1); t = base + (base ? ' ' : '') + t; } else t = placa(limpo(t)) || limpo(t);
      inp.value = inp.maxLength > 0 ? t.slice(0, inp.maxLength) : t;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    }
    var s = ouvir({
      parcial: por, fim: por,
      erro: function (m) { inp.value = antes; toast(m, 'bad'); },
      parou: function () { b.classList.remove('ouvindo'); b.setAttribute('aria-label', 'Falar'); inp.placeholder = ph; }
    });
    if (s) { b.classList.add('ouvindo'); b.setAttribute('aria-label', 'Parar de ouvir'); inp.placeholder = 'Pode falar…'; }
  }
  function botao(inp, dentro) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'mic'; b.title = 'Falar em vez de digitar'; b.setAttribute('aria-label', 'Falar'); b.innerHTML = ic('mic', 'sm');
    b.addEventListener('mousedown', function (e) { e.preventDefault(); }); // não tira o cursor do campo
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); ditar(inp, b); });
    dentro.appendChild(b); dentro.classList.add('com-mic');
  }
  /* Coloca o microfone nas buscas e nos textos longos da tela. */
  function colocar(root) {
    if (!tem()) return;
    $$('.combo .inp-ic:not(.com-mic), .inp-ic:not(.com-mic)', root).forEach(function (d) { var i = $('.inp', d); if (i && (i.id === 'pq' || d.closest('.combo'))) botao(i, d); });
    $$('textarea.inp:not([readonly]):not([disabled]):not(#itx)', root).forEach(function (t) {
      if (t.parentNode.classList.contains('com-mic')) return;
      var d = document.createElement('div'); d.className = 'txt-mic'; t.parentNode.insertBefore(d, t); d.appendChild(t); botao(t, d);
    });
  }
  /* Tocou fora: fecha a lista que a voz abriu. */
  document.addEventListener('pointerdown', function (e) {
    $$('.combo.open').forEach(function (c) {
      var i = $('.inp', c), h = $('input[type=hidden]', c);
      if (c.contains(e.target) || document.activeElement === i) return;
      c.classList.remove('open'); if (h && !h.value) i.value = '';
    });
  });

  /* ---------------- Entender o pedido ---------------- */
  var NUM = { zero: '0', um: '1', uma: '1', dois: '2', duas: '2', tres: '3', quatro: '4', cinco: '5', seis: '6', meia: '6', sete: '7', oito: '8', nove: '9' };
  /* "A B C um D vinte e três" falado letra por letra vira ABC1D23 */
  function placa(t) {
    var p = norm(t).replace(/[^a-z0-9 ]/g, ' ').trim().split(/\s+/).map(function (x) { return NUM[x] || x; }).join('').toUpperCase();
    return /^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(p) ? p : '';
  }
  var TELAS = [
    ['painel', /^(painel|inicio|tela inicial|principal)$/], ['os', /^(ordem|ordens|ordem de servico|ordens de servicos?|os|o s)$/], ['orcamentos', /^orcamentos?$/],
    ['venda', /^(venda|vendas|balcao|venda (de |no )?balcao)$/], ['mensagens', /^(mensagens?|aniversarios?|aniversariantes|promoc(ao|oes)|revis(ao|oes))$/], ['caixa', /^caixa$/],
    ['financeiro', /^(financeiro|contas a receber|conta a receber|contas)$/, 'PEN'], ['financeiro', /^(contas a pagar|conta a pagar)$/, 'PAG'], ['fiscal', /^(fiscal|notas?( fisca(l|is))?)$/],
    ['clientes', /^clientes?$/], ['veiculos', /^(veiculos?|carros?)$/], ['catalogo', /^(servicos e pecas|pecas e servicos|servicos?|pecas?|produtos?|catalogo)$/],
    ['estoque', /^estoque$/], ['fornecedores', /^fornecedor(es)?$/], ['config', /^(configurac(ao|oes)|ajustes)$/], ['auditoria', /^auditoria$/], ['conta', /^(minha conta|funcionarios?)$/]
  ];
  var NOVOS = [
    [/^(ordem|ordem de servico|os|o s)$/, 'os/nova', 'ORDENS_SERVICO'], [/^orcamento$/, 'orcamento/novo', 'ORCAMENTOS'], [/^(venda|venda (de |no )?balcao)$/, 'venda', 'ORDENS_SERVICO'],
    [/^cliente$/, '#cliente', 'CLIENTES'], [/^(veiculo|carro)$/, '#veiculo', 'VEICULOS'], [/^conta a pagar$/, '#pagar', 'CONTAS_PAGAR'], [/^conta a receber$/, '#receber', 'PAGAMENTOS']
  ];
  function entender(frase) {
    var t = norm(frase).replace(/[.,;:!?"]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(por favor|oi|ola|ei) /, '').replace(/ por favor$/, ''), m, i;
    if (/^(sincronizar?|atualizar?)( tudo| agora| a tela)?$/.test(t)) return { f: 'sinc' };
    if (/^(quero )?(excluir?|exclui|apagar?|apague|cancelar?|cancele|estornar?|receber?|recebe|fechar?|feche|salvar?|salve|inativar?|remover?|remove)( |$)/.test(t)) return { f: 'nao', msg: 'Por segurança, isso não é feito por voz. Abra a tela e toque no botão.' };
    m = /^(?:(?:quero |vamos )?(?:criar?|fazer?|faz|abrir?|abre|abra|cadastrar?|lancar?|adicionar?|comecar?) (?:uma? )(?:nov[ao] )?|(?:(?:criar?|fazer?|faz|abrir?|abre|abra|cadastrar?|lancar?|adicionar?|comecar?) )?nov[ao] |(?:criar?|cadastrar?|lancar?|fazer|faz) )(.+)$/.exec(t);
    if (m) for (i = 0; i < NOVOS.length; i++) if (NOVOS[i][0].test(m[1])) return { f: 'novo', to: NOVOS[i][1], perm: NOVOS[i][2] };
    var s = t.replace(/^(quero )?(abrir?|abre|abra|ir para|ir pra|ir pro|ir|vai para|vai pra|vai pro|va para|mostrar?|mostre|ver|entrar?|voltar?)( (o|a|os|as|no|na|nos|nas|em|para|pra|pro))? /, '').replace(/^(a )?tela (de |do |da |dos |das )?/, '');
    for (i = 0; i < TELAS.length; i++) if (TELAS[i][1].test(s) || TELAS[i][1].test(s.replace(/^(o|a|os|as) /, ''))) return { f: 'tela', to: TELAS[i][0], aba: TELAS[i][2] };
    m = /^(ordem de servico|ordem|os|o s|orcamento|venda)( numero)? (\d{1,6})$/.exec(s);
    if (m) {
      var k = m[1] === 'orcamento' ? 'orc' : m[1] === 'venda' ? 'venda' : 'os';
      var l = (k === 'orc' ? S.d.orcamentos : S.d.ordens.filter(function (o) { return (o.tipo === 'VENDA') === (k === 'venda'); })).filter(function (o) { return +String(o.numero_sequencial).split('-').pop() === +m[3]; });
      if (l.length) { var x = l[l.length - 1]; return { f: 'abrir', to: k === 'orc' ? 'orcamento/' + x.id_orcamento : 'os-det/' + x.id_ordem_servico }; }
      return { f: 'nao', msg: 'Não achei ' + (k === 'orc' ? 'o orçamento' : k === 'venda' ? 'a venda' : 'a ordem de serviço') + ' número ' + m[3] + '.' };
    }
    var q = s.replace(/^(procurar?|procure|buscar?|busque|pesquisar?|achar?|ache|cade|onde esta|onde ta|quanto (custa|e|ta)|qual (e )?o preco (de|do|da)|preco (de|do|da)|quantos?|tem)( (por|pelo|pela|o|a|os|as|um|uma))? /, '').replace(/^(o |a )?(cliente|placa|carro|veiculo|peca|produto|servico) (?=\S)/, '').replace(/ (tem|ha)( no estoque| em estoque)?$/, '').replace(/ (no|em) estoque$/, '');
    return { f: 'busca', q: placa(q) || q };
  }
  function fazer(frase) {
    var p = entender(frase);
    if (p.f === 'sinc') return Sinc.agora($('#sinc'));
    if (p.f === 'nao') return toast(p.msg, 'bad');
    if (p.f === 'busca') return buscaGlobal(p.q);
    if (p.f === 'novo') {
      if (!pode(p.perm, 'CRIAR')) return toast('Seu acesso não permite isso. Fale com o dono da oficina.', 'bad');
      if (p.to === '#cliente') return formCliente();
      if (p.to === '#veiculo') return formVeiculo();
      if (p.to === '#pagar') return ACT['pagar-nova']();
      if (p.to === '#receber') return ACT['rec-nova']();
      return go(p.to);
    }
    if (p.f === 'tela') {
      var ok = NAV.some(function (g) { return g.itens.some(function (i) { return i[0] === p.to && (!i[3] || pode(i[3], i[4] || 'LER')); }); });
      if (!ok) return toast('Seu acesso não permite abrir essa tela. Fale com o dono da oficina.', 'bad');
      if (p.aba) S.f.fin_aba = p.aba;
    }
    go(p.to);
  }

  /* ---------------- Janela "Pode falar" ---------------- */
  function janela() {
    if (modais.length) return;
    modal({
      title: 'Falar com o app', cls: 'voz', onClose: parar,
      body: '<button class="voz-mic" id="vz-b" type="button" aria-label="Falar">' + ic('mic', 'lg') + '</button><div class="voz-t" id="vz-t" role="status"></div>' +
        '<div class="voz-ex"><small>Você pode dizer</small><span>“Nova ordem de serviço”</span><span>“Abrir o caixa”</span><span>“Procurar filtro de óleo”</span><span>Uma placa: “A B C 1 D 2 3”</span><span>“Contas a pagar”</span></div>' +
        '<p class="hint" style="margin:14px 0 0;text-align:center">A voz só abre, procura e escreve. Ela nunca salva, recebe nem cancela.</p>',
      onMount: function (el, close) {
        var b = $('#vz-b', el), t = $('#vz-t', el);
        function comecar() {
          t.className = 'voz-t'; t.textContent = 'Pode falar…';
          var s = ouvir({
            parcial: function (x) { t.textContent = '“' + x + '”'; },
            fim: function (x) { t.textContent = '“' + x + '”'; setTimeout(function () { if (el.isConnected) { close(); fazer(x); } }, 350); },
            erro: function (m) { t.className = 'voz-t ruim'; t.textContent = m; },
            parou: function () { b.classList.remove('ouvindo'); }
          });
          if (s) b.classList.add('ouvindo');
        }
        b.onclick = function () { if (b.classList.contains('ouvindo')) terminar(); else comecar(); };
        comecar();
      }
    });
  }
  window.addEventListener('hashchange', parar);
  document.addEventListener('visibilitychange', function () { if (document.hidden) parar(); });
  return { tem: tem, colocar: colocar, janela: janela, entender: entender, ocupado: function () { return !!atual; }, botao: botao };
})();
ACT['falar'] = function () { PatioVoz.janela(); };
ACT['tema-menu'] = function () { ACT.tema(null, {}); desenharNav(S.rota); };
