/* Pátio - entrada, conta e assinatura. Desenvolvido por Adilton Andre. (c) 2026 Todos os direitos reservados. */
'use strict';

/* ---------------- Servidor e memória do aparelho ---------------- */
function novoPedido() { return b64url(crypto.getRandomValues(new Uint8Array(18))); }
function servidor(acao, token, dados, pedido) {
  return fetch(window.APP.SERVIDOR, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ acao: acao, token: token || '', dados: dados || {}, pedido: pedido || '' }) })
    .then(function (r) { if (!r.ok) throw new Error('x'); return r.json(); })
    .catch(function () { var e = new Error('Sem conexão com o servidor. Confira a internet e tente de novo.'); e.codigo = 'REDE'; throw e; })
    .then(function (r) {
      if (r.ok) return r.dados;
      var e = new Error(r.erro); e.codigo = r.codigo; throw e;
    });
}
/* O navegador pode bloquear a memória do site; o app funciona, só pede login de novo. */
var Memoria = {
  ler: function (k) { try { return sessionStorage.getItem('patio_' + k) || localStorage.getItem('patio_' + k) || ''; } catch (e) { return ''; } },
  gravar: function (k, v, soAgora) {
    try {
      localStorage.removeItem('patio_' + k); sessionStorage.removeItem('patio_' + k);
      if (v) (soAgora ? sessionStorage : localStorage).setItem('patio_' + k, v);
    } catch (e) { console.info('Sem memória no navegador'); }
  }
};
function linkApp() { return location.origin + location.pathname.replace(/[^/]*$/, ''); }
function b64url(b) { return btoa(String.fromCharCode.apply(null, new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function aparelho() {
  var u = navigator.userAgent;
  var so = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'Aparelho';
  var nav = /SamsungBrowser/.test(u) ? 'Samsung Internet' : /Edg/.test(u) ? 'Edge' : /Firefox|FxiOS/.test(u) ? 'Firefox' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : 'navegador';
  return so + ', ' + nav;
}
/* A peça padrão "Instalar no celular" usa estes nomes. */
function cab(t) { cab.titulo = t; return ''; }
function abrir(html) { return modal({ title: cab.titulo, body: html }).el; }
function avisar(t, ruim) { toast(t, ruim ? 'bad' : 'ok'); }

/* ---------------- Tela de entrada ---------------- */
var INFO = {}, conta = null, vigia = 0, ehPainel = false;
var GOOGLE = '<svg class="i g" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.500 12.200c0-.6-.1-1.100-.2-1.600H12v3.200h4.800a4.100 4.100 0 0 1-1.800 2.700v2.200h2.900c1.700-1.600 2.600-3.900 2.600-6.500z" fill="#4285F4"/><path d="M12 21c2.400 0 4.500-.8 5.900-2.200L15 16.500c-.8.5-1.800.9-3 .9-2.300 0-4.300-1.600-5-3.700H4v2.300A9 9 0 0 0 12 21z" fill="#34A853"/><path d="M7 13.700a5.400 5.400 0 0 1 0-3.400V8H4a9 9 0 0 0 0 8z" fill="#FBBC05"/><path d="M12 6.600c1.300 0 2.500.5 3.400 1.300l2.600-2.600A9 9 0 0 0 4 8l3 2.300c.7-2.100 2.700-3.700 5-3.700z" fill="#EA4335"/></svg>';
function contato() { return INFO.contato || (S.d && S.d.contato) || CREDITOS; }
function creditos() {
  var c = contato();
  return '<p class="login-credit">Desenvolvido por <b>' + esc(c.nome) + '</b>. Quer este app na sua oficina? <a target="_blank" rel="noopener" href="' + esc(waLink(c.whatsapp, 'Olá! Quero saber mais sobre o app Pátio.')) + '">WhatsApp</a> · <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a><br><a href="manual.html">Manual</a> · <a href="privacidade.html">Privacidade</a> · <a href="termos.html">Termos de uso</a> · versão ' + esc(Core.VERSAO) + '</p>';
}
function moldura(html) {
  clearInterval(vigia); tirarPin(); tampa();
  modais.slice().forEach(function (c) { c(); });
  S.d = null; aplicarTema();
  var f = S.marca && S.marca.fundo;
  document.title = 'Pátio: gestão de oficina';
  $('#root').innerHTML = '<div class="login"><div class="login-art' + (f ? ' has-bg" style="background-image:url(&quot;' + esc(f) + '&quot;)' : '') + '">' +
    '<div class="brand" style="padding:0"><img class="marca-app" src="icones/icone-192.png" alt=""><div><b>Pátio</b><span>Gestão de oficina</span></div></div>' +
    '<div><h1>Sua oficina <em>no controle</em>, do orçamento ao cupom.</h1><p>Orçamentos, ordens de serviço, estoque, caixa e nota fiscal em um só lugar, no computador ou no celular.</p></div>' +
    '<div class="login-feats"><span>' + ic('shield', 'sm') + 'Dados no seu Google Drive</span><span>' + ic('users', 'sm') + 'Sua equipe com usuário e senha</span><span>' + ic('printer', 'sm') + 'Cupom 58/80 mm</span></div></div>' +
    '<div class="login-form"><div class="cx">' + html + '<div class="cx-inst">' + Instalar.botao() + '</div>' + creditos() + (ehPainel ? '<a class="escudo" href="https://adiltonandreapps.github.io/painel/" title="Painel do desenvolvedor" aria-label="Painel do desenvolvedor">' + ic('shield') + '</a>' : '') + '</div></div></div>';
  window.scrollTo(0, 0);
}
function campoE(rot, attrs, dica) { return '<div class="field"><label>' + rot + '<input class="inp" ' + attrs + '></label>' + (dica ? '<span class="hint">' + dica + '</span>' : '') + '</div>'; }
function erroE(msg) { return '<div class="err" role="alert"' + (msg ? '' : ' hidden') + '>' + esc(msg || '') + '</div>'; }
/* Trava o botão enquanto envia e mostra o erro dentro da própria tela. */
function aoEnviar(form, texto, f) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var b = $('[type=submit]', form), er = $('.err', form), antes = b.innerHTML;
    if (b.disabled) return;
    er.hidden = true; b.disabled = true; b.innerHTML = '<span class="spin"></span>' + texto;
    try { await f(form.elements); }
    catch (x) { if (!x.silent) { er.textContent = x.message; er.hidden = false; er.scrollIntoView({ block: 'nearest' }); } }
    b.disabled = false; b.innerHTML = antes;
  });
}
function tampa(t) {
  var d = $('.tampa');
  if (!t) { if (d) d.remove(); return; }
  if (!d) { d = document.createElement('div'); d.className = 'tampa'; d.setAttribute('role', 'alert'); d.innerHTML = '<div><span class="spin"></span><b></b></div>'; document.body.appendChild(d); }
  $('b', d).textContent = t;
}

function telaEntrar(msg) {
  if (Memoria.ler('oficina')) return telaEquipe(msg);
  moldura('<h2>Entrar</h2>' + erroE(msg) +
    '<button class="btn lg block google" data-act="google">' + GOOGLE + 'Entrar com Google</button><p class="hint">Para o dono: criar a oficina ou abrir a que já é sua.</p><div class="ou">ou</div>' +
    '<button class="btn lg block" data-act="equipe">' + ic('users') + 'Sou da equipe</button><p class="hint">Entre com o código da oficina, usuário e senha. Não precisa de Gmail.</p>' +
    '<button class="btn block" data-act="demo">' + ic('zap', 'sm') + 'Ver demonstração, sem cadastro</button>');
}
function telaEquipe(msg) {
  var of = Memoria.ler('oficina');
  moldura('<h2>Entrar na oficina</h2><form>' + erroE(msg) +
    campoE('Código da oficina', 'name="oficina" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" required value="' + esc(of) + '"', of ? '' : 'O dono tem este código em Minha conta, Funcionários.') +
    campoE('Usuário', 'name="usuario" autocomplete="username" autocapitalize="none" spellcheck="false" required') + campoE('Senha', 'name="senha" type="password" autocomplete="current-password" required') +
    '<label class="marcar"><input type="checkbox" name="manter" checked> Manter conectado neste aparelho</label>' +
    '<button class="btn primary lg block" type="submit">Entrar</button><p class="hint">Esqueceu a senha? Peça ao dono da oficina para criar uma nova.</p></form><button class="btn block ghost" data-act="voltar-entrada">Sou o dono da oficina</button>');
  aoEnviar($('#root form'), 'Entrando…', async function (c) {
    var r = await servidor('entrar', '', { oficina: c.oficina.value, usuario: c.usuario.value, senha: c.senha.value, manter: c.manter.checked, aparelho: aparelho() });
    guardarToken(r.token, !c.manter.checked); Memoria.gravar('oficina', c.oficina.value.trim().toUpperCase());
    if (r.trocarSenha) telaTrocarSenha(); else await iniciar();
  });
}
function guardarToken(t, soAgora) { S.token = t; S.demo = false; Memoria.gravar('token', t, soAgora); }

/* ---------------- Entrar com o Google ---------------- */
async function irAoGoogle() {
  tampa('Abrindo o Google…');
  try {
    if (!INFO.clientId) INFO = await servidor('estado');
    if (!INFO.configurado) { telaConfigurar(); return; }
    var v = b64url(crypto.getRandomValues(new Uint8Array(32))), estado = b64url(crypto.getRandomValues(new Uint8Array(16)));
    var desafio = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
    localStorage.setItem('patio_ida', JSON.stringify({ v: v, estado: estado, em: Date.now() }));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
      client_id: INFO.clientId, redirect_uri: linkApp(), response_type: 'code', scope: 'openid email profile https://www.googleapis.com/auth/drive.file',
      access_type: 'offline', prompt: 'select_account consent', include_granted_scopes: 'false', code_challenge: desafio, code_challenge_method: 'S256', state: estado }));
  } catch (e) { tampa(); erro(e); }
}
/* Volta do Google: confere se a resposta é do login que este aparelho pediu. */
async function voltaDoGoogle(q) {
  var ida = null;
  try { ida = JSON.parse(localStorage.getItem('patio_ida')); localStorage.removeItem('patio_ida'); } catch (e) { console.info('Sem memória no navegador'); }
  history.replaceState(null, '', linkApp());
  if (q.get('error')) throw new Error(q.get('error') === 'access_denied' ? 'O login com o Google foi cancelado.' : 'O Google não concluiu o login. Tente de novo.');
  if (!ida || ida.estado !== q.get('state') || Date.now() - ida.em > 9e5) throw new Error('Este login expirou. Tente de novo.');
  INFO = await servidor('estado');
  var r = await servidor('entrarGoogle', '', { codigo: q.get('code'), verificador: ida.v, retorno: linkApp(), manter: true, aparelho: aparelho() });
  ehPainel = !!r.painel;
  if (r.token) { guardarToken(r.token); Memoria.gravar('conta', ''); Memoria.gravar('oficina', ''); return iniciar(); }
  conta = r.situacao; Memoria.gravar('conta', r.conta);
  telaConta();
}
function oiConta() { return '<p class="hint">Conta: ' + esc(conta.email) + ' · <button class="lk" data-act="outra-conta">trocar</button></p>'; }
/* Entrou com o Google e ainda não tem oficina: testar, assinar, esperar ou criar. */
function telaConta(msg) {
  var s = conta.situacao, c = conta.contato;
  if (s === 'liberado') {
    moldura('<h2>Vamos criar sua oficina</h2><p>O app cria uma pasta no seu Google Drive com a planilha dos dados. Só você tem acesso.</p>' + oiConta() + '<form>' + erroE(msg) +
      campoE('Nome da oficina', 'name="nome" maxlength="80" required autocomplete="organization" placeholder="Como aparece para o cliente"') +
      '<div class="field"><span class="rot">Onde guardar</span><label class="marcar"><input type="radio" name="onde" value="" checked> No Meu Drive</label><label class="marcar"><input type="radio" name="onde" value="escolher"> Escolher uma pasta</label></div>' +
      '<button class="btn primary lg block" type="submit">Criar minha oficina</button></form>');
    aoEnviar($('#root form'), 'Criando…', function (f) { return criarOficina(f.nome.value, f.onde.value); });
    return;
  }
  if (s === 'pendente') {
    moldura('<h2>Pedido enviado</h2><p>Assim que ' + esc(c.nome) + ' liberar, esta tela muda sozinha. Você também recebe um e-mail.</p>' + oiConta() +
      '<a class="btn primary lg block" target="_blank" rel="noopener" href="' + esc(waLink(c.whatsapp, 'Olá! Pedi a liberação do Pátio com a conta ' + conta.email + '.')) + '">Falar no WhatsApp</a><button class="btn block" data-act="ver-conta">Já fui liberado</button><button class="btn block ghost" data-act="outro-pedido">Tenho um código ou quero testar</button>');
    vigia = setInterval(function () { if (!document.hidden) verConta(true); }, 30000);
    return;
  }
  if (s === 'vencida' || s === 'bloqueado') {
    moldura('<h2>' + (s === 'vencida' ? 'Seu prazo terminou' : 'Acesso suspenso') + '</h2><p>Fale com ' + esc(c.nome) + ' para continuar usando.</p>' + oiConta() + '<a class="btn primary lg block" target="_blank" rel="noopener" href="' + esc(waLink(c.whatsapp, 'Olá! Quero assinar o Pátio com a conta ' + conta.email + '.')) + '">Falar no WhatsApp</a><button class="btn block" data-act="ver-conta">Conferir de novo</button>');
    return;
  }
  telaPedido();
}
var MESES = [[1, '1 mês'], [2, '2 meses'], [3, '3 meses'], [6, '6 meses'], [12, '12 meses']];
function opcoesMeses() { return MESES.map(function (m) { return '<option value="' + m[0] + '">' + m[1] + '</option>'; }).join(''); }
function telaPedido() {
  var t = conta.teste;
  function op(v, on, b, sm) { return '<label class="escolha"><input type="radio" name="modo" value="' + v + '"' + (on ? ' checked' : '') + '><span><b>' + b + '</b><small>' + sm + '</small></span></label>'; }
  moldura('<h2>Como você quer começar?</h2>' + oiConta() + '<form>' + erroE() + (t ? op('teste', true, 'Testar grátis por ' + t + ' dias', 'Começa agora, sem pagar e sem cartão.') : '') +
    op('assinar', !t, 'Quero assinar', esc(conta.contato.nome) + ' combina o valor com você e libera.') + op('codigo', false, 'Tenho um código de ativação', 'O app abre liberado na hora.') +
    '<div class="field" data-so="assinar"><label>Por quanto tempo?<select class="inp" name="interesse">' + opcoesMeses() + '</select></label></div><div data-so="codigo">' + campoE('Código de ativação', 'name="codigo" autocomplete="off" autocapitalize="characters"') + '</div>' +
    campoE('Seu WhatsApp com DDD', 'name="whatsapp" type="tel" data-mask="fone" inputmode="tel" autocomplete="tel-national" required') +
    '<p class="hint">Ao continuar, você aceita os <a href="termos.html" target="_blank">termos</a>. Seu nome, e-mail e WhatsApp vão para o desenvolvedor; os dados da oficina, não.</p><button class="btn primary lg block" type="submit">Continuar</button></form>');
  var f = $('#root form'), c = f.elements;
  function mostra() { $$('[data-so]', f).forEach(function (e) { e.hidden = e.dataset.so !== c.modo.value; }); }
  f.addEventListener('change', mostra); mostra();
  aoEnviar(f, 'Enviando…', async function () {
    var m = c.modo.value;
    if (m === 'codigo' && !c.codigo.value.trim()) throw new Error('Digite o código de ativação.');
    conta = await naConta('pedir', { modo: m, whatsapp: c.whatsapp.value, interesse: c.interesse.value, codigo: m === 'codigo' ? c.codigo.value : '' });
    telaConta();
  });
}
function naConta(acao, d) {
  return servidor(acao, Memoria.ler('conta'), d).catch(function (e) {
    if (e.codigo === 'SESSAO') { Memoria.gravar('conta', ''); telaEntrar(e.message); e.silent = true; }
    throw e;
  });
}
async function verConta(quieto) {
  if (!quieto) tampa('Conferindo…');
  try {
    var n = await naConta('situacao');
    if (n.situacao !== conta.situacao) { conta = n; telaConta(); } else if (!quieto) toast('Ainda não foi liberado.');
  } catch (e) { if (!quieto) erro(e); }
  if (!quieto) tampa();
}
async function criarOficina(nome, onde) {
  var pasta = '';
  if (onde) {
    tampa('Abrindo suas pastas…');
    try { pasta = await escolherPasta((await naConta('seletor')).acesso); } finally { tampa(); }
    if (!pasta) return;
  }
  tampa('Criando sua oficina no Google Drive…');
  try {
    var r = await naConta('criarOficina', { nome: nome, pasta: pasta, manter: true, aparelho: aparelho(), fuso: Intl.DateTimeFormat().resolvedOptions().timeZone });
    guardarToken(r.token); Memoria.gravar('conta', '');
    await iniciar();
    if (S.d) primeirosPassos();
  } finally { tampa(); }
}
/* Seletor oficial do Google. O app só enxerga a pasta que a pessoa escolher. */
async function escolherPasta(acesso) {
  if (!window.gapi) await new Promise(function (ok, no) {
    var s = document.createElement('script');
    s.src = 'https://apis.google.com/js/api.js'; s.onload = ok;
    s.onerror = function () { s.remove(); no(new Error('Não consegui abrir o seletor do Google. Escolha No Meu Drive.')); };
    document.head.appendChild(s);
  });
  await new Promise(function (ok) { window.gapi.load('picker', ok); });
  return new Promise(function (ok) {
    var P = window.google.picker;
    new P.PickerBuilder().setOAuthToken(acesso).setDeveloperKey(INFO.chaveApi).setAppId(INFO.clientId.split('-')[0]).setLocale('pt-BR').setTitle('Escolha onde criar a pasta do Pátio')
      .addView(new P.DocsView(P.ViewId.FOLDERS).setSelectFolderEnabled(true).setIncludeFolders(true).setMimeTypes('application/vnd.google-apps.folder').setParent('root'))
      .setCallback(function (d) { if (d.action === P.Action.LOADED) tampa(); if (d.action === P.Action.PICKED) ok(d.docs[0].id); if (d.action === P.Action.CANCEL) ok(''); }).build().setVisible(true);
  });
}
/* Primeira vez do desenvolvedor: liga o login do Google. */
function telaConfigurar() {
  moldura('<h2>Ligar o login do Google</h2><p class="hint">Só o desenvolvedor faz isto, uma vez. O passo a passo está no guia do desenvolvedor.</p><form>' + erroE() +
    campoE('Código de configuração', 'name="codigo" autocomplete="off" autocapitalize="characters" required', 'Aparece ao executar a função instalar.') + campoE('ID do cliente', 'name="clientId" autocomplete="off" required') + campoE('Chave secreta do cliente', 'name="segredo" type="password" autocomplete="off" required') + campoE('Chave de API', 'name="chaveApi" autocomplete="off" required') +
    '<p class="hint">Endereço para autorizar no Google Cloud:<br><b>' + esc(linkApp()) + '</b></p><button class="btn primary lg block" type="submit">Salvar</button></form>');
  aoEnviar($('#root form'), 'Salvando…', async function (c) {
    await servidor('configurar', '', { codigo: c.codigo.value, clientId: c.clientId.value, segredo: c.segredo.value, chaveApi: c.chaveApi.value });
    toast('Login do Google ligado.'); INFO = await servidor('estado'); telaEntrar();
  });
}

/* ---------------- Sessão, senha e PIN ---------------- */
function sair(expirou, msg) {
  var t = S.token, demo = S.demo;
  S.token = null; S.demo = false; S.editing = false; Memoria.gravar('token', '');
  if (!expirou || demo) { S.marca = null; LS.set('marca', null); }
  if (t && !expirou && !demo) servidor('sair', t).catch(function () { console.info('Sessão encerrada só no aparelho'); });
  if (location.hash) history.replaceState(null, '', linkApp());
  S.d = null; iconeAba();
  telaEntrar(expirou ? msg || 'Sua sessão terminou. Entre de novo.' : '');
}
function telaTrocarSenha() {
  moldura('<h2>Crie sua senha</h2><p>A senha que você recebeu é provisória. Escolha uma só sua.</p><form>' + CAMPOS_SENHA() + '<button class="btn primary lg block" type="submit">Salvar e continuar</button></form><button class="btn block ghost" data-act="sair-ja">Sair</button>');
  aoEnviar($('#root form'), 'Salvando…', async function (c) { await trocarSenha(c); await iniciar(); });
}
function CAMPOS_SENHA() {
  return erroE() + campoE('Senha atual', 'name="atual" type="password" autocomplete="current-password" required') +
    campoE('Senha nova', 'name="nova" type="password" autocomplete="new-password" minlength="8" required', 'Pelo menos 8 caracteres, com letras e números.') + campoE('Repita a senha nova', 'name="nova2" type="password" autocomplete="new-password" required');
}
async function trocarSenha(c) {
  if (c.nova.value !== c.nova2.value) throw new Error('As duas senhas novas estão diferentes.');
  await api('trocarSenha', { atual: c.atual.value, nova: c.nova.value });
}
/* O PIN cobre a tela sem apagar o que está atrás: uma OS sendo preenchida não se perde. */
function tirarPin() { var t = $('.pin'); if (!t) return; t.remove(); Array.from(document.body.children).forEach(function (e) { e.inert = false; }); }
function telaPin() {
  if ($('.pin')) return;
  tampa();
  Array.from(document.body.children).forEach(function (e) { if (!e.classList.contains('toasts')) e.inert = true; });
  var t = document.createElement('div');
  t.className = 'pin';
  t.innerHTML = '<div class="cx"><img class="marca-app" src="' + (S.marca && S.marca.logo || 'icones/icone-192.png') + '" alt=""><h2>Digite seu PIN</h2><form>' + erroE() + campoE('6 números', 'name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="6" required') + '<button class="btn primary lg block" type="submit">Abrir</button></form><button class="btn block ghost" data-esq>Esqueci o PIN</button></div>';
  document.body.appendChild(t);
  var form = $('form', t), c = form.elements.pin;
  c.focus();
  c.oninput = function () { c.value = c.value.replace(/\D/g, ''); if (c.value.length === 6) form.requestSubmit(); };
  $('[data-esq]', t).onclick = function () { sair(); };
  aoEnviar(form, 'Conferindo…', async function () {
    try { await api('desbloquear', { pin: c.value }); } catch (e) { c.value = ''; throw e; }
    tirarPin();
    if (!S.d) await iniciar();
  });
}

/* ---------------- Abrir o app ---------------- */
async function iniciar(abertura) {
  if (!S.d) $('#root').innerHTML = '<div class="boot"><div class="brand-mark">' + ic('wrench', 'lg') + '</div></div>';
  try { S.d = await api('bootstrap', { abertura: !!abertura }); }
  catch (e) {
    if (e.silent) return;
    $('#root').innerHTML = '<div class="boot"><div style="text-align:center;padding:24px"><p>' + esc(e.message) + '</p><button class="btn primary" data-act="tentar">Tentar de novo</button></div></div>';
    return;
  }
  aplicarTema(); montarShell();
  if (String(cfg('MARCA_VERSAO', '')) !== String(S.marca && S.marca.versao || '')) carregarMarca(); else aplicarMarca();
  if (!location.hash || location.hash === '#') { history.replaceState(null, '', '#/painel'); }
  render();
  Sinc.ligar();
  if (S.d.novidades && S.d.novidades.mostrar) mostrarNovidades(true);
}
async function comecar() {
  document.addEventListener('click', function (e) { if (e.target.closest('[data-a=instalar]')) Instalar.abrir(); });
  aplicarTema();
  var q = new URLSearchParams(location.search), h = location.hash.match(/^#of=([A-Za-z0-9]{4,12})$/);
  if (h) { Memoria.gravar('oficina', h[1].toUpperCase()); history.replaceState(null, '', linkApp()); }
  if (q.has('demo')) return Demo.comecar();
  if (q.has('code') || q.has('error')) {
    tampa('Entrando…');
    try { await voltaDoGoogle(q); } catch (e) { telaEntrar(e.message); }
    tampa();
    return;
  }
  S.token = h ? null : Memoria.ler('token') || null;
  if (S.token) return iniciar(true);
  if (Memoria.ler('conta') && !h) {
    try { INFO = await servidor('estado'); conta = await naConta('situacao'); return telaConta(); } catch (e) { return telaEntrar(e.silent ? '' : e.message); }
  }
  telaEntrar();
  servidor('estado').then(function (r) { INFO = r; if (r.instalado && !r.configurado) telaConfigurar(); }).catch(function () { console.info('Servidor fora do ar'); });
}

/* ---------------- Assinatura ---------------- */
function nomeLicenca(l) { return l.situacao === 'bloqueado' ? 'Assinatura suspensa' : l.teste ? (l.pode ? 'Teste grátis' : 'O teste grátis terminou') : l.pode ? 'Assinatura ativa' : 'Assinatura vencida'; }
function diasLicenca(l) { return l.validade ? Math.round((Date.parse(l.validade + 'T12:00:00Z') - Date.parse(hoje() + 'T12:00:00Z')) / 864e5) : null; }
function avisoLicenca() {
  var l = S.d.licenca; if (!l || S.demo) return '';
  var adm = S.d.usuario.perfil_id === 'ADMIN', b = adm ? '<button class="btn sm" data-act="licenca">Assinatura</button>' : '', n = diasLicenca(l);
  if (!l.pode) return '<div class="banner warn">' + ic('alert') + '<div class="tx"><b>' + nomeLicenca(l) + '</b>Você continua vendo tudo e termina o que está aberto. Para lançar algo novo, ' + (adm ? 'renove.' : 'fale com o dono da oficina.') + '</div>' + b + '</div>';
  if (!adm || n === null || (!l.teste && n > 7)) return '';
  return '<div class="banner info">' + ic('clock') + '<div class="tx"><b>' + (l.teste ? 'Teste grátis: ' : 'Sua assinatura termina em ') + (n === 0 ? 'último dia' : n + (n === 1 ? ' dia' : ' dias') + (l.teste ? (n === 1 ? ' restante' : ' restantes') : '')) + '</b>' + (l.teste ? 'Assine quando quiser: seus lançamentos continuam.' : 'Renove para não parar.') + '</div>' + b + '</div>';
}
ACT['licenca'] = function () {
  var l = S.d.licenca, c = contato();
  modal({
    title: 'Assinatura', body: '<div class="sum-line"><span>Situação</span><b>' + nomeLicenca(l) + '</b></div><div class="sum-line"><span>Válida até</span><b>' + (l.validade ? dBR(l.validade) : 'sem vencimento') + '</b></div><div class="sum-line"><span>Usuários</span><b>' + (l.limiteUsuarios ? 'até ' + l.limiteUsuarios : 'sem limite') + '</b></div>' +
      (l.validade ? '<form style="margin-top:16px">' + erroE() + '<div class="field"><label>' + (l.teste ? 'Quero assinar por' : 'Quero renovar por') + '<select class="inp" name="interesse">' + opcoesMeses() + '</select></label></div><button class="btn primary block" style="margin-top:12px" type="submit">Enviar pedido</button></form>' : ''),
    foot: '<button class="btn ghost" id="lc">Conferir agora</button><span class="sp"></span><a class="btn ok" target="_blank" rel="noopener" href="' + esc(waLink(c.whatsapp, 'Olá! Sou da ' + nomeOficina() + ' e quero falar sobre a assinatura do Pátio.')) + '">' + ic('chat', 'sm') + 'Falar com ' + esc(c.nome) + '</a>',
    onMount: function (el, close) {
      if (l.validade) aoEnviar($('form', el), 'Enviando…', async function (f) { await api('assinar', { interesse: f.interesse.value }); close(); toast('Pedido enviado. ' + c.nome + ' vai falar com você.'); });
      $('#lc', el).onclick = function () { busy(this, function () { return api('conferirLicenca').then(function (n) { S.d.licenca = n; close(); render(); toast(nomeLicenca(n) + (n.validade ? ' até ' + dBR(n.validade) : '') + '.'); }); }); };
    }
  });
};

/* ---------------- Minha conta ---------------- */
VIEWS.conta = {
  render: function () {
    var u = S.d.usuario, adm = u.perfil_id === 'ADMIN';
    function linha(act, icone, t, sub) { return '<button class="a lin" data-act="' + act + '"><span class="ic" style="background:var(--neutral-bg)">' + ic(icone, 'sm') + '</span><span class="tx"><b>' + t + '</b><small>' + sub + '</small></span>' + ic('right', 'sm') + '</button>'; }
    var l = S.d.licenca;
    return {
      title: 'Minha conta',
      html: '<div class="conta"><div class="card"><div class="card-b"><div class="pick"><div class="ava">' + esc(iniciais(u.nome)) + '</div><div class="tx"><b>' + esc(u.nome) + '</b><small>' + esc(u.login) + ' · ' + esc(S.d.perfis[u.perfil_id]) + '</small></div></div><div class="alist" style="margin-top:12px">' +
        (adm && l ? linha('licenca', 'card', 'Assinatura', esc(nomeLicenca(l)) + (l.validade ? ' até ' + dBR(l.validade) : '')) : '') +
        (pode('USUARIOS', 'LER') ? linha('funcionarios', 'users', 'Funcionários', pode('USUARIOS', 'CRIAR') ? 'Adicione quem vende e atende, ou troque a senha' : 'Veja quem usa o app') : '') +
        (u.dono || S.demo ? '' : linha('senha', 'lock', 'Trocar minha senha', 'Desconecta seus outros aparelhos')) +
        (S.demo ? '' : linha('pin', 'shield', 'PIN para abrir o app', u.tem_pin ? 'Ligado' : 'Desligado. Trave o app com 6 números') + linha('aparelhos', 'celular', 'Aparelhos conectados', 'Veja e desconecte')) +
        '</div></div></div><div class="card"><div class="card-b"><div class="alist"><a class="a lin" href="manual.html" target="_blank"><span class="ic" style="background:var(--neutral-bg)">' + ic('livro', 'sm') + '</span><span class="tx"><b>Manual</b><small>Passo a passo com imagens</small></span>' + ic('right', 'sm') + '</a>' +
        linha('novidades', 'zap', 'Novidades', 'O que mudou em cada versão') + linha('sobre', 'info', 'Sobre o Pátio', 'Versão ' + esc(Core.VERSAO) + ', créditos e contato') + '</div><div class="btn-row" style="margin-top:14px">' + Instalar.botao() + '<button class="btn" data-act="sair">' + ic('logout', 'sm') + 'Sair</button></div></div></div></div>'
    };
  }
};
ACT['funcionarios'] = function () { go('config/usuarios'); };
ACT['senha'] = function () {
  modal({ title: 'Trocar minha senha', body: '<form class="pilha">' + CAMPOS_SENHA() + '<button class="btn primary block" type="submit">Salvar senha nova</button></form>',
    onMount: function (el, close) { aoEnviar($('form', el), 'Salvando…', async function (c) { await trocarSenha(c); close(); toast('Senha trocada. Seus outros aparelhos foram desconectados.'); }); } });
};
ACT['pin'] = function () {
  var u = S.d.usuario;
  modal({
    title: 'PIN para abrir o app', sub: 'O app pede o PIN sempre que for aberto ou ficar parado.',
    body: '<form class="pilha">' + erroE() + (u.dono ? '' : campoE('Sua senha', 'name="senha" type="password" autocomplete="current-password" required')) + campoE(u.tem_pin ? 'PIN novo' : 'PIN', 'name="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="6"', '6 números. Evite 123456 e datas de nascimento.') +
      '<button class="btn primary block" type="submit">Salvar PIN</button>' + (u.tem_pin ? '<button class="btn block danger" type="button" id="p0">Desligar o PIN</button>' : '') + '</form>',
    onMount: function (el, close) {
      var f = $('form', el), c = f.elements;
      async function salvar(pin) { await api('definirPin', { senha: c.senha ? c.senha.value : '', pin: pin }); u.tem_pin = !!pin; close(); render(); toast(pin ? 'PIN ligado.' : 'PIN desligado.'); }
      aoEnviar(f, 'Salvando…', async function () { if (!/^\d{6}$/.test(c.pin.value)) throw new Error('Digite o PIN de 6 números.'); await salvar(c.pin.value); });
      if (u.tem_pin) $('#p0', el).onclick = function () { var b = this; certeza('Desligar o PIN?', ['Quem pegar este aparelho desbloqueado consegue abrir o app.'], 'Desligar o PIN').then(function (ok) { if (ok) busy(b, function () { return salvar(''); }); }); };
    }
  });
};
ACT['aparelhos'] = function () {
  var m = modal({ title: 'Aparelhos conectados', sub: 'Não reconhece algum? Desconecte e troque sua senha.', body: '<div class="sk" style="height:120px"></div>' });
  api('aparelhos').then(function (r) {
    var b = $('.m-b', m.el);
    b.innerHTML = '<div class="alist">' + r.map(function (x) { return '<div class="a"><div class="ic" style="background:var(--neutral-bg)">' + ic('celular', 'sm') + '</div><div class="tx"><b>' + esc(x.aparelho) + '</b><small>' + (x.atual ? 'Este aparelho' : 'Entrou em ' + dhBR(x.criadaEm)) + '</small></div>' + (x.atual ? '' : '<button class="btn sm danger" data-d="' + esc(x.id) + '">Desconectar</button>') + '</div>'; }).join('') + '</div>';
    b.onclick = function (e) { var d = e.target.closest('[data-d]'); if (d) certeza('Desconectar este aparelho?', ['Ele sai do app na hora.', 'Para usar de novo nele, será preciso entrar outra vez.'], 'Desconectar').then(function (ok) { if (ok) busy(d, function () { return api('desconectarAparelho', { id: d.dataset.d }).then(function () { d.closest('.a').remove(); toast('Aparelho desconectado.'); }); }); }); };
  }).catch(function (e) { m.close(); erro(e); });
};
function mostrarNovidades(soNovas) {
  var l = S.d.novidades.lista.filter(function (v) { return !soNovas || v.nova; });
  modal({
    title: soNovas ? 'O app foi atualizado' : 'Novidades', body: l.map(function (v) { return '<div class="form-sec">Versão ' + esc(v.versao) + ' · ' + dBR(v.data) + '</div><ul class="novas">' + v.itens.map(function (i) { return '<li><b>' + esc(i.t) + '</b><span>' + esc(i.d) + '</span></li>'; }).join('') + '</ul>'; }).join(''),
    foot: '<button class="btn primary" data-close>Entendi</button>',
    onClose: function () { if (soNovas) { S.d.novidades.mostrar = false; api('novidadesVistas').catch(function () { console.info('Aviso volta na próxima vez'); }); } }
  });
}
ACT['novidades'] = function () { mostrarNovidades(false); };

/* ---------------- Equipe ---------------- */
function mensagemEquipe(login, senha) {
  return 'Oi! Este é o seu acesso ao app da ' + nomeOficina() + '.\n\nAbra: ' + linkApp() + '#of=' + S.d.codigo_oficina + (login ? '\nUsuário: ' + login : '') + (senha ? '\nSenha provisória: ' + senha + '\n\nO app vai pedir para você criar a sua senha.' : '');
}
function telaConvite(login, senha) {
  if (!S.d.codigo_oficina) return;
  var m = mensagemEquipe(login, senha);
  modal({
    title: login ? 'Enviar o acesso' : 'Código da oficina: ' + S.d.codigo_oficina, sub: login ? 'Mande agora: a senha provisória não aparece de novo.' : 'O link já abre com o código preenchido.',
    body: '<p class="msg">' + esc(m) + '</p>', foot: '<button class="btn" id="cp">Copiar</button><a class="btn ok" target="_blank" rel="noopener" href="' + esc('https://wa.me/?text=' + encodeURIComponent(m)) + '">' + ic('chat', 'sm') + 'Enviar pelo WhatsApp</a>',
    onMount: function (el) { $('#cp', el).onclick = function () { navigator.clipboard.writeText(m).then(function () { toast('Copiado.'); }, function () { toast('Não deu para copiar. Selecione o texto e copie.', 'bad'); }); }; }
  });
}
ACT['convite'] = function () { telaConvite(); };
function primeirosPassos() {
  modal({
    title: 'Sua oficina está pronta', sub: 'Três passos para começar. Dá para fazer depois.',
    body: '<ol class="passos"><li>Preencha os <b>dados da empresa</b>: saem no orçamento e no cupom.</li><li>Carregue a <b>lista pronta</b> de serviços e peças e ajuste os preços.</li><li>Cadastre a sua <b>equipe</b> e mande o acesso pelo WhatsApp.</li></ol>',
    foot: '<button class="btn ghost" data-close>Depois</button><button class="btn primary" id="pp">Preencher os dados</button>', onMount: function (el, close) { $('#pp', el).onclick = function () { close(); go('config/empresa'); }; }
  });
}

Object.assign(ACT, {
  'google': irAoGoogle, 'equipe': function () { telaEquipe(); }, 'demo': function () { Demo.comecar(); }, 'voltar-entrada': function () { Memoria.gravar('oficina', ''); telaEntrar(); },
  'outra-conta': function () { Memoria.gravar('conta', ''); ehPainel = false; telaEntrar(); }, 'ver-conta': function () { verConta(); }, 'outro-pedido': telaPedido, 'tentar': function () { iniciar(); }, 'sair-ja': function () { sair(); }
});
