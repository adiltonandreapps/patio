/* =====================================================================
   Pátio — interface da oficina. Desenvolvido por Adilton Andre
   Parte 1: base
   ===================================================================== */
'use strict';

/* ---------------- Créditos do desenvolvedor ---------------- */
var CREDITOS = {
  nome: 'Adilton Andre',
  email: 'adiltonandre@gmail.com',
  whatsapp: '5569999772514',
  github: 'https://github.com/adiltonandreapps',
  versao: Core.VERSAO
};

/* ---------------- Ícones (traço 24px) ---------------- */
var ICONS = {
  celular: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  pasta: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  livro: '<path d="M4 19.500A2.500 2.500 0 0 1 6.500 17H20V3H6.500A2.500 2.500 0 0 0 4 5.500zM4 19.500A2.500 2.500 0 0 0 6.500 22H20v-5"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  filecheck: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  box: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  stock: '<path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><rect width="12" height="12" x="6" y="10"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  sliders: '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  edit: '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  trend: '<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
  up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  dn: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8v8"/><path d="M11 8v8"/><path d="M15 8v8"/><path d="M18 8v8"/>',
  cash: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
  pix: '<path d="m12 2 4.5 4.5L12 11 7.5 6.5z"/><path d="m12 13 4.5 4.5L12 22l-4.5-4.5z"/><path d="m2 12 4.5-4.5L11 12l-4.5 4.5z"/><path d="m13 12 4.5-4.5L22 12l-4.5 4.5z"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  bolo: '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.500 2 4 2 2.500-2 4-2 2.500 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01"/>',
  dots: '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>'
};
function ic(n, c) { return '<svg class="i ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }

/* ---------------- Utilitários ---------------- */
function $(s, el) { return (el || document).querySelector(s); }
function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function num(v) { return Core.util.num(v); }
function r2(v) { return Core.util.r2(v); }
function dig(v) { return String(v === null || v === undefined ? '' : v).replace(/\D/g, ''); }
var BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
var N2 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function brl(v) { return BRL.format(num(v)); }
function cidadeUF() { var p = String(cfg('EMPRESA_CIDADE_UF', '')).split(/\s*[\/-]\s*(?=[A-Za-z]{2}\s*$)/); return { cidade: (p[0] || '').trim(), uf: (p[1] || '').trim().toUpperCase() }; }
function n2(v) { return N2.format(num(v)); }
function nint(v) { return num(v).toLocaleString('pt-BR', { maximumFractionDigits: 3 }); } // 2,5 litros continua 2,5
function hoje() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function dBR(iso) { if (!iso) return '—'; var s = String(iso); var m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] : s; }
function dhBR(iso) { if (!iso) return '—'; var s = String(iso); var m = s.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/); return m ? m[3] + '/' + m[2] + ' ' + m[4] + ':' + m[5] : dBR(s); }
function mesNome(ym) { var m = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']; return m[+ym.slice(5, 7) - 1]; }
function fDoc(v) {
  var d = dig(v); if (!d) return '';
  if (d.length < 11) d = ('00000000000' + d).slice(-11);
  if (d.length === 11) return d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  if (d.length === 14) return d.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  return d;
}
function fFone(v) {
  var d = dig(v); if (!d) return '';
  if (d.length > 11 && d.indexOf('55') === 0) d = d.slice(2);
  if (d.length === 11) return d.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  if (d.length === 10) return d.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  return d;
}
function fCep(v) { var d = dig(v); return d.length === 8 ? d.replace(/(\d{5})(\d{3})/, '$1-$2') : d; }
function plate(p) { return p ? '<span class="plate"><span>' + esc(String(p).toUpperCase()) + '</span></span>' : '<span class="muted">—</span>'; }
function iniciais(n) { var p = String(n || '?').trim().split(/\s+/); return ((p[0] || '')[0] + ((p.length > 1 ? p[p.length - 1][0] : (p[0] || '')[1]) || '')).toUpperCase(); }
function marca(n) { var w = String(n || '').trim().split(/\s+/)[0] || ''; return w.length >= 2 && w.length <= 3 && w === w.toUpperCase() ? w : iniciais(n); }
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function matchQ(hay, q) { if (!q) return true; hay = norm(hay); return norm(q).split(/\s+/).every(function (t) { return hay.indexOf(t) >= 0; }); }
function waLink(fone, msg) { var d = dig(fone); if (!d) return ''; if (d.length <= 11) d = '55' + d; return 'https://wa.me/' + d + '?text=' + encodeURIComponent(msg || ''); }
var LS = {
  get: function (k, def) { try { var v = localStorage.getItem('patio_' + k); return v === null ? def : JSON.parse(v); } catch (e) { return def; } },
  set: function (k, v) { try { localStorage.setItem('patio_' + k, JSON.stringify(v)); } catch (e) { } }
};
var SS = {
  get: function (k) { try { return sessionStorage.getItem('patio_' + k); } catch (e) { return null; } },
  set: function (k, v) { try { sessionStorage.setItem('patio_' + k, v); } catch (e) { } },
  del: function (k) { try { sessionStorage.removeItem('patio_' + k); } catch (e) { } }
};

/* ---------------- Estado ---------------- */
var S = { token: null, demo: false, d: null, q: {}, f: {}, editing: false, path: '' };
function cfg(k, def) { var v = S.d && S.d.config ? S.d.config[k] : undefined; return v === undefined || v === null || v === '' ? def : v; }
function pode(rec, acao) { return !!(S.d && S.d.permissoes[rec] && S.d.permissoes[rec][acao]); }
function by(list, key, id) { if (!id || !S.d) return null; var a = S.d[list]; for (var i = 0; i < a.length; i++) if (a[i][key] === id) return a[i]; return null; }
function nomeOficina() { return cfg('EMPRESA_NOME_FANTASIA', 'Oficina'); }
function cliente(id) { return by('clientes', 'id_cliente', id); }
function veiculo(id) { return by('veiculos', 'id_veiculo', id); }
/* Cor do estoque, igual em todas as telas: 'bad' acabou, 'warn' está acabando, '' normal.
   "Acabando" é chegar no estoque mínimo da peça; sem mínimo cadastrado, vale 2. */
function nivelEstoque(p) { var e = num(p.estoque_atual), m = num(p.estoque_minimo); return e <= 0 ? 'bad' : e <= (m > 0 ? m : 2) ? 'warn' : ''; }
function seloEstoque(p) {
  var n = nivelEstoque(p), q = nint(p.estoque_atual) + ' ' + esc(p.unidade_medida || 'UN');
  return n === 'bad' ? '<span class="est bad">' + ic('ban', 'sm') + 'Acabou</span>' : n === 'warn' ? '<span class="est warn">' + ic('alert', 'sm') + 'Acabando: ' + q + '</span>' : '<span class="est">' + q + ' em estoque</span>';
}
function upsert(list, key, rec) {
  if (!rec) return; var a = S.d[list];
  for (var i = 0; i < a.length; i++) if (a[i][key] === rec[key]) { a[i] = rec; return; }
  a.push(rec);
}

/* ---------------- API ---------------- */
/* Se a internet cair bem na hora de gravar, a repetição leva o mesmo número de pedido e o servidor não grava duas vezes. */
var pedidoCaiu = null;
function api(acao, dados) {
  if (S.demo) return Demo.api(acao, dados || {});
  var corpo = JSON.stringify(dados || {}), chave = acao + corpo;
  var pedido = pedidoCaiu && pedidoCaiu.chave === chave ? pedidoCaiu.id : novoPedido();
  var usado = S.token;
  var leitura = Core.isReadOnly(acao), mesmo = function () { return pedidoCaiu && pedidoCaiu.chave === chave; }; // ler dados (a sincronização faz isso sozinha) não esquece a gravação que caiu
  return servidor(acao, S.token, dados, pedido).then(function (r) { if (mesmo()) pedidoCaiu = null; if (!leitura) gravou++; return r; }, function (e) {
    if (e.codigo === 'REDE') { if (!leitura) pedidoCaiu = { chave: chave, id: pedido }; }
    else if (mesmo()) pedidoCaiu = null;
    if (e.codigo === 'SESSAO' && usado === S.token) sair(true, e.message);
    if (e.codigo === 'TROCAR_SENHA') telaTrocarSenha();
    if (e.codigo === 'PIN') telaPin();
    if (e.codigo === 'REPETIDO' && acao.indexOf('venda.') === 0) { PDV.itens = []; PDV.desconto = 0; PDV.id_cliente = ''; } // a venda já entrou: o carrinho não pode ficar para vender de novo
    if (e.codigo === 'REPETIDO') setTimeout(function () { modais.slice().forEach(function (c) { c(); }); S.editing = false; recarregar().catch(erro); }, 50);
    if (e.codigo === 'REPETIDO') toast('Já tinha sido gravado. Não foi lançado de novo.');
    if (['SESSAO', 'TROCAR_SENHA', 'PIN', 'REPETIDO'].indexOf(e.codigo) >= 0) e.silent = true;
    throw e;
  });
}
var recarregando = null, gravou = 0;
function recarregar(silencioso, sinc) {
  if (recarregando) return recarregando;
  var g = gravou;
  recarregando = api('bootstrap', sinc ? { sinc: true } : {}).then(function (d) {
    recarregando = null;
    if (g !== gravou) return recarregar(silencioso, sinc); // gravou algo enquanto lia: esta cópia já nasceu velha
    S.d = d; aplicarTema();
    if (String(cfg('MARCA_VERSAO', '')) !== String(S.marca && S.marca.versao || '') && !S.demo) carregarMarca();
    if (!sinc && (!silencioso || !S.editing)) render();
    return d;
  }, function (e) { recarregando = null; throw e; });
  return recarregando;
}

/* ---------------- Feedback ---------------- */
function toast(msg, tipo) {
  var box = $('.toasts') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'toasts' }));
  var t = document.createElement('div');
  t.className = 'toast ' + (tipo || 'ok');
  t.setAttribute('role', tipo === 'bad' ? 'alert' : 'status');
  t.innerHTML = ic(tipo === 'bad' ? 'alert' : 'check') + '<div>' + esc(msg) + '</div>';
  box.appendChild(t);
  setTimeout(function () { t.style.transition = 'opacity .3s, transform .3s'; t.style.opacity = 0; t.style.transform = 'translateY(6px)'; setTimeout(function () { t.remove(); }, 320); }, tipo === 'bad' ? 5200 : 2800);
}
function erro(e) { if (e && e.silent) return; toast(e && e.message ? e.message : String(e), 'bad'); }
function busy(btn, fn) {
  if (btn && btn.dataset.busy) return Promise.resolve();
  var html = btn ? btn.innerHTML : '';
  if (btn) { btn.dataset.busy = '1'; btn.disabled = true; btn.innerHTML = '<span class="spin"></span>' + (btn.dataset.busyText || 'Aguarde…'); }
  return Promise.resolve().then(fn).catch(erro).then(function (r) {
    if (btn && document.body.contains(btn)) { btn.disabled = false; btn.innerHTML = html; delete btn.dataset.busy; }
    return r;
  });
}

/* ---------------- Modal / drawer ---------------- */
var modais = [];
function modal(o) {
  // o: {title, sub, body, foot, cls, onMount(el, close), onClose}
  var ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = '<div class="modal ' + (o.cls || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(o.title || '') + '">' +
    (o.title !== undefined ? '<div class="m-h"><div style="flex:1;min-width:0"><h3>' + esc(o.title) + '</h3>' + (o.sub ? '<p>' + o.sub + '</p>' : '') + '</div><button class="iconbtn" data-close aria-label="Fechar">' + ic('x') + '</button></div>' : '') +
    '<div class="m-b">' + (o.body || '') + '</div>' + (o.foot ? '<div class="m-f">' + o.foot + '</div>' : '') + '</div>';
  document.body.appendChild(ov);
  document.body.style.overflow = 'hidden';
  var el = ov.firstChild;
  var fechado = false;
  function close(v) {
    if (fechado) return; fechado = true;
    ov.remove(); modais.splice(modais.indexOf(close), 1);
    if (!modais.length) document.body.style.overflow = '';
    if (o.onClose) o.onClose(v);
  }
  modais.push(close);
  ov.addEventListener('mousedown', function (e) { if (e.target === ov && !o.sticky && !close.mexeu) close(); });
  if (o.cls !== 'cmd') ov.addEventListener('input', function () { close.mexeu = true; }); // já digitou: toque fora ou Esc não joga fora
  $$('[data-close]', el).forEach(function (b) { b.addEventListener('click', function () { close(); }); });
  initCampos(el);
  if (o.onMount) o.onMount(el, close);
  setTimeout(function () { var f = $('[autofocus]', el) || $('input:not([type=hidden]):not([readonly]), select, textarea', el); if (f && window.innerWidth > 720) f.focus(); }, 60);
  return { el: el, close: close };
}
function confirmar(titulo, texto, opts) {
  opts = opts || {};
  return new Promise(function (res) {
    var m = modal({
      title: titulo, body: (texto ? '<p style="margin:0;color:var(--text-2)">' + texto + '</p>' : '') + (opts.lista ? '<div class="banner ' + (opts.perigo ? 'bad' : 'warn') + '" style="margin:' + (texto ? '14px' : '0') + ' 0 0">' + ic('alert') + '<div class="tx"><b>O que acontece</b><ul class="conseq"><li>' + opts.lista.filter(Boolean).join('</li><li>') + '</li></ul></div></div>' : '') + (opts.campo ? '<div class="field" style="margin-top:14px"><label>' + esc(opts.campo) + '</label><textarea class="inp" id="cf-txt" rows="3" autofocus>' + esc(opts.valor || '') + '</textarea></div>' : ''),
      foot: '<button class="btn ghost" data-close>Voltar</button><button class="btn ' + (opts.perigo ? 'danger solid' : 'primary') + '" id="cf-ok">' + esc(opts.ok || 'Confirmar') + '</button>',
      onClose: function (v) { res(v === undefined ? false : v); },
      onMount: function (el, close) {
        $('#cf-ok', el).onclick = function () {
          if (opts.campo) {
            var t = $('#cf-txt', el).value.trim();
            if ((opts.min || 1) > t.length) { $('#cf-txt', el).classList.add('invalid'); toast(opts.minMsg || 'Preencha o campo.', 'bad'); return; }
            close(t);
          } else close(true);
        };
      }
    });
  });
}
/* Antes de tudo que apaga, cancela ou mexe em dinheiro, estoque e acesso: pergunta e diz o que acontece. */
function certeza(titulo, lista, ok, opts) { return confirmar(titulo, '', Object.assign({ lista: lista, ok: ok, perigo: true }, opts || {})); }
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && modais.length) { if (!modais[modais.length - 1].mexeu) modais[modais.length - 1](); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && S.d) { e.preventDefault(); buscaGlobal(); }
});

/* ---------------- Formulários ---------------- */
/* campo: {k, l, t, c, req, opts, hint, ph, ro, max} */
function campoHTML(f, v) {
  if (f.t === 'sec') return '<div class="form-sec">' + esc(f.l) + '</div>';
  var id = 'f_' + f.k, val = v === undefined || v === null ? '' : v, attrs = ' id="' + id + '" name="' + f.k + '"' + (f.ro ? ' readonly' : '') + (f.req ? ' data-req="1"' : '') + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + (f.max ? ' maxlength="' + f.max + '"' : '');
  var lbl = '<label for="' + id + '">' + esc(f.l) + (f.req ? ' <span class="req">*</span>' : '') + '</label>';
  var input;
  switch (f.t) {
    case 'select':
      input = '<select class="inp"' + attrs + '>' + f.opts.map(function (o) { o = Array.isArray(o) ? o : [o, o]; return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; break;
    case 'seg':
      return '<div class="field ' + (f.c || 'c2') + '">' + '<label>' + esc(f.l) + '</label><div class="seg">' + f.opts.map(function (o) { return '<label><input type="radio" name="' + f.k + '" value="' + esc(o[0]) + '"' + (String(o[0]) === String(val || f.opts[0][0]) ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>'; }).join('') + '</div></div>';
    case 'textarea': input = '<textarea class="inp" rows="' + (f.rows || 3) + '"' + attrs + '>' + esc(val) + '</textarea>'; break;
    case 'money': input = '<input class="inp money" inputmode="decimal" data-mask="money"' + attrs + ' value="' + (val === '' ? '' : n2(val)) + '">'; break;
    case 'int': input = '<input class="inp r" inputmode="numeric" data-mask="int"' + attrs + ' value="' + esc(val) + '">'; break;
    case 'num': input = '<input class="inp r" inputmode="decimal" data-mask="dec"' + attrs + ' value="' + esc(val === '' ? '' : String(val).replace('.', ',')) + '">'; break;
    case 'doc': input = '<input class="inp" inputmode="numeric" data-mask="doc"' + attrs + ' value="' + esc(fDoc(val)) + '">'; break;
    case 'fone': input = '<input class="inp" inputmode="tel" data-mask="fone"' + attrs + ' value="' + esc(fFone(val)) + '">'; break;
    case 'cep': input = '<input class="inp" inputmode="numeric" data-mask="cep"' + attrs + ' value="' + esc(fCep(val)) + '">'; break;
    case 'placa': input = '<input class="inp" data-mask="placa" style="text-transform:uppercase;letter-spacing:.06em;font-weight:600"' + attrs + ' value="' + esc(val) + '">'; break;
    case 'date': input = '<input class="inp" type="date"' + attrs + ' value="' + esc(String(val).slice(0, 10)) + '">'; break;
    case 'niver': var nm = String(val).match(/^(\d{4}|-)-(\d{2})-(\d{2})/); input = '<input class="inp" inputmode="numeric" data-mask="niver"' + attrs + ' value="' + (nm ? nm[3] + '/' + nm[2] + (nm[1] === '-' ? '' : '/' + nm[1]) : '') + '">'; break;
    case 'color': input = '<div style="display:flex;gap:8px"><input type="color" value="' + esc(val || '#000000') + '" data-sync="' + id + '" style="width:44px;height:40px;border:1px solid var(--line-strong);border-radius:10px;padding:3px;background:var(--surface)"><input class="inp"' + attrs + ' value="' + esc(val) + '" maxlength="7"></div>'; break;
    case 'password': input = '<input class="inp" type="password" autocomplete="new-password"' + attrs + ' value="">'; break;
    case 'combo': input = comboHTML(f.src, f.k, val, f.ph); break;
    default: input = '<input class="inp" type="' + (f.t === 'email' ? 'email' : 'text') + '"' + attrs + ' value="' + esc(val) + '">';
  }
  return '<div class="field ' + (f.c || 'c2') + '">' + lbl + input + (f.hint ? '<span class="hint">' + f.hint + '</span>' : '') + '</div>';
}
function formHTML(campos, rec) { rec = rec || {}; return '<div class="form-grid">' + campos.map(function (f) { return campoHTML(f, rec[f.k]); }).join('') + '</div>'; }
function lerForm(root, campos) {
  var o = {}, ok = true;
  campos.forEach(function (f) {
    if (f.t === 'sec') return;
    var el;
    if (f.t === 'seg') { el = $('input[name="' + f.k + '"]:checked', root); o[f.k] = el ? el.value : ''; return; }
    el = $('[name="' + f.k + '"]', root); if (!el) return;
    var v = el.value.trim();
    if (f.t === 'money' || f.t === 'num') v = v === '' ? '' : num(v);
    else if (f.t === 'int') v = v === '' ? '' : parseInt(dig(v), 10) || 0;
    else if (['doc', 'fone', 'cep'].indexOf(f.t) >= 0) v = dig(v);
    else if (f.t === 'niver' && v) { var n = dig(v); if (n.length !== 4 && n.length !== 8) { el.classList.add('invalid'); el.focus(); throw new Error('Escreva o aniversário com dia e mês, como 15/08.'); } v = (n.length === 8 ? n.slice(4) : '-') + '-' + n.slice(2, 4) + '-' + n.slice(0, 2); }
    else if (f.t === 'placa') v = v.toUpperCase().replace(/[^A-Z0-9]/g, '');
    o[f.k] = v;
    var vis = el.type === 'hidden' ? el.closest('.combo').querySelector('.inp') : el;
    if (f.req && (v === '' || v === null)) { ok = false; vis.classList.add('invalid'); } else vis.classList.remove('invalid');
  });
  if (!ok) { var p = $('.invalid', root); if (p) p.focus(); throw new Error('Preencha os campos obrigatórios.'); }
  return o;
}

/* máscaras */
function aplicarMascara(el) {
  var m = el.dataset.mask, v = el.value;
  if (m === 'doc') { var d = dig(v).slice(0, 14); el.value = d.length <= 11 ? d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2') : d.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2'); }
  else if (m === 'fone') { var f = dig(v).slice(0, 11); el.value = f.length > 10 ? f.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3') : f.length > 6 ? f.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3') : f.length > 2 ? f.replace(/(\d{2})(\d+)/, '($1) $2') : f; }
  else if (m === 'cep') { var c = dig(v).slice(0, 8); el.value = c.length > 5 ? c.replace(/(\d{5})(\d+)/, '$1-$2') : c; }
  else if (m === 'placa') { el.value = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7); }
  else if (m === 'niver') { var a = dig(v).slice(0, 8); el.value = a.length > 4 ? a.replace(/(\d{2})(\d{2})(\d+)/, '$1/$2/$3') : a.length > 2 ? a.replace(/(\d{2})(\d+)/, '$1/$2') : a; }
  else if (m === 'int') { el.value = dig(v); }
  else if (m === 'money' || m === 'dec') { el.value = v.replace(/[^\d.,]/g, ''); }
}
document.addEventListener('input', function (e) {
  var el = e.target;
  if (el.dataset && el.dataset.mask) aplicarMascara(el);
  if (el.dataset && el.dataset.sync) { var t = document.getElementById(el.dataset.sync); if (t) { t.value = el.value; t.dispatchEvent(new Event('input', { bubbles: true })); } }
  if (el.classList && el.classList.contains('invalid') && el.value) el.classList.remove('invalid');
});
document.addEventListener('focusout', function (e) {
  var el = e.target;
  if (el.dataset && el.dataset.mask === 'money' && el.value !== '') el.value = n2(num(el.value));
});
function initCampos(root) {
  // CEP → ViaCEP (preenche endereço)
  $$('input[data-mask="cep"]', root).forEach(function (el) {
    el.addEventListener('change', function () {
      var c = dig(el.value); if (c.length !== 8 || !window.fetch) return;
      fetch('https://viacep.com.br/ws/' + c + '/json/').then(function (r) { return r.json(); }).then(function (j) {
        if (!j || j.erro) return;
        var set = function (n, v) { var f = $('[name="' + n + '"]', root); if (f && !f.value && v) f.value = v; };
        set('logradouro', j.logradouro); set('bairro', j.bairro); set('cidade', j.localidade); set('estado', j.uf);
        var n = $('[name="numero"]', root); if (n) n.focus();
      }).catch(function () { });
    });
  });
  initCombos(root);
  PatioVoz.colocar(root);
}

/* ---------------- Combobox ---------------- */
var COMBO_SRC = {
  clientes: function (q) {
    return S.d.clientes.filter(function (c) { return c.status !== 'INATIVO' && matchQ(c.nome_razao + ' ' + dig(c.cpf_cnpj) + ' ' + dig(c.telefone) + ' ' + S.d.veiculos.filter(function (v) { return v.id_cliente === c.id_cliente; }).map(function (v) { return v.placa; }).join(' '), q); })
      .slice(0, 30).map(function (c) {
        var vs = S.d.veiculos.filter(function (v) { return v.id_cliente === c.id_cliente && v.status !== 'INATIVO'; });
        return { id: c.id_cliente, label: c.nome_razao, sub: [fDoc(c.cpf_cnpj), fFone(c.telefone), vs.map(function (v) { return v.placa; }).join(', ')].filter(Boolean).join(' · ') };
      });
  },
  itens: function (q) {
    var srv = S.d.servicos.filter(function (s) { return s.status !== 'INATIVO' && matchQ(s.nome + ' ' + s.codigo, q); }).slice(0, 12)
      .map(function (s) { return { id: s.id_servico, tipo: 'SERVICO', label: s.nome, sub: (s.codigo || '') + (s.tempo_estimado_min ? ' · ~' + s.tempo_estimado_min + ' min' : ''), valor: s.valor_mao_obra, grupo: 'Serviços' }; });
    var prd = S.d.produtos.filter(function (p) { return p.status !== 'INATIVO' && matchQ(p.nome + ' ' + p.codigo_interno + ' ' + p.codigo_barras + ' ' + p.fabricante, q); }).slice(0, 12)
      .map(function (p) { return { id: p.id_produto, tipo: 'PRODUTO', label: p.nome, sub: p.codigo_interno || '', selo: seloEstoque(p), valor: p.preco_venda, grupo: 'Peças e produtos' }; });
    return srv.concat(prd);
  }
};
function comboHTML(src, name, val, ph) {
  var label = '';
  if (val && src === 'clientes') { var c = cliente(val); label = c ? c.nome_razao : ''; }
  return '<div class="combo" data-src="' + src + '"><div class="inp-ic">' + ic('search', 'sm') + '<input class="inp" autocomplete="off" placeholder="' + esc(ph || 'Buscar…') + '" value="' + esc(label) + '"></div>' +
    (name ? '<input type="hidden" name="' + name + '" value="' + esc(val || '') + '">' : '') + '<div class="combo-list" role="listbox"></div></div>';
}
function initCombos(root) {
  $$('.combo:not([data-ok])', root).forEach(function (cb) {
    cb.dataset.ok = '1';
    var inp = $('.inp', cb), hid = $('input[type=hidden]', cb), list = $('.combo-list', cb), itens = [], sel = 0;
    function draw() {
      itens = COMBO_SRC[cb.dataset.src](inp.value.trim());
      sel = 0;
      var g = null, h = '';
      itens.forEach(function (it, i) {
        if (it.grupo && it.grupo !== g) { g = it.grupo; h += '<div class="opt-h">' + esc(g) + '</div>'; }
        h += '<div class="opt' + (i === 0 ? ' on' : '') + '" data-i="' + i + '" role="option"><div class="ot"><b>' + esc(it.label) + '</b><small>' + esc(it.sub || '') + (it.selo ? ' ' + it.selo : '') + '</small></div>' +
          (it.valor !== undefined ? '<span class="ov">' + brl(it.valor) + '</span>' : '') + '</div>';
      });
      if (cb.dataset.src === 'clientes') h += '<div class="opt" data-novo="1"><div class="ot"><b style="color:var(--accent)">+ Cadastrar novo cliente</b><small>' + (inp.value ? '"' + esc(inp.value) + '"' : '') + '</small></div></div>';
      if (!itens.length && cb.dataset.src !== 'clientes') h = '<div class="opt-empty">Nada encontrado para "' + esc(inp.value) + '"</div>' + (cb.dataset.src === 'itens' ? '<div class="opt" data-avulso="1"><div class="ot"><b style="color:var(--accent)">+ Adicionar como item avulso</b></div></div>' : '');
      list.innerHTML = h;
      cb.classList.add('open');
    }
    function pick(i) {
      var it = itens[i]; if (!it) return;
      if (hid) { hid.value = it.id; inp.value = it.label; } else inp.value = '';
      cb.classList.remove('open');
      inp.classList.remove('invalid');
      cb.dispatchEvent(new CustomEvent('pick', { detail: it, bubbles: true }));
    }
    inp.addEventListener('focus', draw);
    inp.addEventListener('input', function () { if (hid) hid.value = ''; draw(); });
    inp.addEventListener('keydown', function (e) {
      var opts = $$('.opt[data-i]', list);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!opts.length) return;
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
        opts.forEach(function (o, i) { o.classList.toggle('on', i === sel); }); opts[sel].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') { e.preventDefault(); if (itens.length) pick(+opts[sel].dataset.i); else if (cb.dataset.src === 'itens' && inp.value.trim()) avulso(); }
      else if (e.key === 'Escape') { cb.classList.remove('open'); e.stopPropagation(); }
    });
    function avulso() { cb.dispatchEvent(new CustomEvent('pick', { detail: { avulso: true, label: inp.value.trim() }, bubbles: true })); inp.value = ''; cb.classList.remove('open'); }
    list.addEventListener('mousedown', function (e) {
      e.preventDefault();
      var o = e.target.closest('.opt'); if (!o) return;
      if (o.dataset.novo) { cb.classList.remove('open'); formCliente(null, function (c) { if (hid) { hid.value = c.id_cliente; inp.value = c.nome_razao; } cb.dispatchEvent(new CustomEvent('pick', { detail: { id: c.id_cliente, label: c.nome_razao }, bubbles: true })); }, inp.value); return; }
      if (o.dataset.avulso) { avulso(); return; }
      pick(+o.dataset.i);
    });
    inp.addEventListener('blur', function () { setTimeout(function () { cb.classList.remove('open'); if (hid && !hid.value) inp.value = ''; }, 120); });
  });
}

/* ---------------- Marca: logo e imagem de fundo ---------------- */
S.marca = LS.get('marca', null); // {versao, logo, fundo}
function logoMark(nome, estilo) {
  var lg = S.marca && S.marca.logo;
  return '<div class="brand-mark' + (lg ? ' has-logo' : '') + '"' + (estilo ? ' style="' + estilo + '"' : '') + '>' + (lg ? '<img src="' + lg + '" alt="' + esc(nome || 'Logo') + '">' : esc(marca(nome || 'Oficina'))) + '</div>';
}
/* Depois de entrar, a aba do navegador também leva a logo da oficina. */
function iconeAba() { var l = $('link[rel=icon]'); if (l) l.href = S.d && S.marca && S.marca.logo || 'icones/icone-192.png'; }
function aplicarMarca() {
  var nome = nomeOficina();
  iconeAba();
  $$('.brand-mark[data-auto]').forEach(function (el) { el.outerHTML = logoMark(nome, el.getAttribute('style') || '').replace('class="brand-mark', 'data-auto="1" class="brand-mark'); });
}
function carregarMarca() {
  return api('marca.obter', { versao: S.marca && S.marca.versao }).then(function (r) {
    if (!r.igual) { S.marca = { versao: r.versao, logo: r.logo || '', fundo: r.fundo || '' }; LS.set('marca', S.marca); }
    aplicarMarca();
  }).catch(function () { });
}
/* Reduz e comprime a imagem no navegador antes de enviar */
function prepararImagem(file, max, formato, qualidade) {
  return new Promise(function (res, rej) {
    if (!file || !/^image\//.test(file.type)) return rej(new Error('Escolha um arquivo de imagem (PNG, JPG ou WebP).'));
    if (file.size > 25 * 1024 * 1024) return rej(new Error('Imagem maior que 25 MB.'));
    var fr = new FileReader();
    fr.onerror = function () { rej(new Error('Não foi possível ler o arquivo.')); };
    fr.onload = function () {
      var img = new Image();
      img.onerror = function () { rej(new Error('Formato de imagem não suportado. Use PNG ou JPG.')); };
      img.onload = function () {
        var k = Math.min(1, max / Math.max(img.width, img.height)), w = Math.round(img.width * k), h = Math.round(img.height * k);
        var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        var g = cv.getContext('2d');
        if (formato === 'image/jpeg') { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); }
        g.drawImage(img, 0, 0, w, h);
        var q = qualidade || .8, out = cv.toDataURL(formato, q);
        while (out.length > 1300000 && q > .4) { q -= .1; out = cv.toDataURL(formato, q); }
        if (out.length > 1300000) return rej(new Error('Imagem muito grande. Tente uma menor.'));
        res(out);
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}

/* ---------------- Pix (QR Code) ---------------- */
function pixAtivo() { return !!cfg('PIX_CHAVE'); }
function pixTxid(ref) { return (String(ref || 'OS').replace(/[^A-Za-z0-9]/g, '').slice(0, 18) + Date.now().toString(36).toUpperCase().slice(-6)).slice(0, 25); }
function pixPayload(valor, txid) {
  return Core.pix.payload({ tipo: cfg('PIX_TIPO_CHAVE', 'ALEATORIA'), chave: cfg('PIX_CHAVE'), nome: cfg('PIX_NOME', cfg('EMPRESA_NOME_FANTASIA', '')), cidade: cfg('PIX_CIDADE', 'BRASIL'), valor: valor, txid: txid });
}
function qrSVG(texto, px) {
  try {
    var q = qrcode(0, 'M'); q.addData(texto); q.make();
    var n = q.getModuleCount(), cell = Math.max(2, Math.floor((px || 200) / (n + 8)));
    return q.createSvgTag(cell, cell * 4).replace('<svg ', '<svg role="img" aria-label="QR Code Pix" style="width:' + (px || 200) + 'px;height:' + (px || 200) + 'px;background:#fff;border-radius:10px" ');
  } catch (e) { return '<div class="muted small">Não foi possível gerar o QR Code.</div>'; }
}
function pixBoxHTML(valor, txid) {
  if (!pixAtivo()) return '<div class="banner warn" style="margin:0">' + ic('alert') + '<div class="tx"><b>Pix sem chave configurada</b>Cadastre a chave em Configurações › Pix e caixa para mostrar o QR Code.</div></div>';
  if (!(valor > 0)) return '';
  var pl = pixPayload(valor, txid);
  return '<div class="card pixbox"><div class="card-b" style="text-align:center">' +
    '<div style="display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;margin-bottom:10px">' + ic('pix', 'sm') + 'Pague com Pix · ' + brl(valor) + '</div>' + qrSVG(pl, 210) +
    '<div class="small muted" style="margin:8px 0 6px">Recebedor: ' + esc(cfg('PIX_NOME', cfg('EMPRESA_NOME_FANTASIA', ''))) + ' · ID ' + esc(txid) + '</div>' +
    '<div style="display:flex;gap:6px"><input class="inp" readonly value="' + esc(pl) + '" style="font-size:11px;font-family:ui-monospace,Consolas,monospace" aria-label="Pix copia e cola"><button class="btn sm" type="button" data-act="copiar" data-txt="' + esc(pl) + '">Copiar</button></div>' +
    '<div class="small" style="margin-top:8px;color:var(--warn)">' + ic('info', 'sm') + ' Confirme o crédito no app do banco antes de concluir.</div></div></div>';
}

/* ---------------- Status ---------------- */
var ST_OS = { ABERTA: ['info', 'Aberta'], EM_EXECUCAO: ['violet', 'Em execução'], AGUARDANDO_PECA: ['warn', 'Aguardando peça'], PRONTA: ['ok', 'Pronta p/ entrega'], ENTREGUE: ['', 'Entregue'], CANCELADA: ['bad', 'Cancelada'] };
var ST_ORC = { ORCAMENTO: ['info', 'Em aberto'], APROVADO: ['ok', 'Aprovado'], REPROVADO: ['bad', 'Reprovado'], CANCELADO: ['', 'Cancelado'], CONVERTIDO: ['violet', 'Virou OS'], VENCIDO: ['warn', 'Vencido'] };
var ST_PAG = { PAGO: ['ok', 'Pago'], PENDENTE: ['warn', 'A receber'], ESTORNADO: ['', 'Estornado'], VENCIDO: ['bad', 'Vencido'], CANCELADO: ['', 'Cancelado'], PARCIAL: ['warn', 'Parcial'] };
var ST_FIS = { AUTORIZADO: ['ok', 'Autorizado'], PROCESSANDO: ['info', 'Processando'], REJEITADO: ['bad', 'Rejeitado'], CANCELADO: ['', 'Cancelado'], DENEGADO: ['bad', 'Denegado'] };
function pill(map, k) { var s = map[k] || ['', k || '—']; return '<span class="pill ' + s[0] + '">' + esc(s[1]) + '</span>'; }
function stOrc(o) { return o.status === 'ORCAMENTO' && o.data_validade && String(o.data_validade).slice(0, 10) < hoje() ? 'VENCIDO' : o.status; }
function stPag(p) { return p.status === 'PENDENTE' && String(p.data_vencimento).slice(0, 10) < hoje() ? 'VENCIDO' : p.status; }

/* ---------------- Tema ---------------- */
function aplicarTema() {
  var r = document.documentElement;
  var a = cfg('TEMA_COR_SECUNDARIA', '#d97706'), p = cfg('TEMA_COR_PRIMARIA', '#18181b');
  if (/^#[0-9a-f]{6}$/i.test(a)) { r.style.setProperty('--accent', a); r.style.setProperty('--accent-ink', contraste(a)); }
  if (/^#[0-9a-f]{6}$/i.test(p)) r.style.setProperty('--ink', p);
  r.dataset.theme = LS.get('tema', 'light');
}
function contraste(hex) {
  var c = hex.replace('#', ''), rgb = [0, 2, 4].map(function (i) { var v = parseInt(c.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
  var L = .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
  return L > .45 ? '#1c1917' : '#ffffff';
}

/* =====================================================================
   Parte 2: login, layout, navegação e busca global
   ===================================================================== */
var NAV = [
  { g: '', itens: [['painel', 'Painel', 'home']] },
  { g: 'Atendimento', itens: [['os', 'Ordens de serviço', 'wrench', 'ORDENS_SERVICO'], ['orcamentos', 'Orçamentos', 'file', 'ORCAMENTOS'], ['venda', 'Venda balcão', 'zap', 'ORDENS_SERVICO', 'CRIAR'], ['mensagens', 'Mensagens', 'chat', 'CLIENTES', 'ATUALIZAR']] },
  { g: 'Dinheiro', itens: [['caixa', 'Caixa', 'cash', 'PAGAMENTOS'], ['financeiro', 'Financeiro', 'wallet', 'PAGAMENTOS'], ['fiscal', 'Fiscal', 'receipt', 'FISCAL']] },
  { g: 'Cadastros', itens: [['clientes', 'Clientes', 'users', 'CLIENTES'], ['veiculos', 'Veículos', 'car', 'VEICULOS'], ['catalogo', 'Serviços e peças', 'tag', 'PRODUTOS'], ['estoque', 'Estoque', 'stock', 'ESTOQUE'], ['fornecedores', 'Fornecedores', 'truck', 'FORNECEDORES']] },
  { g: 'Sistema', itens: [['config', 'Configurações', 'sliders', 'CONFIGURACOES'], ['auditoria', 'Auditoria', 'history', 'AUDITORIA'], ['conta', 'Minha conta', 'user']] }
];

function montarShell() {
  iconeAba();
  var u = S.d.usuario, nome = nomeOficina();
  document.getElementById('root').innerHTML =
    '<div class="app"><aside class="side" aria-label="Menu principal">' +
    '<div class="brand">' + logoMark(nome).replace('class="brand-mark', 'data-auto="1" class="brand-mark') + '<div style="min-width:0"><b>' + esc(nome) + '</b><span>Gestão de oficina</span></div></div>' +
    '<nav class="nav" id="nav"></nav><button class="nav-mais" id="nav-mais" data-act="nav-mais" hidden>Ver mais ' + ic('down', 'sm') + '</button>' +
    '<div class="side-foot"><div class="me"><div class="avatar">' + esc(iniciais(u.nome)) + '</div><div><b>' + esc(u.nome) + '</b><span>' + esc(S.d.perfis[u.perfil_id] || u.perfil_id) + '</span></div>' +
    '<button data-act="go" data-to="conta" title="Minha conta" aria-label="Minha conta">' + ic('user', 'sm') + '</button><button data-act="sair" title="Sair" aria-label="Sair">' + ic('logout', 'sm') + '</button></div></div></aside>' +
    '<div class="scrim" data-act="fechar-nav"></div>' +
    '<div class="main">' + (S.demo ? '<div class="faixa"><b>Demonstração.</b> Dados de exemplo: nada aqui é gravado. <button data-act="sair-demo">Sair da demonstração</button></div>' : '') + '<header class="top" id="top"><button class="iconbtn menu-btn" data-act="abrir-nav" aria-label="Abrir menu">' + ic('menu') + '</button>' +
    '<h1 id="ttl"></h1><div class="sp"></div>' +
    '<button class="searchbtn" data-act="busca" aria-label="Buscar">' + ic('search', 'sm') + '<span class="lbl">Buscar cliente, placa, OS…</span><kbd>Ctrl K</kbd></button>' +
    '<button class="iconbtn sinc" data-act="falar" title="Falar em vez de digitar" aria-label="Falar com o app">' + ic('mic') + '<span class="lbl">Falar</span></button>' +
    '<button class="iconbtn sinc" id="sinc" data-act="sincronizar" data-busy-text=" " title="Sincronizar agora" aria-label="Sincronizar agora">' + ic('refresh') + '<span class="lbl">Sincronizar</span></button>' +
    '<button class="iconbtn so-pc" data-act="tema" title="Tema claro/escuro" aria-label="Alternar tema">' + ic(LS.get('tema', 'light') === 'dark' ? 'sun' : 'moon') + '</button>' +
    '</header><main class="content" id="view"></main></div></div>' +
    '<nav class="bnav" id="bnav" aria-label="Navegação rápida"></nav>';
  window.addEventListener('scroll', function () { var t = $('#top'); if (t) t.classList.toggle('scrolled', window.scrollY > 4); }, { passive: true });
  $('#nav').addEventListener('scroll', olharNav, { passive: true });
}

/* O menu não coube na tela? Mostra o botão Ver mais, para ninguém achar que acabou ali. */
function olharNav() { var n = $('#nav'), b = $('#nav-mais'); if (n && b) b.hidden = n.scrollHeight - n.scrollTop - n.clientHeight < 24; }
window.addEventListener('resize', olharNav);
/* Vendas que o vendedor mandou e ainda não foram recebidas. */
function vendasNoCaixa() { return S.d.ordens.filter(function (o) { return o.tipo === 'VENDA' && o.status === 'ABERTA'; }); }
function desenharNav(rota) {
  var r = S.d.resumo || {};
  var badges = { os: (r.os_por_status ? r.os_por_status.ABERTA + r.os_por_status.EM_EXECUCAO + r.os_por_status.AGUARDANDO_PECA + r.os_por_status.PRONTA : 0), orcamentos: r.orcamentos_abertos, estoque: r.estoque_baixo, mensagens: PatioMsg.pendentes() };
  $('#nav').innerHTML = NAV.map(function (g) {
    var it = g.itens.filter(function (i) { return !i[3] || pode(i[3], i[4] || 'LER'); });
    if (!it.length) return '';
    return '<div class="nav-group">' + (g.g ? '<small>' + g.g + '</small>' : '') + it.map(function (i) {
      var b = badges[i[0]];
      if (i[0] === 'caixa') return '<a href="#/caixa" class="' + (rota === 'caixa' ? 'on' : '') + '">' + ic(i[2]) + '<span>' + i[1] + '</span>' + (vendasNoCaixa().length ? '<span class="count warn" title="Vendas para receber">' + vendasNoCaixa().length + '</span>' : '') + '<span class="count' + (S.d.caixa_aberto ? '' : ' warn') + '" style="' + (S.d.caixa_aberto ? 'background:#15803d' : '') + '">' + (S.d.caixa_aberto ? 'aberto' : 'fechado') + '</span></a>';
      return '<a href="#/' + i[0] + '" class="' + (rota === i[0] ? 'on' : '') + '">' + ic(i[2]) + '<span>' + i[1] + '</span>' + (b ? '<span class="count' + (i[0] === 'estoque' ? ' warn' : '') + '">' + b + '</span>' : '') + '</a>';
    }).join('') + (g.g === 'Sistema' ? '<a class="so-cel" role="button" tabindex="0" data-act="tema-menu">' + ic(LS.get('tema', 'light') === 'dark' ? 'sun' : 'moon') + '<span>' + (LS.get('tema', 'light') === 'dark' ? 'Tela clara' : 'Tela escura') + '</span></a>' : '') + '</div>';
  }).join('');
  olharNav();
  var bn = [['painel', 'Painel', 'home'], ['os', 'OS', 'wrench'], null, ['clientes', 'Clientes', 'users'], ['menu', 'Menu', 'menu']];
  $('#bnav').innerHTML = bn.map(function (b) {
    if (!b) return '<button data-act="novo-menu" aria-label="Novo"><span class="fab">' + ic('plus', 'lg') + '</span></button>';
    if (b[0] === 'menu') return '<button data-act="abrir-nav">' + ic(b[2]) + b[1] + '</button>';
    return '<a href="#/' + b[0] + '" class="' + (rota === b[0] ? 'on' : '') + '">' + ic(b[2]) + b[1] + '</a>';
  }).join('');
}

/* ---------------- Roteador ---------------- */
var VIEWS = {};
function go(p) { if (location.hash === '#/' + p) render(); else location.hash = '#/' + p; }
function naoSalvo() { return !!(S.d && S.editing && E && E.dirty); }
window.addEventListener('beforeunload', function (e) { if (naoSalvo() && !S.demo) { e.preventDefault(); e.returnValue = ''; } });
window.addEventListener('hashchange', function () {
  if (naoSalvo() && S.path && S.path !== location.hash) {
    var destino = location.hash;
    history.replaceState(null, '', S.path);
    certeza('Sair sem salvar?', ['O que você mudou neste ' + (E.kind === 'orc' ? 'orçamento' : 'atendimento') + ' será perdido.', 'Para guardar, toque em Voltar e depois em Salvar.'], 'Sair sem salvar').then(function (ok) { if (ok) { E.dirty = false; location.hash = destino; } });
    return;
  }
  modais.slice().forEach(function (c) { c(); }); if (S.d) render(); });
function render() {
  if (!S.d) return;
  if (!$('#view')) montarShell();
  document.body.classList.remove('nav-open');
  var partes = location.hash.replace(/^#\/?/, '').split('/');
  var rota = partes[0] || 'painel', v = VIEWS[rota];
  if (!v) { rota = 'painel'; v = VIEWS.painel; }
  if (v.perm && !pode(v.perm, 'LER')) { rota = 'painel'; v = VIEWS.painel; }
  S.editing = false;
  S.rota = rota === 'os-det' ? 'os' : rota === 'orcamento' ? 'orcamentos' : rota;
  desenharNav(S.rota); Sinc.marcar();
  var old = $('#view'), view = old.cloneNode(false); // elemento novo = sem ouvintes de telas anteriores
  old.parentNode.replaceChild(view, old);
  var out = v.render(partes.slice(1));
  $('#ttl').innerHTML = out.title || '';
  document.title = (out.title ? out.title.replace(/<[^>]+>/g, '') + ' · ' : '') + nomeOficina();
  view.innerHTML = out.html;
  view.style.animation = 'none'; void view.offsetWidth; view.style.animation = '';
  initCampos(view);
  if (out.mount) out.mount(view);
  if (S.path !== location.hash) window.scrollTo(0, 0);
  S.path = location.hash;
}

/* ---------------- Ações globais (delegação) ---------------- */
function sobre() {
  var wa = CREDITOS.whatsapp ? waLink(CREDITOS.whatsapp, 'Olá, Adilton! Uso o Pátio na ' + nomeOficina() + ' e preciso de ajuda.') : '';
  modal({
    title: 'Sobre o Pátio',
    body: '<div style="display:flex;gap:14px;align-items:center;margin-bottom:16px">' + logoMark(nomeOficina(), 'width:52px;height:52px;font-size:18px;border-radius:14px') + '<div><b style="font-size:16px">Pátio</b><div class="muted small">Versão ' + esc(CREDITOS.versao) + ' · licenciado para ' + esc(cfg('EMPRESA_NOME_FANTASIA', '')) + '</div></div></div>' +
      '<div class="pick"><div class="ava">' + esc(iniciais(CREDITOS.nome)) + '</div><div class="tx"><b>Desenvolvido por ' + esc(CREDITOS.nome) + '</b><small>Aplicativos, sites e infraestrutura de TI · Presidente Médici, RO</small></div></div>' +
      '<p class="muted small" style="margin:14px 0 0">Suporte, melhorias ou este app para outra oficina? Fale comigo:</p>' +
      '<div class="alist" style="margin-top:6px"><div class="a"><div class="ic" style="background:var(--neutral-bg)">' + ic('chat', 'sm') + '</div><div class="tx"><b>' + esc(CREDITOS.email) + '</b><small>E-mail</small></div><a class="btn sm" href="mailto:' + esc(CREDITOS.email) + '?subject=' + encodeURIComponent('Pátio') + '">Escrever</a></div>' +
      (wa ? '<div class="a"><div class="ic" style="background:var(--ok-bg);color:var(--ok)">' + ic('chat', 'sm') + '</div><div class="tx"><b>' + esc(fFone(CREDITOS.whatsapp)) + '</b><small>WhatsApp</small></div><a class="btn sm ok" href="' + wa + '" target="_blank" rel="noopener">Conversar</a></div>' : '') +
      (CREDITOS.github ? '<div class="a"><div class="ic" style="background:var(--neutral-bg)">' + ic('ext', 'sm') + '</div><div class="tx"><b>' + esc(CREDITOS.github.replace('https://', '')) + '</b><small>Portfólio</small></div><a class="btn sm" href="' + esc(CREDITOS.github) + '" target="_blank" rel="noopener">Abrir</a></div>' : '') + '</div>',
    foot: '<button class="btn primary" data-close>Fechar</button>'
  });
}

var ACT_COPIAR = function (d, el) {
  var t = d.txt || '';
  var ok = function () { var h = el.innerHTML; el.innerHTML = ic('check', 'sm') + 'Copiado'; setTimeout(function () { el.innerHTML = h; }, 1500); };
  try { navigator.clipboard.writeText(t).then(ok, function () { fallback(); }); } catch (e) { fallback(); }
  function fallback() { var i = el.parentNode.querySelector('input'); if (i) { i.select(); try { document.execCommand('copy'); ok(); } catch (e2) { toast('Selecione o texto e copie com Ctrl+C.', 'bad'); } } }
};
var ACT = {
  'copiar': function (d, el) { ACT_COPIAR(d, el); },
  'sobre': function () { sobre(); },
  'sair-demo': function () { sair(); },
  'sair': function () { confirmar('Sair do sistema?', 'Você precisará entrar novamente.', { ok: 'Sair' }).then(function (ok) { if (ok) sair(); }); },
  'abrir-nav': function () { document.body.classList.add('nav-open'); },
  'nav-mais': function () { var n = $('#nav'); n.scrollBy({ top: n.clientHeight * .8, behavior: 'smooth' }); },
  'fechar-nav': function () { document.body.classList.remove('nav-open'); },
  'tema': function (d, el) { var t = LS.get('tema', 'light') === 'dark' ? 'light' : 'dark'; LS.set('tema', t); aplicarTema(); el.innerHTML = ic(t === 'dark' ? 'sun' : 'moon'); },
  'busca': function () { buscaGlobal(); },
  'go': function (d) { go(d.to); },
  'novo-menu': function () {
    var ops = [['os/nova', 'Nova ordem de serviço', 'wrench', 'ORDENS_SERVICO'], ['orcamento/novo', 'Novo orçamento', 'file', 'ORCAMENTOS'], ['venda', 'Venda balcão', 'zap', 'ORDENS_SERVICO'], ['#cliente', 'Novo cliente', 'users', 'CLIENTES'], ['#pagar', 'Conta a pagar', 'wallet', 'CONTAS_PAGAR'], ['#receber', 'Conta a receber', 'cash', 'PAGAMENTOS']]
      .filter(function (o) { return pode(o[3], 'CRIAR'); });
    var m = modal({
      title: 'Criar', body: '<div class="quick" style="grid-template-columns:1fr 1fr">' + ops.map(function (o) { return '<button data-to="' + o[0] + '"><span class="ic">' + ic(o[2]) + '</span>' + o[1] + '</button>'; }).join('') + '</div>',
      onMount: function (el, close) { $$('[data-to]', el).forEach(function (b) { b.onclick = function () { close(); if (b.dataset.to === '#cliente') formCliente(); else if (b.dataset.to === '#pagar') ACT['pagar-nova'](); else if (b.dataset.to === '#receber') ACT['rec-nova'](); else go(b.dataset.to); }; }); }
    });
  }
};
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-act]');
  if (!t || t.disabled) return;
  var a = e.target.closest('a[href]');
  if (a && a !== t && t.contains(a)) return; // links dentro de linhas clicáveis seguem normalmente
  var fn = ACT[t.dataset.act];
  if (fn) { e.preventDefault(); fn(t.dataset, t, e); }
});

/* ---------------- Busca global ---------------- */
function buscaGlobal(texto) {
  var m = modal({
    cls: 'cmd', body: '<div id="bg-res"></div>',
    onMount: function (el, close) {
      var h = document.createElement('div');
      h.className = 'm-h'; h.innerHTML = ic('search') + '<input id="bg-q" placeholder="Cliente, CPF, telefone, placa, nº da OS ou orçamento, peça…" autocomplete="off" autofocus><button class="iconbtn" aria-label="Fechar">' + ic('x') + '</button>';
      el.insertBefore(h, el.firstChild);
      $('button', h).onclick = function () { close(); };
      var q = $('#bg-q', el), res = $('#bg-res', el), links = [], sel = 0;
      function draw() {
        var t = q.value.trim(), out = [];
        links = [];
        var add = function (grupo, arr) { if (!arr.length) return; out.push('<div class="opt-h">' + grupo + '</div>'); arr.forEach(function (a) { links.push(a.go); out.push('<div class="opt" data-i="' + (links.length - 1) + '">' + ic(a.ic) + '<div class="ot"><b>' + esc(a.t) + '</b><small>' + esc(a.s || '') + '</small></div>' + (a.r || '') + '</div>'); }); };
        if (t.length >= 2) {
          var tq = t.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
          add('Ordens de serviço e vendas', S.d.ordens.filter(function (o) { var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo) || {}; return matchQ(o.numero_sequencial + ' ' + c.nome_razao + ' ' + (v.placa || ''), t); }).slice(-6).reverse()
            .map(function (o) { var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo) || {}; return { ic: 'wrench', t: o.numero_sequencial + ' · ' + (c.nome_razao || ''), s: [v.placa, v.modelo, brl(o.valor_total_final)].filter(Boolean).join(' · '), r: pill(ST_OS, o.status), go: 'os-det/' + o.id_ordem_servico }; }));
          add('Orçamentos', S.d.orcamentos.filter(function (o) { var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo) || {}; return matchQ(o.numero_sequencial + ' ' + c.nome_razao + ' ' + (v.placa || ''), t); }).slice(-5).reverse()
            .map(function (o) { var c = cliente(o.id_cliente) || {}; return { ic: 'file', t: o.numero_sequencial + ' · ' + (c.nome_razao || ''), s: brl(o.valor_total), r: pill(ST_ORC, stOrc(o)), go: 'orcamento/' + o.id_orcamento }; }));
          add('Veículos', S.d.veiculos.filter(function (v) { return v.status !== 'INATIVO' && (v.placa.indexOf(tq) >= 0 || matchQ(v.marca + ' ' + v.modelo, t)); }).slice(0, 5)
            .map(function (v) { var c = cliente(v.id_cliente) || {}; return { ic: 'car', t: v.placa + ' · ' + v.marca + ' ' + v.modelo, s: c.nome_razao, go: '#veiculo:' + v.id_veiculo }; }));
          add('Clientes', S.d.clientes.filter(function (c) { return c.status !== 'INATIVO' && matchQ(c.nome_razao + ' ' + dig(c.cpf_cnpj) + ' ' + dig(c.telefone) + ' ' + dig(c.whatsapp), t); }).slice(0, 6)
            .map(function (c) { return { ic: 'user', t: c.nome_razao, s: [fDoc(c.cpf_cnpj), fFone(c.telefone || c.whatsapp)].filter(Boolean).join(' · '), go: '#cliente:' + c.id_cliente }; }));
          add('Peças e produtos', S.d.produtos.filter(function (p) { return p.status !== 'INATIVO' && matchQ(p.nome + ' ' + p.codigo_interno + ' ' + p.codigo_barras, t); }).slice(0, 5)
            .map(function (p) { return { ic: 'box', t: p.nome, s: p.codigo_interno || '', r: seloEstoque(p) + '<span class="ov">' + brl(p.preco_venda) + '</span>', go: '#produto:' + p.id_produto }; }));
          if (!links.length) out.push('<div class="opt-empty">Nenhum resultado para "' + esc(t) + '"</div>');
        } else {
          out.push('<div class="opt-h">Atalhos</div>');
          [['os/nova', 'Nova ordem de serviço', 'wrench'], ['orcamento/novo', 'Novo orçamento', 'file'], ['venda', 'Venda balcão', 'zap'], ['#cliente', 'Novo cliente', 'users']].forEach(function (a) {
            links.push(a[0]); out.push('<div class="opt" data-i="' + (links.length - 1) + '">' + ic(a[2]) + '<div class="ot"><b>' + a[1] + '</b></div></div>');
          });
        }
        res.innerHTML = out.join(''); sel = 0;
        var f = $('.opt[data-i]', res); if (f) f.classList.add('on');
      }
      function abrir(i) {
        var g = links[i]; if (!g) return; close();
        if (g === '#cliente') return formCliente();
        if (g.indexOf('#cliente:') === 0) return formCliente(cliente(g.slice(9)));
        if (g.indexOf('#veiculo:') === 0) return formVeiculo(veiculo(g.slice(9)));
        if (g.indexOf('#produto:') === 0) return formProduto(by('produtos', 'id_produto', g.slice(9)));
        go(g);
      }
      q.addEventListener('input', draw);
      q.addEventListener('keydown', function (e) {
        var o = $$('.opt[data-i]', res);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!o.length) return; sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + o.length) % o.length; o.forEach(function (x, i) { x.classList.toggle('on', i === sel); }); o[sel].scrollIntoView({ block: 'nearest' }); }
        if (e.key === 'Enter' && o[sel]) abrir(+o[sel].dataset.i);
      });
      res.addEventListener('click', function (e) { var o = e.target.closest('.opt[data-i]'); if (o) abrir(+o.dataset.i); });
      if (PatioVoz.tem()) { PatioVoz.botao(q, h); h.insertBefore(h.lastChild, $('.iconbtn', h)); }
      if (texto) q.value = texto;
      draw();
      setTimeout(function () { if (!texto || window.innerWidth > 720) q.focus(); }, 30);
    }
  });
}

/* =====================================================================
   Parte 3: painel, listas, cadastros, estoque, financeiro, fiscal,
   configurações e auditoria
   ===================================================================== */

/* ---------------- Tabela + página de lista genérica ---------------- */
function tabelaHTML(cols, rows, rowAttr) {
  return '<div class="tbl-wrap"><table class="tbl cards"><thead><tr>' + cols.map(function (c) { return '<th class="' + (c.cls || '') + '">' + c.h + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function (r) {
      var a = rowAttr ? rowAttr(r) : '';
      return '<tr ' + a + '>' + cols.map(function (c) {
        return '<td class="' + [c.cls, c.first ? 'first' : '', c.pos ? 'pos' : '', c.hideM ? 'hide-m' : ''].join(' ') + '"' + (c.l ? ' data-l="' + c.l + ':"' : '') + '>' + c.f(r) + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
}
function vazio(icone, titulo, texto, botao) {
  return '<div class="empty"><div class="ic">' + ic(icone, 'lg') + '</div><b>' + titulo + '</b>' + (texto || '') + (botao ? '<div style="margin-top:14px">' + botao + '</div>' : '') + '</div>';
}
/* o: {key, rows(), cols, texto(r), filtros:[[k,label,fn]], rowAttr, vazio, acoes, intro} */
function paginaLista(o) {
  var f = S.f[o.key] || (o.filtros ? o.filtros[0][0] : ''), q = S.q[o.key] || '';
  var lim = 60;
  function filtrar() {
    var fil = o.filtros ? o.filtros.filter(function (x) { return x[0] === f; })[0] : null;
    return o.rows().filter(function (r) { return (!fil || fil[2](r)) && matchQ(o.texto(r), q); });
  }
  function corpo() {
    var rs = filtrar();
    if (!rs.length) return '<div class="card">' + (q || (o.rows().length) ? vazio('search', 'Nada encontrado', '<span>Ajuste a busca ou o filtro.</span>') : o.vazio) + '</div>';
    return '<div class="card">' + tabelaHTML(o.cols, rs.slice(0, lim), o.rowAttr) + (rs.length > lim ? '<div class="more"><button class="btn sm" id="lm">Mostrar mais (' + (rs.length - lim) + ')</button></div>' : '') + '</div>';
  }
  var counts = o.filtros ? o.filtros.map(function (x) { return o.rows().filter(x[2]).length; }) : [];
  return {
    html: (o.intro || '') + '<div class="toolbar"><div class="inp-ic" style="flex:1;max-width:420px;min-width:200px">' + ic('search', 'sm') + '<input class="inp" id="lq" placeholder="' + esc(o.ph || 'Buscar…') + '" value="' + esc(q) + '"></div>' +
      (o.filtros ? '<div class="tabs" id="lf">' + o.filtros.map(function (x, i) { return '<button data-f="' + x[0] + '" class="' + (x[0] === f ? 'on' : '') + '">' + x[1] + ' <span class="n">' + counts[i] + '</span></button>'; }).join('') + '</div>' : '') +
      '<div class="sp"></div>' + (o.acoes || '') + '</div><div id="lb">' + corpo() + '</div>',
    mount: function (v) {
      var lq = $('#lq', v), t;
      lq.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { q = S.q[o.key] = lq.value; lim = 60; $('#lb', v).innerHTML = corpo(); }, 120); });
      if (o.filtros) $('#lf', v).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; f = S.f[o.key] = b.dataset.f; $$('#lf button', v).forEach(function (x) { x.classList.toggle('on', x === b); }); $('#lb', v).innerHTML = corpo(); });
      v.addEventListener('click', function (e) { if (e.target.id === 'lm') { lim += 100; $('#lb', v).innerHTML = corpo(); } });
      if (o.mount) o.mount(v);
    }
  };
}
var FILTRO_ATIVO = [['ATIVO', 'Ativos', function (r) { return r.status !== 'INATIVO'; }], ['INATIVO', 'Inativos', function (r) { return r.status === 'INATIVO'; }]];
ACT['row'] = function (d) {
  var k = d.kind, id = d.id;
  if (k === 'cliente') formCliente(cliente(id));
  else if (k === 'veiculo') formVeiculo(veiculo(id));
  else if (k === 'produto') formProduto(by('produtos', 'id_produto', id));
  else if (k === 'servico') formServico(by('servicos', 'id_servico', id));
  else if (k === 'fornecedor') formFornecedor(by('fornecedores', 'id_fornecedor', id));
  else if (k === 'os') go('os-det/' + id);
  else if (k === 'orc') go('orcamento/' + id);
};
ACT['status-cad'] = function (d, el) {
  var ativo = d.st === 'ATIVO';
  var oQue = { CLIENTES: ['O cliente some das buscas, da venda e das listas de mensagens.', 'Os veículos e o histórico dele continuam guardados.'], VEICULOS: ['O veículo some das buscas e não entra em OS nova.', 'O lembrete de revisão dele para de aparecer.'], PRODUTOS: ['A peça some da venda, do orçamento e da OS.', 'O estoque dela fica parado, sem aviso de repor.'], SERVICOS: ['O serviço some da venda, do orçamento e da OS.'], FORNECEDORES: ['O fornecedor some das buscas.', 'As contas a pagar dele continuam.'] }[d.ent] || ['O cadastro some das buscas.'];
  (ativo ? confirmar('Reativar cadastro?', 'O registro voltará a aparecer nas buscas.', { ok: 'Reativar' }) : certeza('Tem certeza que quer inativar?', oQue.concat('Você pode reativar depois, no filtro Inativos.'), 'Inativar'))
    .then(function (ok) {
      if (!ok) return;
      busy(el, function () { return api('cadastro.status', { entidade: d.ent, id: d.id, status: d.st }).then(function (r) { upsert(d.list, Core.PK[d.ent], r.registro); toast(ativo ? 'Reativado.' : 'Inativado.'); render(); }); });
    });
};
function btnStatus(ent, list, id, st, recurso) {
  if (!pode(recurso, 'EXCLUIR')) return '';
  return st === 'INATIVO' ? '<button class="btn sm ghost" data-act="status-cad" data-ent="' + ent + '" data-list="' + list + '" data-id="' + id + '" data-st="ATIVO">Reativar</button>'
    : '<button class="iconbtn" title="Inativar" aria-label="Inativar" data-act="status-cad" data-ent="' + ent + '" data-list="' + list + '" data-id="' + id + '" data-st="INATIVO">' + ic('ban', 'sm') + '</button>';
}
/* salva cadastro genérico */
function salvarCad(entidade, lista, campos, el, close, extra, depois) {
  var reg;
  try { reg = lerForm(el, campos); } catch (e) { return erro(e); }
  Object.assign(reg, extra || {});
  busy($('#salvar', el), function () {
    return api('cadastro.salvar', { entidade: entidade, registro: reg, confirmado: !!salvarCad.confirmado }).then(function (r) {
      salvarCad.confirmado = false;
      upsert(lista, Core.PK[entidade], r.registro);
      toast('Salvo com sucesso.');
      close();
      if (depois) depois(r.registro);
      if (!S.editing) render();
      recarregar(true).catch(function () { });
    }, function (e) {
      salvarCad.confirmado = false;
      if (!e || String(e.codigo || '').indexOf('PARECIDO') !== 0) throw e;
      e.silent = true;
      parecido(e, entidade, function () { salvarCad.confirmado = true; salvarCad(entidade, lista, campos, el, close, extra, depois); }, close);
    });
  });
}
/* Aviso de possível cadastro repetido: a pessoa escolhe abrir o que já existe ou cadastrar assim mesmo. */
var KIND_CAD = { CLIENTES: 'cliente', VEICULOS: 'veiculo', PRODUTOS: 'produto', SERVICOS: 'servico', FORNECEDORES: 'fornecedor' };
function parecido(e, entidade, assimMesmo, fecharForm) {
  var id = String(e.codigo).split(':')[1] || '', kind = KIND_CAD[entidade];
  modal({
    title: 'Parece que já está cadastrado',
    body: '<div class="banner warn" style="margin:0">' + ic('alert') + '<div class="tx"><b>Cuidado com cadastro repetido</b>' + esc(e.message) + '</div></div>',
    foot: '<button class="btn ghost" data-close>Voltar e corrigir</button>' + (kind && id ? '<button class="btn" id="pa-abrir">Abrir o que já existe</button>' : '') + '<button class="btn primary" id="pa-ok">Cadastrar assim mesmo</button>',
    onMount: function (el, close) {
      var ab = $('#pa-abrir', el);
      if (ab) ab.onclick = function () { close(); if (fecharForm) fecharForm(); ACT['row']({ kind: kind, id: id }); };
      $('#pa-ok', el).onclick = function () { close(); assimMesmo(); };
    }
  });
}

/* ================================================================
 * PAINEL
 * ================================================================ */
VIEWS.painel = {
  render: function () {
    var r = S.d.resumo, u = S.d.usuario, h = new Date().getHours();
    var saud = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    var dataLonga = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }); dataLonga = dataLonga.charAt(0).toUpperCase() + dataLonga.slice(1);
    var verFin = pode('PAGAMENTOS', 'LER') && r.ve_faturamento;
    var colunas = [['ABERTA', 'Recebidos', 'var(--info)'], ['EM_EXECUCAO', 'Em execução', 'var(--violet)'], ['AGUARDANDO_PECA', 'Aguardando peça', 'var(--warn)'], ['PRONTA', 'Prontos', 'var(--ok)']];
    var ativos = S.d.ordens.filter(function (o) { return o.tipo !== 'VENDA'; });
    var board = colunas.map(function (c) {
      var l = ativos.filter(function (o) { return o.status === c[0]; }).sort(function (a, b) { return String(a.data_entrada).localeCompare(String(b.data_entrada)); });
      return '<div class="col"><div class="col-h"><span class="dot" style="background:' + c[2] + '"></span>' + c[1] + '<span class="n">' + l.length + '</span></div>' +
        (l.length ? l.map(osCard).join('') : '<div class="empty-col">Nenhum veículo</div>') + '</div>';
    }).join('');
    var max = Math.max.apply(null, r.meses.map(function (m) { return m.valor; }).concat([1]));
    var bars = r.meses.map(function (m, i) {
      var hpx = Math.max(4, Math.round(m.valor / max * 130));
      return '<div class="bar' + (i === r.meses.length - 1 ? ' cur' : '') + '"><span class="v">' + (m.valor >= 1000 ? 'R$ ' + (m.valor / 1000).toFixed(1).replace('.', ',') + 'k' : 'R$ ' + Math.round(m.valor)) + '</span><div class="b" style="height:' + hpx + 'px"></div><span class="m">' + mesNome(m.mes) + '</span></div>';
    }).join('');
    var alertas = [];
    S.d.produtos.filter(function (p) { return p.status !== 'INATIVO' && num(p.estoque_minimo) > 0 && num(p.estoque_atual) <= num(p.estoque_minimo); }).slice(0, 4).forEach(function (p) {
      alertas.push('<div class="a"><div class="ic" style="background:var(--warn-bg);color:var(--warn)">' + ic('box', 'sm') + '</div><div class="tx"><b>' + esc(p.nome) + '</b><small>Estoque ' + nint(p.estoque_atual) + ' · mínimo ' + nint(p.estoque_minimo) + '</small></div><button class="btn sm" data-act="go" data-to="estoque">Repor</button></div>');
    });
    if (pode('PAGAMENTOS', 'LER')) S.d.pagamentos.filter(function (p) { return stPag(p) === 'VENCIDO'; }).slice(0, 3).forEach(function (p) {
      var g = PatioReceber.origem(p);
      alertas.push('<div class="a"><div class="ic" style="background:var(--bad-bg);color:var(--bad)">' + ic('wallet', 'sm') + '</div><div class="tx"><b>' + esc(g.nome) + ' · ' + brl(p.valor_parcela) + '</b><small>Parcela vencida em ' + dBR(p.data_vencimento) + '</small></div><button class="btn sm" data-act="fin" data-a="PEN">Ver</button></div>');
    });
    if (r.pagar && (r.pagar.vencidas || r.pagar.hoje)) alertas.unshift('<div class="a"><div class="ic" style="background:var(--bad-bg);color:var(--bad)">' + ic('wallet', 'sm') + '</div><div class="tx"><b>Contas a pagar: ' + brl(r.pagar.valor_vencidas + r.pagar.valor_hoje) + '</b><small>' + [r.pagar.vencidas ? r.pagar.vencidas + ' vencida(s)' : '', r.pagar.hoje ? r.pagar.hoje + ' vence(m) hoje' : ''].filter(Boolean).join(' · ') + '</small></div><button class="btn sm" data-act="pagar-ver">Ver</button></div>');
    else if (r.pagar && r.pagar.semana) alertas.push('<div class="a"><div class="ic" style="background:var(--warn-bg);color:var(--warn)">' + ic('wallet', 'sm') + '</div><div class="tx"><b>Contas a pagar nos próximos 7 dias</b><small>' + r.pagar.semana + ' conta(s) · ' + brl(r.pagar.valor_semana) + '</small></div><button class="btn sm" data-act="pagar-ver">Ver</button></div>');
    S.d.orcamentos.filter(function (o) { return o.status === 'ORCAMENTO'; }).slice(-3).forEach(function (o) {
      var c = cliente(o.id_cliente) || {};
      alertas.push('<div class="a"><div class="ic" style="background:var(--info-bg);color:var(--info)">' + ic('file', 'sm') + '</div><div class="tx"><b>' + esc(o.numero_sequencial) + ' · ' + esc(c.nome_razao || '') + '</b><small>Aguardando aprovação · ' + brl(o.valor_total) + '</small></div><button class="btn sm" data-act="go" data-to="orcamento/' + o.id_orcamento + '">Abrir</button></div>');
    });
    var quick = [['os/nova', 'Nova OS', 'wrench', 'ORDENS_SERVICO'], ['orcamento/novo', 'Novo orçamento', 'file', 'ORCAMENTOS'], ['venda', 'Venda balcão', 'zap', 'ORDENS_SERVICO'], ['#cli', 'Novo cliente', 'users', 'CLIENTES']]
      .filter(function (q) { return pode(q[3], 'CRIAR'); });
    return {
      title: 'Painel',
      html: avisoLicenca() +
        '<div class="page-intro"><div><h2>' + saud + ', ' + esc(String(u.nome).split(' ')[0]) + '</h2><p>' + dataLonga + '</p></div></div>' + PatioMsg.painel() +
        '<div class="grid g-kpi">' +
        (verFin ? '<div class="card kpi hero link" data-act="fin" data-a="REC"><div class="lbl"><span class="ic">' + ic('trend', 'sm') + '</span>Faturamento do mês</div><div class="val">' + brl(r.faturamento_mes) + '</div><div class="sub">Hoje: ' + brl(r.faturamento_hoje) + ' · ticket médio ' + brl(r.ticket_medio) + '</div></div>'
          + '<div class="card kpi link" data-act="fin" data-a="PEN"><div class="lbl"><span class="ic">' + ic('wallet', 'sm') + '</span>A receber</div><div class="val">' + brl(r.a_receber) + '</div><div class="sub">' + (r.vencidas ? '<span style="color:var(--bad);font-weight:600">' + r.vencidas + ' parcela(s) vencida(s)</span>' : 'Nenhuma parcela vencida') + '</div></div>'
          : '<div class="card kpi hero"><div class="lbl"><span class="ic">' + ic('wrench', 'sm') + '</span>Na oficina agora</div><div class="val">' + ativos.filter(function (o) { return ['ABERTA', 'EM_EXECUCAO', 'AGUARDANDO_PECA', 'PRONTA'].indexOf(o.status) >= 0; }).length + '</div><div class="sub">veículos em atendimento</div></div><div class="card kpi"><div class="lbl"><span class="ic">' + ic('clock', 'sm') + '</span>Em execução</div><div class="val">' + r.os_por_status.EM_EXECUCAO + '</div><div class="sub">ordens em andamento</div></div>') +
        '<div class="card kpi link" data-act="go" data-to="orcamentos"><div class="lbl"><span class="ic">' + ic('file', 'sm') + '</span>Orçamentos em aberto</div><div class="val">' + r.orcamentos_abertos + '</div><div class="sub">aguardando resposta do cliente</div></div>' +
        '<div class="card kpi link" data-act="go" data-to="estoque"><div class="lbl"><span class="ic">' + ic('box', 'sm') + '</span>Estoque baixo</div><div class="val" style="' + (r.estoque_baixo ? 'color:var(--warn)' : '') + '">' + r.estoque_baixo + '</div><div class="sub">itens no mínimo ou abaixo</div></div>' +
        '</div>' +
        (quick.length ? '<div class="quick" style="margin-top:16px">' + quick.map(function (q) { return '<button data-act="' + (q[0] === '#cli' ? 'novo-cliente' : 'go') + '" data-to="' + q[0] + '"><span class="ic">' + ic(q[2]) + '</span>' + q[1] + '</button>'; }).join('') + '</div>' : '') +
        '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Veículos na oficina</h3><span class="muted small">' + ativos.filter(function (o) { return ['ABERTA', 'EM_EXECUCAO', 'AGUARDANDO_PECA', 'PRONTA'].indexOf(o.status) >= 0; }).length + ' veículos</span><div class="sp"></div><a class="btn sm ghost" href="#/os">Ver todas ' + ic('right', 'sm') + '</a></div><div class="card-b"><div class="board">' + board + '</div></div></div>' +
        '<div class="grid g-2" style="margin-top:16px">' +
        (verFin ? '<div class="card"><div class="card-h"><h3>Faturamento — últimos 6 meses</h3></div><div class="card-b"><div class="bars">' + bars + '</div></div></div>' : '') +
        '<div class="card"><div class="card-h"><h3>Atenção</h3></div><div class="card-b">' + (alertas.length ? '<div class="alist">' + alertas.join('') + '</div>' : vazio('check', 'Tudo em ordem', '<span>Sem pendências no momento.</span>')) + '</div></div>' +
        '</div>'
    };
  }
};
ACT['novo-cliente'] = function () { formCliente(); };
function osCard(o) {
  var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo) || {};
  var atraso = o.previsao_entrega && String(o.previsao_entrega).slice(0, 10) < hoje() && o.status !== 'PRONTA';
  return '<div class="os-card" data-act="row" data-kind="os" data-id="' + o.id_ordem_servico + '" tabindex="0"><div class="t">' + plate(v.placa) + '<span class="n">' + esc(o.numero_sequencial) + '</span></div>' +
    '<div class="c">' + esc(v.modelo ? v.marca + ' ' + v.modelo : c.nome_razao || '') + '</div>' +
    '<div class="m"><span>' + esc(c.nome_razao || '') + '</span><b class="num">' + brl(o.valor_total_final) + '</b></div>' +
    (o.previsao_entrega || o.id_mecanico_responsavel ? '<div class="m" style="margin-top:4px"><span>' + esc(o.id_mecanico_responsavel || '') + '</span><span style="' + (atraso ? 'color:var(--bad);font-weight:600' : '') + '">' + (o.previsao_entrega ? ic('clock', 'sm') + ' ' + dBR(o.previsao_entrega).slice(0, 5) : '') + '</span></div>' : '') + '</div>';
}

/* ================================================================
 * ORDENS DE SERVIÇO — lista / quadro
 * ================================================================ */
VIEWS.os = {
  perm: 'ORDENS_SERVICO',
  render: function () {
    var modo = LS.get('os_modo', window.innerWidth > 720 ? 'quadro' : 'lista');
    var acoes = '<div class="tabs" id="om"><button data-m="quadro" class="' + (modo === 'quadro' ? 'on' : '') + '">Quadro</button><button data-m="lista" class="' + (modo === 'lista' ? 'on' : '') + '">Lista</button></div>' +
      (pode('ORDENS_SERVICO', 'CRIAR') ? '<a class="btn primary" href="#/os/nova">' + ic('plus') + 'Nova OS</a>' : '');
    if (modo === 'quadro') {
      var cols = [['ABERTA', 'Recebidos'], ['EM_EXECUCAO', 'Em execução'], ['AGUARDANDO_PECA', 'Aguardando peça'], ['PRONTA', 'Prontos p/ entrega']];
      var lst = S.d.ordens.filter(function (o) { return o.tipo !== 'VENDA'; });
      var entregues = lst.filter(function (o) { return o.status === 'ENTREGUE'; }).sort(function (a, b) { return String(b.data_conclusao).localeCompare(String(a.data_conclusao)); }).slice(0, 8);
      return {
        title: 'Ordens de serviço',
        html: '<div class="toolbar"><div class="sp"></div>' + acoes + '</div><div class="board" style="grid-template-columns:repeat(4,minmax(240px,1fr))">' + cols.map(function (c) {
          var l = lst.filter(function (o) { return o.status === c[0]; });
          return '<div class="col"><div class="col-h"><span class="dot" style="background:var(--' + ST_OS[c[0]][0] + ')"></span>' + c[1] + '<span class="n">' + l.length + '</span></div>' + (l.length ? l.map(osCard).join('') : '<div class="empty-col">Vazio</div>') + '</div>';
        }).join('') + '</div>' +
          '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Entregues recentemente</h3><div class="sp"></div><button class="btn sm ghost" data-m2="lista">Ver histórico completo</button></div><div class="card-b" style="padding:0;margin-top:12px">' +
          (entregues.length ? tabelaHTML(colsOS(), entregues, function (o) { return 'class="click" data-act="row" data-kind="os" data-id="' + o.id_ordem_servico + '"'; }) : vazio('wrench', 'Nenhuma OS entregue ainda')) + '</div></div>',
        mount: montarModoOS
      };
    }
    var p = paginaLista({
      key: 'os', ph: 'Buscar por nº, cliente, placa ou modelo…', acoes: acoes,
      rows: function () { return S.d.ordens.slice().sort(function (a, b) { return String(b.criado_em).localeCompare(String(a.criado_em)); }); },
      texto: function (o) { var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo) || {}; return [o.numero_sequencial, c.nome_razao, v.placa, v.modelo, o.id_mecanico_responsavel].join(' '); },
      filtros: [['AND', 'Em andamento', function (o) { return ['ABERTA', 'EM_EXECUCAO', 'AGUARDANDO_PECA', 'PRONTA'].indexOf(o.status) >= 0; }], ['ENT', 'Entregues', function (o) { return o.status === 'ENTREGUE' && o.tipo !== 'VENDA'; }], ['VD', 'Vendas balcão', function (o) { return o.tipo === 'VENDA'; }], ['CAN', 'Canceladas', function (o) { return o.status === 'CANCELADA'; }], ['ALL', 'Todas', function () { return true; }]],
      cols: colsOS(), rowAttr: function (o) { return 'class="click" data-act="row" data-kind="os" data-id="' + o.id_ordem_servico + '"'; },
      vazio: vazio('wrench', 'Nenhuma ordem de serviço', '<span>Crie a primeira OS para começar.</span>', pode('ORDENS_SERVICO', 'CRIAR') ? '<a class="btn primary" href="#/os/nova">' + ic('plus') + 'Nova OS</a>' : ''),
      mount: montarModoOS
    });
    p.title = 'Ordens de serviço';
    return p;
  }
};
function montarModoOS(v) {
  var t = $('#om', v);
  if (t) t.onclick = function (e) { var b = e.target.closest('button'); if (b) { LS.set('os_modo', b.dataset.m); render(); } };
  var b2 = $('[data-m2]', v); if (b2) b2.onclick = function () { LS.set('os_modo', 'lista'); S.f.os = 'ENT'; render(); };
}
function colsOS() {
  return [
    { h: 'Nº', f: function (o) { return '<span class="strong">' + esc(o.numero_sequencial) + '</span><span class="sub">' + dBR(o.data_entrada) + '</span>'; }, first: true },
    { h: 'Cliente / veículo', f: function (o) { var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo); return '<span class="strong">' + esc(c.nome_razao || '—') + '</span><span class="sub">' + (v ? esc(v.placa + ' · ' + v.marca + ' ' + v.modelo) : (o.tipo === 'VENDA' ? 'Venda balcão' : '')) + '</span>'; } },
    { h: 'Responsável', f: function (o) { return esc(o.id_mecanico_responsavel || '—'); }, hideM: true },
    { h: 'Pagamento', f: function (o) { return o.status === 'ENTREGUE' ? pill(ST_PAG, o.status_pagamento) : '<span class="muted">—</span>'; }, hideM: true },
    { h: 'Status', f: function (o) { return pill(ST_OS, o.status); }, pos: true },
    { h: 'Total', cls: 'r', f: function (o) { return '<b class="num">' + brl(o.valor_total_final) + '</b>'; }, l: 'Total' }
  ];
}

/* ================================================================
 * ORÇAMENTOS — lista
 * ================================================================ */
VIEWS.orcamentos = {
  perm: 'ORCAMENTOS',
  render: function () {
    var p = paginaLista({
      key: 'orc', ph: 'Buscar por nº, cliente ou placa…',
      acoes: pode('ORCAMENTOS', 'CRIAR') ? '<a class="btn primary" href="#/orcamento/novo">' + ic('plus') + 'Novo orçamento</a>' : '',
      rows: function () { return S.d.orcamentos.slice().sort(function (a, b) { return String(b.criado_em).localeCompare(String(a.criado_em)); }); },
      texto: function (o) { var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo) || {}; return [o.numero_sequencial, c.nome_razao, v.placa, v.modelo].join(' '); },
      filtros: [['AB', 'Em aberto', function (o) { return o.status === 'ORCAMENTO'; }], ['AP', 'Aprovados', function (o) { return o.status === 'APROVADO'; }], ['CV', 'Viraram OS', function (o) { return o.status === 'CONVERTIDO'; }], ['RP', 'Reprovados / cancelados', function (o) { return o.status === 'REPROVADO' || o.status === 'CANCELADO'; }], ['ALL', 'Todos', function () { return true; }]],
      cols: [
        { h: 'Nº', f: function (o) { return '<span class="strong">' + esc(o.numero_sequencial) + '</span><span class="sub">Emitido ' + dBR(o.data_emissao) + '</span>'; }, first: true },
        { h: 'Cliente / veículo', f: function (o) { var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo); return '<span class="strong">' + esc(c.nome_razao || '—') + '</span><span class="sub">' + (v ? esc(v.placa + ' · ' + v.marca + ' ' + v.modelo) : '') + '</span>'; } },
        { h: 'Validade', f: function (o) { return dBR(o.data_validade); }, l: 'Validade', hideM: true },
        { h: 'Status', f: function (o) { return pill(ST_ORC, stOrc(o)); }, pos: true },
        { h: 'Total', cls: 'r', f: function (o) { return '<b class="num">' + brl(o.valor_total) + '</b>'; }, l: 'Total' }
      ],
      rowAttr: function (o) { return 'class="click" data-act="row" data-kind="orc" data-id="' + o.id_orcamento + '"'; },
      vazio: vazio('file', 'Nenhum orçamento', '<span>Monte um orçamento em segundos e envie pelo WhatsApp.</span>', pode('ORCAMENTOS', 'CRIAR') ? '<a class="btn primary" href="#/orcamento/novo">' + ic('plus') + 'Novo orçamento</a>' : '')
    });
    p.title = 'Orçamentos';
    return p;
  }
};

/* ================================================================
 * CLIENTES
 * ================================================================ */
var CAMPOS_CLIENTE = [
  { t: 'sec', l: 'Identificação' },
  { k: 'tipo_pessoa', l: 'Tipo', t: 'seg', opts: [['PF', 'Pessoa física'], ['PJ', 'Empresa']], c: 'c3' },
  { k: 'cpf_cnpj', l: 'CPF / CNPJ', t: 'doc', c: 'c3', hint: 'Opcional, mas necessário para nota fiscal.' },
  { k: 'nome_razao', l: 'Nome completo / Razão social', req: 1, c: 'c4', max: 160 },
  { k: 'inscricao_estadual', l: 'Inscrição estadual', c: 'c2' },
  { t: 'sec', l: 'Contato' },
  { k: 'whatsapp', l: 'WhatsApp', t: 'fone', c: 'c2' },
  { k: 'telefone', l: 'Telefone', t: 'fone', c: 'c2' },
  { k: 'email', l: 'E-mail', t: 'email', c: 'c2' },
  { t: 'sec', l: 'Aniversário e mensagens' },
  { k: 'data_nascimento', l: 'Aniversário', t: 'niver', c: 'c2', ph: 'dia/mês', hint: 'Ex.: 15/08. O ano é opcional.' },
  { k: 'aceita_mensagens', l: 'Aceita receber mensagens da oficina?', t: 'select', opts: [['', 'Ainda não perguntei'], ['SIM', 'Sim, aceita'], ['NAO', 'Não quer receber']], c: 'c4', hint: 'Parabéns, lembrete de revisão e promoções.' },
  { t: 'sec', l: 'Endereço' },
  { k: 'cep', l: 'CEP', t: 'cep', c: 'c2', hint: 'Preenche o endereço automaticamente.' },
  { k: 'logradouro', l: 'Rua / Avenida', c: 'c3' },
  { k: 'numero', l: 'Nº', c: 'c1' },
  { k: 'bairro', l: 'Bairro', c: 'c2' },
  { k: 'cidade', l: 'Cidade', c: 'c2' },
  { k: 'estado', l: 'UF', t: 'select', opts: [''].concat('AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' ')), c: 'c1' },
  { k: 'complemento', l: 'Compl.', c: 'c1' },
  { k: 'observacoes', l: 'Observações', t: 'textarea', c: 'c6', rows: 2 }
];
function formCliente(c, depois, nomeInicial) {
  var novo = !c;
  if (novo && !pode('CLIENTES', 'CRIAR')) return toast('Sem permissão para cadastrar clientes.', 'bad');
  var rec = c || { tipo_pessoa: 'PF', nome_razao: nomeInicial || '', cidade: cidadeUF().cidade, estado: cidadeUF().uf };
  var vs = c ? S.d.veiculos.filter(function (v) { return v.id_cliente === c.id_cliente && v.status !== 'INATIVO'; }) : [];
  var hist = c ? S.d.ordens.filter(function (o) { return o.id_cliente === c.id_cliente; }).sort(function (a, b) { return String(b.criado_em).localeCompare(String(a.criado_em)); }) : [];
  var gasto = hist.filter(function (o) { return o.status === 'ENTREGUE'; }).reduce(function (s, o) { return s + num(o.valor_total_final); }, 0);
  var ro = !novo && !pode('CLIENTES', 'ATUALIZAR');
  var wa = c ? waLink(c.whatsapp || c.telefone, 'Olá, ' + String(c.nome_razao).split(' ')[0] + '! Aqui é da ' + cfg('EMPRESA_NOME_FANTASIA', '') + '.') : '';
  modal({
    cls: 'drawer', title: novo ? 'Novo cliente' : c.nome_razao,
    sub: novo ? 'Cadastre o cliente; os veículos você adiciona em seguida.' : (hist.length + ' atendimento(s) · ' + brl(gasto) + ' em serviços'),
    body: (c ? '<div class="btn-row" style="margin-bottom:16px">' + (wa ? '<a class="btn sm" href="' + wa + '" target="_blank" rel="noopener">' + ic('chat', 'sm') + 'WhatsApp</a>' : '') +
      (pode('ORCAMENTOS', 'CRIAR') ? '<button class="btn sm" data-nv="orcamento/novo">' + ic('file', 'sm') + 'Orçamento</button>' : '') +
      (pode('ORDENS_SERVICO', 'CRIAR') ? '<button class="btn sm" data-nv="os/nova">' + ic('wrench', 'sm') + 'Nova OS</button>' : '') + '</div>' : '') +
      formHTML(CAMPOS_CLIENTE, rec) +
      (c ? '<div class="form-sec" style="margin-top:20px;display:flex;align-items:center">Veículos (' + vs.length + ')<span style="flex:1"></span>' + (pode('VEICULOS', 'CRIAR') ? '<button class="btn sm" id="addv">' + ic('plus', 'sm') + 'Veículo</button>' : '') + '</div>' +
        (vs.length ? '<div class="alist">' + vs.map(function (v) { return '<div class="a" style="cursor:pointer" data-v="' + v.id_veiculo + '">' + plate(v.placa) + '<div class="tx"><b>' + esc(v.marca + ' ' + v.modelo) + '</b><small>' + esc([v.ano_fab && v.ano_fab + '/' + v.ano_mod, v.cor, v.km_atual && nint(v.km_atual) + ' km'].filter(Boolean).join(' · ')) + '</small></div>' + ic('right', 'sm') + '</div>'; }).join('') + '</div>' : '<p class="muted small">Nenhum veículo cadastrado.</p>') +
        (hist.length ? '<div class="form-sec" style="margin-top:20px">Histórico</div><div class="alist">' + hist.slice(0, 8).map(function (o) { var v = veiculo(o.id_veiculo) || {}; return '<div class="a" style="cursor:pointer" data-os="' + o.id_ordem_servico + '"><div class="tx"><b>' + esc(o.numero_sequencial) + ' · ' + brl(o.valor_total_final) + '</b><small>' + dBR(o.data_entrada) + (v.placa ? ' · ' + esc(v.placa) : '') + '</small></div>' + pill(ST_OS, o.status) + '</div>'; }).join('') + '</div>' : '') : ''),
    foot: (c ? btnStatus('CLIENTES', 'clientes', c.id_cliente, c.status, 'CLIENTES') : '') + '<span class="sp"></span><button class="btn ghost" data-close>Fechar</button>' + (ro ? '' : '<button class="btn primary" id="salvar">' + ic('check') + (novo ? 'Cadastrar' : 'Salvar') + '</button>'),
    onMount: function (el, close) {
      if (ro) $$('.inp', el).forEach(function (i) { i.disabled = true; });
      var sv = $('#salvar', el);
      if (sv) sv.onclick = function () { salvarCad('CLIENTES', 'clientes', CAMPOS_CLIENTE, el, close, c ? { id_cliente: c.id_cliente } : {}, function (r) { if (depois) depois(r); else if (novo && pode('VEICULOS', 'CRIAR')) confirmar('Cliente cadastrado', 'Deseja cadastrar o veículo de ' + esc(r.nome_razao) + ' agora?', { ok: 'Cadastrar veículo' }).then(function (ok) { if (ok) formVeiculo(null, r.id_cliente); }); }); };
      var av = $('#addv', el); if (av) av.onclick = function () { close(); formVeiculo(null, c.id_cliente); };
      $$('[data-v]', el).forEach(function (d) { d.onclick = function () { close(); formVeiculo(veiculo(d.dataset.v)); }; });
      $$('[data-os]', el).forEach(function (d) { d.onclick = function () { close(); go('os-det/' + d.dataset.os); }; });
      $$('[data-nv]', el).forEach(function (b) { b.onclick = function () { close(); S.preCliente = c.id_cliente; go(b.dataset.nv); }; });
    }
  });
}
VIEWS.clientes = {
  perm: 'CLIENTES',
  render: function () {
    var p = paginaLista({
      key: 'cli', ph: 'Buscar por nome, CPF/CNPJ, telefone ou placa…', filtros: FILTRO_ATIVO,
      acoes: pode('CLIENTES', 'CRIAR') ? '<button class="btn primary" data-act="novo-cliente">' + ic('plus') + 'Novo cliente</button>' : '',
      rows: function () { return S.d.clientes.slice().sort(function (a, b) { return String(a.nome_razao).localeCompare(String(b.nome_razao), 'pt-BR'); }); },
      texto: function (c) { return c.nome_razao + ' ' + dig(c.cpf_cnpj) + ' ' + dig(c.telefone) + ' ' + dig(c.whatsapp) + ' ' + c.email + ' ' + S.d.veiculos.filter(function (v) { return v.id_cliente === c.id_cliente; }).map(function (v) { return v.placa; }).join(' '); },
      cols: [
        { h: 'Cliente', f: function (c) { return '<span class="strong">' + esc(c.nome_razao) + '</span><span class="sub">' + (fDoc(c.cpf_cnpj) || (c.tipo_pessoa === 'PJ' ? 'Empresa' : 'Pessoa física')) + '</span>'; }, first: true },
        { h: 'Contato', f: function (c) { var f = fFone(c.whatsapp || c.telefone); return (f ? esc(f) : '<span class="muted dash">—</span>') + (c.email ? '<span class="sub">' + esc(c.email) + '</span>' : ''); } },
        { h: 'Veículos', f: function (c) { var vs = S.d.veiculos.filter(function (v) { return v.id_cliente === c.id_cliente && v.status !== 'INATIVO'; }); return vs.length ? vs.slice(0, 3).map(function (v) { return plate(v.placa); }).join(' ') + (vs.length > 3 ? ' <span class="muted">+' + (vs.length - 3) + '</span>' : '') : '<span class="muted dash">—</span>'; } },
        { h: 'Cidade', f: function (c) { return esc([c.cidade, c.estado].filter(Boolean).join(' / ') || '—'); }, hideM: true },
        { h: '', cls: 'r', f: function (c) { var w = waLink(c.whatsapp || c.telefone, ''); return '<div class="row-act">' + (w ? '<a class="iconbtn" href="' + w + '" target="_blank" rel="noopener" title="WhatsApp" aria-label="WhatsApp">' + ic('chat', 'sm') + '</a>' : '') + '</div>'; }, pos: true }
      ],
      rowAttr: function (c) { return 'class="click' + (c.status === 'INATIVO' ? ' inativo' : '') + '" data-act="row" data-kind="cliente" data-id="' + c.id_cliente + '"'; },
      vazio: vazio('users', 'Nenhum cliente ainda', '', '<button class="btn primary" data-act="novo-cliente">' + ic('plus') + 'Cadastrar cliente</button>')
    });
    p.title = 'Clientes';
    return p;
  }
};

/* ================================================================
 * VEÍCULOS
 * ================================================================ */
var CAMPOS_VEICULO = [
  { k: 'id_cliente', l: 'Proprietário', t: 'combo', src: 'clientes', req: 1, c: 'c6', ph: 'Buscar cliente…' },
  { k: 'placa', l: 'Placa', t: 'placa', req: 1, c: 'c2', ph: 'ABC1D23' },
  { k: 'marca', l: 'Marca', c: 'c2', ph: 'Ex.: Toyota' },
  { k: 'modelo', l: 'Modelo / versão', req: 1, c: 'c2', ph: 'Ex.: Etios 1.5 Sedan' },
  { k: 'ano_fab', l: 'Ano fab.', t: 'int', c: 'c1', max: 4 },
  { k: 'ano_mod', l: 'Ano mod.', t: 'int', c: 'c1', max: 4 },
  { k: 'cor', l: 'Cor', c: 'c2' },
  { k: 'combustivel', l: 'Combustível', t: 'select', opts: [['FLEX', 'Flex'], ['GASOLINA', 'Gasolina'], ['ETANOL', 'Etanol'], ['DIESEL', 'Diesel'], ['GNV', 'GNV'], ['ELETRICO', 'Elétrico'], ['HIBRIDO', 'Híbrido']], c: 'c2' },
  { k: 'km_atual', l: 'KM atual', t: 'int', c: 'c2' },
  { k: 'chassi', l: 'Chassi', c: 'c2', max: 17 },
  { k: 'renavam', l: 'Renavam', t: 'int', c: 'c2', max: 11 },
  { k: 'proxima_revisao', l: 'Próxima revisão', t: 'date', c: 'c2', hint: 'O app avisa quando chegar a hora.' },
  { k: 'observacoes', l: 'Observações', t: 'textarea', c: 'c6', rows: 2 }
];
function formVeiculo(v, idCliente, depois) {
  var novo = !v;
  if (novo && !pode('VEICULOS', 'CRIAR')) return toast('Sem permissão.', 'bad');
  var rec = v || { id_cliente: idCliente || '', combustivel: 'FLEX' };
  var hist = v ? S.d.ordens.filter(function (o) { return o.id_veiculo === v.id_veiculo; }) : [];
  modal({
    cls: 'drawer', title: novo ? 'Novo veículo' : v.placa + ' · ' + v.marca + ' ' + v.modelo, sub: novo ? '' : hist.length + ' atendimento(s)',
    body: formHTML(CAMPOS_VEICULO, rec) + (hist.length ? '<div class="form-sec" style="margin-top:20px">Histórico de serviços</div><div class="alist">' + hist.slice().reverse().slice(0, 10).map(function (o) { return '<div class="a" style="cursor:pointer" data-os="' + o.id_ordem_servico + '"><div class="tx"><b>' + esc(o.numero_sequencial) + ' · ' + brl(o.valor_total_final) + '</b><small>' + dBR(o.data_entrada) + (o.km_entrada ? ' · ' + nint(o.km_entrada) + ' km' : '') + (o.descricao_problema ? ' · ' + esc(String(o.descricao_problema).slice(0, 60)) : '') + '</small></div>' + pill(ST_OS, o.status) + '</div>'; }).join('') + '</div>' : ''),
    foot: (v ? btnStatus('VEICULOS', 'veiculos', v.id_veiculo, v.status, 'VEICULOS') : '') + '<span class="sp"></span><button class="btn ghost" data-close>Fechar</button>' + (pode('VEICULOS', novo ? 'CRIAR' : 'ATUALIZAR') ? '<button class="btn primary" id="salvar">' + ic('check') + 'Salvar</button>' : ''),
    onMount: function (el, close) {
      var sv = $('#salvar', el);
      if (sv) sv.onclick = function () { salvarCad('VEICULOS', 'veiculos', CAMPOS_VEICULO, el, close, v ? { id_veiculo: v.id_veiculo } : {}, depois); };
      $$('[data-os]', el).forEach(function (d) { d.onclick = function () { close(); go('os-det/' + d.dataset.os); }; });
    }
  });
}
VIEWS.veiculos = {
  perm: 'VEICULOS',
  render: function () {
    var p = paginaLista({
      key: 'vei', ph: 'Buscar placa, modelo ou proprietário…', filtros: FILTRO_ATIVO,
      acoes: pode('VEICULOS', 'CRIAR') ? '<button class="btn primary" data-act="novo-veiculo">' + ic('plus') + 'Novo veículo</button>' : '',
      rows: function () { return S.d.veiculos.slice().sort(function (a, b) { return a.placa.localeCompare(b.placa); }); },
      texto: function (v) { var c = cliente(v.id_cliente) || {}; return [v.placa, v.marca, v.modelo, v.cor, c.nome_razao, v.chassi].join(' '); },
      cols: [
        { h: 'Placa', f: function (v) { return plate(v.placa); }, first: true },
        { h: 'Veículo', f: function (v) { return '<span class="strong">' + esc(v.marca + ' ' + v.modelo) + '</span><span class="sub">' + esc([v.ano_fab && v.ano_fab + '/' + v.ano_mod, v.cor, v.combustivel].filter(Boolean).join(' · ')) + '</span>'; } },
        { h: 'Proprietário', f: function (v) { var c = cliente(v.id_cliente) || {}; return esc(c.nome_razao || '—'); } },
        { h: 'KM', cls: 'r', f: function (v) { return v.km_atual ? nint(v.km_atual) : '—'; }, l: 'KM', hideM: true }
      ],
      rowAttr: function (v) { return 'class="click' + (v.status === 'INATIVO' ? ' inativo' : '') + '" data-act="row" data-kind="veiculo" data-id="' + v.id_veiculo + '"'; },
      vazio: vazio('car', 'Nenhum veículo cadastrado')
    });
    p.title = 'Veículos';
    return p;
  }
};
ACT['novo-veiculo'] = function () { formVeiculo(); };

/* ================================================================
 * CATÁLOGO: serviços e produtos
 * ================================================================ */
var ORIGENS = [['0', '0 · Nacional'], ['1', '1 · Estrangeira (importação direta)'], ['2', '2 · Estrangeira (mercado interno)'], ['3', '3 · Nacional, importação 40–70%'], ['5', '5 · Nacional, importação ≤ 40%'], ['8', '8 · Nacional, importação > 70%']];
var CSOSNS = [['102', '102 · Simples sem crédito'], ['101', '101 · Simples com crédito'], ['103', '103 · Isenção (faixa)'], ['300', '300 · Imune'], ['400', '400 · Não tributada'], ['500', '500 · ICMS cobrado por ST'], ['900', '900 · Outros']];
function camposProduto(novo) {
  var forn = [['', '—']].concat(S.d.fornecedores.filter(function (f) { return f.status !== 'INATIVO'; }).map(function (f) { return [f.id_fornecedor, f.nome_fantasia || f.razao_social]; }));
  var cats = [['PECAS', 'Peças'], ['ELETRICA', 'Peças elétricas'], ['LUBRIFICANTES', 'Lubrificantes'], ['ACESSORIOS', 'Acessórios'], ['PNEUS', 'Pneus'], ['OUTROS', 'Outros']].concat(S.d.categorias.filter(function (c) { return c.tipo === 'PRODUTO'; }).map(function (c) { return [c.id_categoria, c.nome]; }));
  return [
    { t: 'sec', l: 'Produto' },
    { k: 'nome', l: 'Descrição do produto', req: 1, c: 'c6', max: 120 },
    { k: 'codigo_interno', l: 'Código interno', c: 'c2' },
    { k: 'codigo_barras', l: 'Código de barras (EAN)', t: 'int', c: 'c2', max: 14 },
    { k: 'unidade_medida', l: 'Unidade', t: 'select', opts: [['UN', 'UN · unidade'], ['PC', 'PC · peça'], ['L', 'L · litro'], ['KG', 'KG · quilo'], ['M', 'M · metro'], ['JG', 'JG · jogo'], ['KIT', 'KIT']], c: 'c2' },
    { k: 'fabricante', l: 'Marca / fabricante', c: 'c2' },
    { k: 'id_categoria', l: 'Categoria', t: 'select', opts: cats, c: 'c2' },
    { k: 'id_fornecedor_padrao', l: 'Fornecedor', t: 'select', opts: forn, c: 'c2' },
    { t: 'sec', l: 'Preço e estoque' },
    { k: 'custo_aquisicao', l: 'Custo (R$)', t: 'money', c: 'c2' },
    { k: 'preco_venda', l: 'Preço de venda (R$)', t: 'money', req: 1, c: 'c2' },
    { k: 'margem_view', l: 'Margem', ro: 1, c: 'c2' },
    novo ? { k: 'estoque_inicial', l: 'Estoque inicial', t: 'num', c: 'c2' } : { k: 'estoque_view', l: 'Estoque atual', ro: 1, c: 'c2', hint: 'Altere pelo módulo Estoque.' },
    { k: 'estoque_minimo', l: 'Estoque mínimo', t: 'num', c: 'c2' },
    { k: 'localizacao', l: 'Localização', c: 'c2', ph: 'Ex.: Prateleira B3' },
    { t: 'sec', l: 'Dados fiscais (NFC-e / NF-e)' },
    { k: 'ncm', l: 'NCM', t: 'int', c: 'c2', max: 8, hint: 'Obrigatório para nota.' },
    { k: 'cest', l: 'CEST', t: 'int', c: 'c2', max: 7 },
    { k: 'cfop', l: 'CFOP', t: 'int', c: 'c2', max: 4, ph: cfg('FISCAL_CFOP_PADRAO', '5102') },
    { k: 'origem', l: 'Origem', t: 'select', opts: ORIGENS, c: 'c3' },
    { k: 'csosn', l: 'CSOSN / CST', t: 'select', opts: CSOSNS, c: 'c3' },
    { k: 'descricao', l: 'Observações', t: 'textarea', c: 'c6', rows: 2 }
  ];
}
function formProduto(p, modelo) {
  var novo = !p, campos = camposProduto(novo).filter(function (f) { return S.d.ve_custo || (f.k !== 'custo_aquisicao' && f.k !== 'margem_view'); });
  var rec = Object.assign({ unidade_medida: 'UN', id_categoria: 'PECAS', origem: '0', csosn: cfg('FISCAL_CSOSN_PADRAO', '102') }, modelo || {}, p || {});
  rec.estoque_view = p ? n2(p.estoque_atual).replace(',00', '') + ' ' + (p.unidade_medida || 'UN') : '';
  modal({
    cls: 'drawer', title: novo ? 'Novo produto' : p.nome, sub: p ? (p.codigo_interno || '') : 'Peças, óleos, filtros e acessórios',
    body: formHTML(campos, rec),
    foot: (p ? btnStatus('PRODUTOS', 'produtos', p.id_produto, p.status, 'PRODUTOS') + (pode('PRODUTOS', 'CRIAR') ? '<button class="btn sm ghost" data-act="duplicar-prod" data-id="' + p.id_produto + '">Duplicar</button>' : '') : '') + '<span class="sp"></span><button class="btn ghost" data-close>Fechar</button>' + (pode('PRODUTOS', novo ? 'CRIAR' : 'ATUALIZAR') ? '<button class="btn primary" id="salvar">' + ic('check') + 'Salvar</button>' : ''),
    onMount: function (el, close) {
      var c = $('[name=custo_aquisicao]', el), pv = $('[name=preco_venda]', el), mg = $('[name=margem_view]', el);
      function calc() { if (!c || !mg) return; var cv = num(c.value), vv = num(pv.value); mg.value = cv > 0 ? n2((vv - cv) / cv * 100) + '% · lucro ' + brl(vv - cv) : '—'; }
      if (c) c.addEventListener('input', calc); pv.addEventListener('input', calc); calc();
      var sv = $('#salvar', el);
      if (sv) sv.onclick = function () {
        var cs = campos.filter(function (f) { return f.k !== 'margem_view' && f.k !== 'estoque_view'; });
        salvarCad('PRODUTOS', 'produtos', cs, el, close, p ? { id_produto: p.id_produto } : {});
      };
    }
  });
}
var CAMPOS_SERVICO = [
  { k: 'nome', l: 'Nome do serviço', req: 1, c: 'c4', max: 120 },
  { k: 'codigo', l: 'Código', c: 'c2', ph: 'automático' },
  { k: 'valor_mao_obra', l: 'Valor da mão de obra (R$)', t: 'money', req: 1, c: 'c2' },
  { k: 'tempo_estimado_min', l: 'Tempo estimado (min)', t: 'int', c: 'c2' },
  { k: 'id_categoria', l: 'Categoria', t: 'select', opts: [['GERAL', 'Geral'], ['MOTOR', 'Motor'], ['FREIOS', 'Freios'], ['SUSPENSAO', 'Suspensão'], ['ELETRICA', 'Elétrica'], ['INJECAO', 'Injeção eletrônica'], ['SOM', 'Som e acessórios'], ['AR', 'Ar-condicionado'], ['REVISAO', 'Revisão']], c: 'c2' },
  { k: 'descricao', l: 'Descrição / o que inclui', t: 'textarea', c: 'c6', rows: 3 },
  { t: 'sec', l: 'Dados fiscais (NFS-e)' },
  { k: 'codigo_servico_municipal', l: 'Item LC 116 / código municipal', c: 'c3', ph: '1401', hint: '14.01 = lubrificação, limpeza e revisão de veículos.' },
  { k: 'aliquota_iss', l: 'Alíquota ISS (%)', t: 'num', c: 'c3' }
];
function formServico(s) {
  var novo = !s;
  modal({
    cls: 'drawer', title: novo ? 'Novo serviço' : s.nome, sub: s ? s.codigo : 'Mão de obra cobrada na OS',
    body: formHTML(CAMPOS_SERVICO, s || { id_categoria: 'GERAL', codigo_servico_municipal: cfg('FISCAL_COD_SERVICO_PADRAO', '1401') }),
    foot: (s ? btnStatus('SERVICOS', 'servicos', s.id_servico, s.status, 'SERVICOS') : '') + '<span class="sp"></span><button class="btn ghost" data-close>Fechar</button>' + (pode('SERVICOS', novo ? 'CRIAR' : 'ATUALIZAR') ? '<button class="btn primary" id="salvar">' + ic('check') + 'Salvar</button>' : ''),
    onMount: function (el, close) { var sv = $('#salvar', el); if (sv) sv.onclick = function () { salvarCad('SERVICOS', 'servicos', CAMPOS_SERVICO, el, close, s ? { id_servico: s.id_servico } : {}); }; }
  });
}
VIEWS.catalogo = {
  perm: 'PRODUTOS',
  render: function () {
    var aba = S.f.cat_aba || 'PRD';
    var tabs = '<div class="tabs" id="ca"><button data-a="PRD" class="' + (aba === 'PRD' ? 'on' : '') + '">' + ic('box', 'sm') + 'Peças e produtos</button><button data-a="SRV" class="' + (aba === 'SRV' ? 'on' : '') + '">' + ic('wrench', 'sm') + 'Serviços</button></div>';
    var p;
    if (aba === 'SRV') {
      p = paginaLista({
        key: 'srv', ph: 'Buscar serviço…', filtros: FILTRO_ATIVO, intro: '<div class="toolbar">' + tabs + '</div>',
        acoes: (pode('PRODUTOS', 'CRIAR') ? '<button class="btn" data-act="importar-cat" data-tipo="SERVICO">' + ic('dn', 'sm') + 'Importar</button>' : '') + (pode('SERVICOS', 'CRIAR') ? '<button class="btn primary" data-act="novo-servico">' + ic('plus') + 'Novo serviço</button>' : ''),
        rows: function () { return S.d.servicos.slice().sort(function (a, b) { return String(a.nome).localeCompare(b.nome, 'pt-BR'); }); },
        texto: function (s) { return s.nome + ' ' + s.codigo + ' ' + s.descricao; },
        cols: [
          { h: 'Serviço', f: function (s) { return '<span class="strong">' + esc(s.nome) + '</span><span class="sub">' + esc(s.codigo || '') + '</span>'; }, first: true },
          { h: 'Tempo', f: function (s) { return s.tempo_estimado_min ? nint(s.tempo_estimado_min) + ' min' : '—'; }, l: 'Tempo' },
          { h: 'Valor', cls: 'r', f: function (s) { return '<b class="num">' + brl(s.valor_mao_obra) + '</b>'; }, pos: true }
        ],
        rowAttr: function (s) { return 'class="click' + (s.status === 'INATIVO' ? ' inativo' : '') + '" data-act="row" data-kind="servico" data-id="' + s.id_servico + '"'; },
        vazio: vazio('wrench', 'Nenhum serviço cadastrado', '<span>Comece com a lista pronta de serviços de mecânica ou de auto elétrica e ajuste os preços.</span>', pode('PRODUTOS', 'CRIAR') ? '<button class="btn primary" data-act="cat-padrao">' + ic('zap', 'sm') + 'Carregar catálogo pronto</button>' : '')
      });
    } else {
      p = paginaLista({
        key: 'prd', ph: 'Buscar por nome, código, EAN ou marca…', filtros: FILTRO_ATIVO, intro: '<div class="toolbar">' + tabs + '</div>',
        acoes: pode('PRODUTOS', 'CRIAR') ? '<button class="btn" data-act="importar-cat" data-tipo="PRODUTO">' + ic('dn', 'sm') + 'Importar</button><button class="btn primary" data-act="novo-produto">' + ic('plus') + 'Novo produto</button>' : '',
        rows: function () { return S.d.produtos.slice().sort(function (a, b) { return String(a.nome).localeCompare(b.nome, 'pt-BR'); }); },
        texto: function (p) { return [p.nome, p.codigo_interno, p.codigo_barras, p.fabricante, p.localizacao].join(' '); },
        cols: colsProduto(),
        rowAttr: function (p) { return 'class="click' + (p.status === 'INATIVO' ? ' inativo' : '') + '" data-act="row" data-kind="produto" data-id="' + p.id_produto + '"'; },
        vazio: vazio('box', 'Nenhum produto cadastrado', '<span>Comece com a lista pronta de peças de mecânica ou de auto elétrica e ajuste preços e estoque.</span>', pode('PRODUTOS', 'CRIAR') ? '<button class="btn primary" data-act="cat-padrao">' + ic('zap', 'sm') + 'Carregar catálogo pronto</button>' : '')
      });
    }
    var m = p.mount;
    p.mount = function (v) { m(v); $('#ca', v).onclick = function (e) { var b = e.target.closest('button'); if (b) { S.f.cat_aba = b.dataset.a; render(); } }; };
    p.title = 'Serviços e peças';
    return p;
  }
};
function colsProduto(estoque) {
  return [
    { h: 'Produto', f: function (p) { return '<span class="strong">' + esc(p.nome) + '</span><span class="sub">' + esc([p.codigo_interno, p.fabricante, p.localizacao].filter(Boolean).join(' · ')) + '</span>'; }, first: true },
    { h: 'Estoque', f: function (p) { var e = num(p.estoque_atual), mn = num(p.estoque_minimo); var cls = nivelEstoque(p) || 'ok'; return '<span class="pill ' + cls + ' plain">' + nint(e) + ' ' + esc(p.unidade_medida || 'UN') + '</span>' + (mn ? '<span class="sub">mín. ' + nint(mn) + '</span>' : ''); }, l: 'Estoque' },
    S.d.ve_custo && { h: 'Custo', cls: 'r', f: function (p) { return brl(p.custo_aquisicao); }, hideM: true },
    S.d.ve_custo && { h: 'Margem', cls: 'r', f: function (p) { return p.margem_lucro_pct !== '' && p.margem_lucro_pct !== undefined ? n2(p.margem_lucro_pct) + '%' : '—'; }, hideM: true },
    { h: 'Preço', cls: 'r', f: function (p) { return '<b class="num">' + brl(p.preco_venda) + '</b>'; }, pos: true }
  ].filter(Boolean).concat(estoque ? [{ h: '', cls: 'r', f: function (p) { return '<div class="row-act"><button class="btn sm" data-act="mov" data-id="' + p.id_produto + '" data-t="ENTRADA">' + ic('dn', 'sm') + 'Entrada</button><button class="btn sm ghost" data-act="mov" data-id="' + p.id_produto + '" data-t="AJUSTE">Ajustar</button><button class="iconbtn" title="Histórico" aria-label="Histórico" data-act="mov-hist" data-id="' + p.id_produto + '">' + ic('history', 'sm') + '</button></div>'; } }] : []);
}
ACT['novo-produto'] = function () { formProduto(); };
ACT['cat-padrao'] = function (d, el) {
  var cp = Core.CATALOGO_PADRAO, ce = Core.CATALOGO_ELETRICA || { servicos: [], produtos: [] };
  var op = function (v, t, sub) { return '<label class="nx-op" style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="radio" name="ramo" value="' + v + '"' + (v === 'MECANICA' ? ' checked' : '') + ' style="margin-top:3px"><span><b>' + t + '</b><span class="sub">' + sub + '</span></span></label>'; };
  modal({
    title: 'Carregar catálogo pronto', sub: 'Serviços e peças comuns, com preços sugeridos e estoque zerado. Itens que você já tem não são duplicados.',
    body: '<div style="display:grid;gap:8px">' +
      op('MECANICA', 'Oficina mecânica', cp.servicos.length + ' serviços e ' + cp.produtos.length + ' peças: revisão, freios, suspensão, óleo e filtros.') +
      op('ELETRICA', 'Auto elétrica', ce.servicos.length + ' serviços e ' + ce.produtos.length + ' peças: bateria, alternador, motor de arranque, faróis, som e alarme.') +
      op('AMBOS', 'Mecânica e elétrica', 'Os dois catálogos juntos.') + '</div>',
    foot: '<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="cpOk">' + ic('zap', 'sm') + 'Carregar</button>',
    onMount: function (m, close) {
      $('#cpOk', m).onclick = function () {
        var ramo = ($('input[name=ramo]:checked', m) || {}).value || 'MECANICA';
        busy(this, function () { return api('catalogo.padrao', { ramo: ramo }).then(function (r) { close(); toast(r.servicos + ' serviço(s) e ' + r.produtos + ' produto(s) adicionados. Ajuste os preços à sua realidade.'); return recarregar(); }); });
      };
    }
  });
};
/* Importar lista colada do Excel / Google Planilhas */
var COLS_IMP = {
  PRODUTO: [['nome', 'Nome'], ['preco', 'Preço venda'], ['codigo', 'Código'], ['custo', 'Custo'], ['estoque', 'Estoque'], ['estoque_minimo', 'Est. mínimo'], ['unidade', 'Unidade'], ['ncm', 'NCM'], ['codigo_barras', 'Cód. barras'], ['fabricante', 'Marca']],
  SERVICO: [['nome', 'Nome'], ['preco', 'Valor'], ['codigo', 'Código'], ['minutos', 'Tempo (min)']]
};
ACT['importar-cat'] = function (d) {
  var tipo = d.tipo || 'PRODUTO', linhas = [];
  function parse(txt) {
    var cols = COLS_IMP[tipo];
    return txt.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return l.split(l.indexOf('\t') >= 0 ? '\t' : ';').map(function (c) { return c.trim(); }); })
      .filter(function (p, i) { return !(i === 0 && p[1] !== undefined && !/\d/.test(p[1])); }) // pula cabeçalho
      .map(function (p) { var o = { tipo: tipo }; cols.forEach(function (c, i) { o[c[0]] = p[i] === undefined ? '' : p[i]; }); return o; });
  }
  modal({
    cls: 'wide', title: 'Importar ' + (tipo === 'PRODUTO' ? 'peças e produtos' : 'serviços'),
    sub: 'Copie as colunas do Excel ou Google Planilhas e cole abaixo (ou digite separando por ponto e vírgula).',
    body: '<div class="tabs" id="it" style="margin-bottom:14px"><button data-t="PRODUTO" class="' + (tipo === 'PRODUTO' ? 'on' : '') + '">Produtos</button><button data-t="SERVICO" class="' + (tipo === 'SERVICO' ? 'on' : '') + '">Serviços</button></div>' +
      '<div class="banner info" id="ic">' + ic('info') + '<div class="tx"></div></div>' +
      '<textarea class="inp" id="itx" rows="8" style="font-family:ui-monospace,Consolas,monospace;font-size:13px" placeholder=""></textarea>' +
      '<div id="ipv" style="margin-top:14px"></div>',
    foot: '<button class="btn ghost" data-act="cat-padrao" data-close>Usar catálogo pronto</button><span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="iok" disabled>' + ic('check') + 'Importar</button>',
    onMount: function (el, close) {
      function cab() {
        var cols = COLS_IMP[tipo];
        $('#ic .tx', el).innerHTML = '<b>Ordem das colunas</b>' + cols.map(function (c, i) { return '<span style="font-weight:' + (i < 2 ? 700 : 400) + '">' + c[1] + '</span>'; }).join(' · ') + '<div class="small muted" style="margin-top:4px">Só Nome e Preço são obrigatórios. Itens com o mesmo nome ou código já cadastrados são ignorados.</div>';
        $('#itx', el).placeholder = tipo === 'PRODUTO' ? 'Filtro de óleo PSL 140;32,00;FIL-01;14,20;10;5;UN;84212300\nÓleo 5W30 1L;58;OLE-01;32,90;24;12;L;27101932' : 'Troca de óleo;60;SRV-01;30\nAlinhamento;80;SRV-02;40';
      }
      function prev() {
        linhas = parse($('#itx', el).value);
        $('#iok', el).disabled = !linhas.length;
        $('#iok', el).innerHTML = ic('check') + 'Importar ' + (linhas.length || '');
        if (!linhas.length) { $('#ipv', el).innerHTML = ''; return; }
        var cols = COLS_IMP[tipo].filter(function (c) { return linhas.some(function (l) { return l[c[0]]; }); });
        $('#ipv', el).innerHTML = '<div class="small muted" style="margin-bottom:6px">Pré-visualização (' + linhas.length + ' linha' + (linhas.length > 1 ? 's' : '') + ')</div><div class="card" style="max-height:240px;overflow:auto"><table class="tbl"><thead><tr>' + cols.map(function (c) { return '<th>' + c[1] + '</th>'; }).join('') + '</tr></thead><tbody>' +
          linhas.slice(0, 50).map(function (l) { return '<tr>' + cols.map(function (c) { var v = l[c[0]], bad = (c[0] === 'nome' && !v) || (c[0] === 'preco' && !(num(v) >= 0 && v !== '')); return '<td' + (bad ? ' style="color:var(--bad);font-weight:600"' : '') + '>' + (bad ? 'faltando' : (c[0] === 'preco' || c[0] === 'custo') ? (v === '' ? '<span class="muted">—</span>' : brl(v)) : esc(v)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      }
      $('#it', el).onclick = function (e) { var b = e.target.closest('button'); if (!b) return; tipo = b.dataset.t; $$('#it button', el).forEach(function (x) { x.classList.toggle('on', x === b); }); cab(); prev(); };
      $('#itx', el).addEventListener('input', prev);
      $('#iok', el).onclick = function () {
        busy(this, function () {
          return api('catalogo.importar', { linhas: linhas }).then(function (r) {
            close();
            var msg = r.importados.produtos + ' produto(s) e ' + r.importados.servicos + ' serviço(s) importados.';
            if (r.pulados.length || r.erros.length) {
              modal({ title: 'Importação concluída', body: '<p style="margin-top:0"><b>' + esc(msg) + '</b></p>' + (r.pulados.length ? '<p class="small"><b>Já existiam (ignorados):</b><br>' + r.pulados.map(esc).join('<br>') + '</p>' : '') + (r.erros.length ? '<p class="small" style="color:var(--bad)"><b>Com erro:</b><br>' + r.erros.map(esc).join('<br>') + '</p>' : ''), foot: '<button class="btn primary" data-close>OK</button>' });
            } else toast(msg);
            S.f.cat_aba = tipo === 'SERVICO' ? 'SRV' : 'PRD';
            return recarregar();
          });
        });
      };
      cab();
    }
  });
};
ACT['duplicar-prod'] = function (d) { var p = by('produtos', 'id_produto', d.id); if (!p) return; var c = Object.assign({}, p); delete c.id_produto; c.codigo_interno = ''; c.codigo_barras = ''; c.nome = p.nome + ' (cópia)'; modais.slice().forEach(function (x) { x(); }); formProduto(null, c); };
ACT['novo-servico'] = function () { formServico(); };

/* ================================================================
 * FORNECEDORES
 * ================================================================ */
var CAMPOS_FORN = [
  { k: 'razao_social', l: 'Razão social', req: 1, c: 'c4' }, { k: 'nome_fantasia', l: 'Nome fantasia', c: 'c2' },
  { k: 'cnpj_cpf', l: 'CNPJ / CPF', t: 'doc', c: 'c2' }, { k: 'inscricao_estadual', l: 'Inscrição estadual', c: 'c2' }, { k: 'contato_responsavel', l: 'Contato', c: 'c2' },
  { k: 'telefone', l: 'Telefone', t: 'fone', c: 'c2' }, { k: 'whatsapp', l: 'WhatsApp', t: 'fone', c: 'c2' }, { k: 'email', l: 'E-mail', t: 'email', c: 'c2' },
  { k: 'endereco_completo', l: 'Endereço', c: 'c6' }
];
function formFornecedor(f) {
  modal({
    cls: 'drawer', title: f ? (f.nome_fantasia || f.razao_social) : 'Novo fornecedor',
    body: formHTML(CAMPOS_FORN, f || {}),
    foot: (f ? btnStatus('FORNECEDORES', 'fornecedores', f.id_fornecedor, f.status, 'FORNECEDORES') : '') + '<span class="sp"></span><button class="btn ghost" data-close>Fechar</button>' + (pode('FORNECEDORES', f ? 'ATUALIZAR' : 'CRIAR') ? '<button class="btn primary" id="salvar">' + ic('check') + 'Salvar</button>' : ''),
    onMount: function (el, close) { var sv = $('#salvar', el); if (sv) sv.onclick = function () { salvarCad('FORNECEDORES', 'fornecedores', CAMPOS_FORN, el, close, f ? { id_fornecedor: f.id_fornecedor } : {}); }; }
  });
}
VIEWS.fornecedores = {
  perm: 'FORNECEDORES',
  render: function () {
    var p = paginaLista({
      key: 'for', ph: 'Buscar fornecedor…', filtros: FILTRO_ATIVO,
      acoes: pode('FORNECEDORES', 'CRIAR') ? '<button class="btn primary" data-act="novo-forn">' + ic('plus') + 'Novo fornecedor</button>' : '',
      rows: function () { return S.d.fornecedores; },
      texto: function (f) { return [f.razao_social, f.nome_fantasia, dig(f.cnpj_cpf), f.contato_responsavel].join(' '); },
      cols: [
        { h: 'Fornecedor', f: function (f) { return '<span class="strong">' + esc(f.nome_fantasia || f.razao_social) + '</span><span class="sub">' + esc(fDoc(f.cnpj_cpf) || f.razao_social) + '</span>'; }, first: true },
        { h: 'Contato', f: function (f) { return esc([f.contato_responsavel, fFone(f.whatsapp || f.telefone)].filter(Boolean).join(' · ') || '—'); } },
        { h: 'Produtos', cls: 'r', f: function (f) { return S.d.produtos.filter(function (p) { return p.id_fornecedor_padrao === f.id_fornecedor; }).length; }, l: 'Produtos', hideM: true }
      ],
      rowAttr: function (f) { return 'class="click' + (f.status === 'INATIVO' ? ' inativo' : '') + '" data-act="row" data-kind="fornecedor" data-id="' + f.id_fornecedor + '"'; },
      vazio: vazio('truck', 'Nenhum fornecedor')
    });
    p.title = 'Fornecedores';
    return p;
  }
};
ACT['novo-forn'] = function () { formFornecedor(); };

/* ================================================================
 * ESTOQUE
 * ================================================================ */
VIEWS.estoque = {
  perm: 'ESTOQUE',
  render: function () {
    var ps = S.d.produtos.filter(function (p) { return p.status !== 'INATIVO'; });
    var valor = ps.reduce(function (s, p) { return s + Math.max(0, num(p.estoque_atual)) * num(p.custo_aquisicao); }, 0);
    var venda = ps.reduce(function (s, p) { return s + Math.max(0, num(p.estoque_atual)) * num(p.preco_venda); }, 0);
    var baixo = ps.filter(function (p) { return num(p.estoque_minimo) > 0 && num(p.estoque_atual) <= num(p.estoque_minimo); });
    var zerado = ps.filter(function (p) { return num(p.estoque_atual) <= 0; });
    var p = paginaLista({
      key: 'est', ph: 'Buscar produto, código ou localização…',
      intro: '<div class="grid g-kpi" style="margin-top:8px"><div class="card kpi"><div class="lbl">Itens ativos</div><div class="val">' + ps.length + '</div></div>' +
        '<div class="card kpi"><div class="lbl">' + (S.d.ve_custo ? 'Valor em estoque (custo)' : 'Valor de venda') + '</div><div class="val">' + brl(S.d.ve_custo ? valor : venda) + '</div><div class="sub">Potencial de venda ' + brl(venda) + '</div></div>' +
        '<div class="card kpi"><div class="lbl">Abaixo do mínimo</div><div class="val" style="color:var(--warn)">' + baixo.length + '</div></div>' +
        '<div class="card kpi"><div class="lbl">Zerados</div><div class="val" style="color:var(--bad)">' + zerado.length + '</div></div></div>',
      filtros: [['ALL', 'Todos', function () { return true; }], ['LOW', 'Repor', function (p) { return num(p.estoque_minimo) > 0 && num(p.estoque_atual) <= num(p.estoque_minimo); }], ['ZERO', 'Zerados', function (p) { return num(p.estoque_atual) <= 0; }]],
      acoes: '<button class="btn" data-act="mov-hist">' + ic('history', 'sm') + 'Movimentações</button>' +
        (pode('ESTOQUE', 'ATUALIZAR') ? '<button class="btn" data-act="mov-escolher">' + ic('plus', 'sm') + 'Entrada sem nota</button><button class="btn primary" data-act="nota-xml">' + ic('file', 'sm') + 'Entrada por nota</button>' : ''),
      rows: function () { return ps.slice().sort(function (a, b) { return String(a.nome).localeCompare(b.nome, 'pt-BR'); }); },
      texto: function (p) { return [p.nome, p.codigo_interno, p.codigo_barras, p.localizacao, p.fabricante].join(' '); },
      cols: colsProduto(pode('ESTOQUE', 'ATUALIZAR')),
      rowAttr: function (p) { return 'class="click" data-act="row" data-kind="produto" data-id="' + p.id_produto + '"'; },
      vazio: vazio('stock', 'Nenhum produto', '<span>Cadastre produtos em Serviços e peças.</span>')
    });
    p.title = 'Estoque';
    return p;
  }
};
ACT['mov'] = function (d) {
  var p = by('produtos', 'id_produto', d.id);
  var campos = [
    { k: 'tipo', l: 'Movimento', t: 'seg', opts: [['ENTRADA', 'Entrada'], ['SAIDA', 'Saída'], ['AJUSTE', 'Ajuste (inventário)']], c: 'c6' },
    { k: 'quantidade', l: 'Quantidade', t: 'num', req: 1, c: 'c3' },
    { k: 'custo_unitario', l: 'Custo unitário (R$)', t: 'money', c: 'c3', hint: 'Atualiza o custo médio.' },
    { k: 'motivo', l: 'Motivo / nota de compra', c: 'c6', ph: 'Ex.: NF 1234, compra de peças' }
  ];
  modal({
    title: 'Movimentar estoque', sub: esc(p.nome) + ' · saldo atual <b>' + nint(p.estoque_atual) + ' ' + esc(p.unidade_medida || 'UN') + '</b>',
    body: formHTML(campos, { tipo: d.t, custo_unitario: p.custo_aquisicao }),
    foot: '<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="salvar">' + ic('check') + 'Confirmar</button>',
    onMount: function (el, close) {
      function sync() { var t = $('input[name=tipo]:checked', el).value; $('[name=custo_unitario]', el).closest('.field').style.display = t === 'ENTRADA' ? '' : 'none'; $('label[for=f_quantidade]', el).innerHTML = (t === 'AJUSTE' ? 'Novo saldo (contado)' : 'Quantidade') + ' <span class="req">*</span>'; }
      $$('input[name=tipo]', el).forEach(function (r) { r.onchange = sync; }); sync();
      $('#salvar', el).onclick = function () {
        var r; try { r = lerForm(el, campos); } catch (e) { return erro(e); }
        r.id_produto = p.id_produto;
        var bt = this, un = ' ' + (p.unidade_medida || 'UN'), de = num(p.estoque_atual), para = r.tipo === 'AJUSTE' ? num(r.quantidade) : de - num(r.quantidade);
        (r.tipo === 'ENTRADA' ? Promise.resolve(true) : certeza(r.tipo === 'AJUSTE' ? 'Mudar o saldo do estoque?' : 'Dar saída no estoque?', ['<b>' + esc(p.nome) + '</b> vai de ' + nint(de) + un + ' para <b>' + nint(para) + un + '</b>.', r.tipo === 'AJUSTE' ? 'O saldo atual é trocado pelo que você contou.' : 'A peça sai sem venda: não entra dinheiro no caixa.', 'Fica registrado no histórico com o seu nome.'], 'Confirmar')).then(function (ok) { if (!ok) return;
        busy(bt, function () { return api('estoque.movimentar', r).then(function (x) { upsert('produtos', 'id_produto', x.produto); close(); toast('Estoque atualizado: ' + nint(x.produto.estoque_atual) + ' ' + (x.produto.unidade_medida || 'UN')); render(); }); });
        });
      };
    }
  });
};
ACT['mov-hist'] = function (d) {
  var p = d.id ? by('produtos', 'id_produto', d.id) : null;
  var m = modal({ cls: 'wide', title: p ? 'Histórico · ' + p.nome : 'Movimentações de estoque', body: '<div class="sk" style="height:220px"></div>' });
  api('lista', { tabela: 'MOVIMENTACOES_ESTOQUE', id_produto: d.id || undefined, limite: 300 }).then(function (r) {
    var b = $('.m-b', m.el); if (!b) return;
    b.style.padding = '0';
    b.innerHTML = r.linhas.length ? tabelaHTML([
      { h: 'Data', f: function (x) { return dhBR(x.data_hora); }, first: true },
      { h: 'Produto', f: function (x) { var pp = by('produtos', 'id_produto', x.id_produto) || {}; return esc(pp.nome || '—') + '<span class="sub">' + esc(x.motivo || '') + '</span>'; } },
      { h: 'Tipo', f: function (x) { var c = { ENTRADA: 'ok', SAIDA: 'info', AJUSTE: 'warn', ESTORNO: 'violet' }[x.tipo]; return '<span class="pill ' + c + '">' + x.tipo + '</span>'; }, pos: true },
      { h: 'Qtd', cls: 'r', f: function (x) { var q = num(x.quantidade); return '<b class="num">' + (x.tipo === 'SAIDA' ? '−' : q > 0 ? '+' : '') + nint(Math.abs(q) === q || x.tipo !== 'AJUSTE' ? q : q) + '</b>'; }, l: 'Qtd' },
      { h: 'Saldo', cls: 'r', f: function (x) { return x.saldo_apos !== undefined && x.saldo_apos !== '' ? nint(x.saldo_apos) : '—'; }, l: 'Saldo' },
      { h: 'Usuário', f: function (x) { return esc(x.nome_usuario || ''); }, hideM: true }
    ], r.linhas) : vazio('history', 'Sem movimentações');
  }).catch(function (e) { m.close(); erro(e); });
};

/* ================================================================
 * FINANCEIRO
 * ================================================================ */
VIEWS.financeiro = {
  perm: 'PAGAMENTOS',
  render: function () {
    var mes = S.f.fin_mes || hoje().slice(0, 7), aba = S.f.fin_aba || 'PEN';
    if (aba === 'PAG' && !pode('CONTAS_PAGAR', 'LER')) aba = 'PEN';
    var pags = S.d.pagamentos;
    var doMes = pags.filter(function (p) { return p.status === 'PAGO' && String(p.data_pagamento).slice(0, 7) === mes; });
    var recebido = doMes.reduce(function (s, p) { return s + num(p.valor_parcela); }, 0);
    var pend = pags.filter(function (p) { return p.status === 'PENDENTE'; }).sort(function (a, b) { return String(a.data_vencimento).localeCompare(String(b.data_vencimento)); });
    var venc = pend.filter(function (p) { return stPag(p) === 'VENCIDO'; });
    var porForma = {};
    doMes.forEach(function (p) { var f = p.forma_recebimento || p.forma_pagamento; porForma[f] = (porForma[f] || 0) + num(p.valor_parcela); });
    var formas = Object.keys(porForma).sort(function (a, b) { return porForma[b] - porForma[a]; });
    var maxF = Math.max.apply(null, formas.map(function (f) { return porForma[f]; }).concat([1]));
    var lista = aba === 'REC' ? doMes.slice().sort(function (a, b) { return String(b.data_pagamento).localeCompare(String(a.data_pagamento)); }) : pend;
    function botao(a, t, n) { return '<button data-a="' + a + '" class="' + (aba === a ? 'on' : '') + '">' + t + ' <span class="n">' + n + '</span></button>'; }
    var abas = '<div class="toolbar"><div class="tabs" id="fa">' + botao('PEN', 'Contas a receber', pend.length) + (pode('CONTAS_PAGAR', 'LER') ? botao('PAG', 'Contas a pagar', PatioPagar.abertas().length) : '') + botao('REC', 'Recebidos no mês', doMes.length) + '</div>' +
      '<div class="sp"></div>' + (aba === 'PEN' ? '' : '<input class="inp" type="month" id="fm" aria-label="Mês" value="' + mes + '" style="width:170px">') +
      (aba === 'PAG' && pode('CONTAS_PAGAR', 'CRIAR') ? '<button class="btn primary" data-act="pagar-nova">' + ic('plus', 'sm') + 'Nova conta a pagar</button>' : '') + (aba === 'PEN' && pode('PAGAMENTOS', 'CRIAR') ? '<button class="btn primary" data-act="rec-nova">' + ic('plus', 'sm') + 'Nova conta a receber</button>' : '') + '</div>';
    return {
      title: 'Financeiro',
      html: abas + (aba === 'PAG' ? '' :
        '<div class="grid g-kpi"><div class="card kpi hero"><div class="lbl"><span class="ic">' + ic('trend', 'sm') + '</span>Recebido em ' + mesNome(mes) + '/' + mes.slice(2, 4) + '</div><div class="val">' + brl(recebido) + '</div><div class="sub">' + doMes.length + ' recebimento(s)</div></div>' +
        '<div class="card kpi"><div class="lbl">A receber (total)</div><div class="val">' + brl(pend.reduce(function (s, p) { return s + num(p.valor_parcela); }, 0)) + '</div><div class="sub">' + pend.length + ' parcela(s)</div></div>' +
        '<div class="card kpi"><div class="lbl">Vencido</div><div class="val" style="color:var(--bad)">' + brl(venc.reduce(function (s, p) { return s + num(p.valor_parcela); }, 0)) + '</div><div class="sub">' + venc.length + ' parcela(s)</div></div>' +
        '<div class="card kpi"><div class="lbl">Por forma de pagamento</div><div style="margin-top:8px;display:flex;flex-direction:column;gap:6px">' + (formas.length ? formas.map(function (f) { return '<div style="font-size:12.5px"><div style="display:flex;justify-content:space-between"><span>' + esc(S.d.formas[f] || f) + '</span><b class="num">' + brl(porForma[f]) + '</b></div><div style="height:5px;border-radius:9px;background:var(--neutral-bg);margin-top:3px"><div style="height:100%;width:' + Math.round(porForma[f] / maxF * 100) + '%;background:var(--accent);border-radius:9px"></div></div></div>'; }).join('') : '<span class="muted small">Sem recebimentos no mês</span>') + '</div></div></div>') +
        (aba === 'PAG' ? PatioPagar.corpo() : '<div class="card" style="margin-top:16px">' + (lista.length ? tabelaHTML([
          { h: aba === 'REC' ? 'Recebido em' : 'Vencimento', f: function (p) { return '<span class="strong">' + dBR(aba === 'REC' ? p.data_pagamento : p.data_vencimento) + '</span>'; }, first: true },
          { h: 'Origem', f: function (p) { var g = PatioReceber.origem(p); return '<span class="strong">' + esc(g.nome) + '</span><span class="sub">' + esc(g.ref) + '</span>'; } },
          { h: 'Forma', f: function (p) { var f = p.status === 'PAGO' && p.forma_recebimento || p.forma_pagamento; return esc(S.d.formas[f] || f); }, l: 'Forma' },
          { h: 'Status', f: function (p) { return pill(ST_PAG, stPag(p)); }, pos: true },
          { h: 'Valor', cls: 'r', f: function (p) { return '<b class="num">' + brl(p.valor_parcela) + '</b>'; }, l: 'Valor' },
          { h: '', cls: 'r', f: function (p) { return p.status === 'PENDENTE' && pode('PAGAMENTOS', 'CRIAR') ? '<div class="row-act">' + (function () { var c = PatioReceber.origem(p).c; var w = waLink(c.whatsapp || c.telefone, 'Olá, ' + String(c.nome_razao || '').split(' ')[0] + '! Lembrete da ' + cfg('EMPRESA_NOME_FANTASIA', '') + ': parcela de ' + brl(p.valor_parcela) + ' com vencimento em ' + dBR(p.data_vencimento) + '.'); return w ? '<a class="iconbtn" href="' + w + '" target="_blank" rel="noopener" title="Cobrar no WhatsApp" aria-label="Cobrar no WhatsApp">' + ic('chat', 'sm') + '</a>' : ''; })() + '<button class="btn sm ok" data-act="baixar" data-id="' + p.id_pagamento + '">' + ic('check', 'sm') + 'Receber</button></div>' : ''; } }
        ], lista, function (p) { return 'class="click" ' + (p.id_ordem_servico ? 'data-act="row" data-kind="os" data-id="' + p.id_ordem_servico : 'data-act="rec-abrir" data-id="' + p.id_pagamento) + '"'; }) : vazio('wallet', aba === 'REC' ? 'Nenhum recebimento neste mês' : 'Nada a receber', '<span>' + (aba === 'PEN' ? 'Vendas a prazo aparecem aqui sozinhas. Para outras, toque em Nova conta a receber.' : '') + '</span>')) + '</div>'),
      mount: function (v) {
        if ($('#fm', v)) $('#fm', v).onchange = function () { S.f.fin_mes = this.value || hoje().slice(0, 7); render(); };
        $('#fa', v).onclick = function (e) { var b = e.target.closest('button'); if (b) { S.f.fin_aba = b.dataset.a; render(); } };
        var abaOn = $('#fa .on', v); if (abaOn) $('#fa', v).scrollLeft = Math.max(0, abaOn.offsetLeft - 12);
      }
    };
  }
};
ACT['fin'] = function (d) { S.f.fin_aba = d.a; go('financeiro'); };
ACT['baixar'] = function (d, el, e) {
  if (e) e.stopPropagation();
  var p = by('pagamentos', 'id_pagamento', d.id);
  modal({
    title: p.id_ordem_servico ? 'Receber parcela' : 'Receber conta', sub: esc([PatioReceber.origem(p).nome, PatioReceber.origem(p).ref].join(' · ')) + ' · vence ' + dBR(p.data_vencimento),
    body: '<div class="sum-total" style="border:0;padding-top:0"><span>Valor</span><b>' + brl(p.valor_parcela) + '</b></div><div class="field"><label>Recebido via</label><select class="inp" id="bf">' + ['PIX', 'DINHEIRO', 'CARTAO_DEBITO', 'CARTAO_CREDITO'].map(function (f) { return '<option value="' + f + '">' + S.d.formas[f] + '</option>'; }).join('') + '</select></div><div id="bpix" style="margin-top:12px"></div>',
    foot: '<button class="btn ghost" data-close>Cancelar</button><button class="btn ok" id="bok">' + ic('check') + 'Confirmar recebimento</button>',
    onMount: function (el2, close) {
      var os0 = by('ordens', 'id_ordem_servico', p.id_ordem_servico) || {}, txid = pixTxid((os0.numero_sequencial || 'PARC') + 'P' + p.parcela_atual);
      var sync = function () { $('#bpix', el2).innerHTML = $('#bf', el2).value === 'PIX' ? pixBoxHTML(num(p.valor_parcela), txid) : ''; };
      $('#bf', el2).onchange = sync; sync();
      $('#bok', el2).onclick = function () { var f = $('#bf', el2).value; busy(this, function () { return api('pag.baixar', { id: p.id_pagamento, forma_recebimento: f, txid: f === 'PIX' ? txid : '' }).then(function (r) { upsert('pagamentos', 'id_pagamento', r.pagamento); close(); toast('Recebimento registrado.'); recarregar(); }); }); };
    }
  });
};

/* ================================================================
 * FISCAL
 * ================================================================ */
VIEWS.fiscal = {
  perm: 'FISCAL',
  render: function () {
    var prov = cfg('FISCAL_PROVEDOR', 'NENHUM'), amb = cfg('FISCAL_AMBIENTE', 'HOMOLOGACAO');
    var banner = prov === 'NENHUM'
      ? '<div class="banner info">' + ic('info') + '<div class="tx"><b>Emissão fiscal desligada — o sistema imprime “cupom não fiscal”.</b>Tudo já está preparado para NFC-e (peças), NF-e e NFS-e (serviços). Para ativar, contrate um provedor de API fiscal (ex.: Focus NFe), envie o certificado A1 a ele e informe o token em Configurações › Fiscal.</div>' + (pode('CONFIGURACOES', 'ATUALIZAR') ? '<button class="btn sm" data-act="go" data-to="config/fiscal">Configurar</button>' : '') + '</div>'
      : prov === 'SIMULACAO' ? '<div class="banner warn">' + ic('alert') + '<div class="tx"><b>Modo simulação</b>Os documentos são autorizados de mentira, para treinar a equipe. Nenhum tem valor fiscal.</div></div>'
        : '<div class="banner ok">' + ic('check') + '<div class="tx"><b>Provedor ' + esc(prov) + ' · ' + (amb === 'PRODUCAO' ? 'Produção' : 'Homologação (testes)') + '</b>' + (cfg('FISCAL_TOKEN_DEFINIDO') ? 'Token configurado.' : '<span style="color:var(--bad)">Token não configurado.</span>') + '</div></div>';
    var p = paginaLista({
      key: 'fis', ph: 'Buscar por número, chave ou OS…', intro: banner,
      filtros: [['ALL', 'Todos', function () { return true; }], ['AUT', 'Autorizados', function (d) { return d.status === 'AUTORIZADO'; }], ['ERR', 'Com problema', function (d) { return d.status === 'REJEITADO' || d.status === 'DENEGADO' || d.status === 'PROCESSANDO'; }], ['CAN', 'Cancelados', function (d) { return d.status === 'CANCELADO'; }]],
      rows: function () { return S.d.documentos.slice().sort(function (a, b) { return String(b.criado_em).localeCompare(String(a.criado_em)); }); },
      texto: function (d) { var o = by('ordens', 'id_ordem_servico', d.id_ordem_servico) || {}; return [d.numero, d.chave, d.referencia, o.numero_sequencial, d.modelo].join(' '); },
      cols: [
        { h: 'Documento', f: function (d) { return '<span class="strong">' + ({ NFCE: 'NFC-e', NFE: 'NF-e', NFSE: 'NFS-e' }[d.modelo] || d.modelo) + (d.numero ? ' nº ' + esc(d.numero) : '') + '</span><span class="sub">' + dhBR(d.criado_em) + (d.ambiente === 'HOMOLOGACAO' ? ' · homologação' : '') + '</span>'; }, first: true },
        { h: 'Origem', f: function (d) { var o = by('ordens', 'id_ordem_servico', d.id_ordem_servico) || {}, c = cliente(o.id_cliente) || {}; return '<span class="strong">' + esc(o.numero_sequencial || '') + '</span><span class="sub">' + esc(c.nome_razao || '') + '</span>'; } },
        { h: 'Mensagem', f: function (d) { return '<span class="small muted">' + esc(String(d.mensagem || '').slice(0, 90)) + '</span>'; }, hideM: true },
        { h: 'Status', f: function (d) { return pill(ST_FIS, d.status); }, pos: true },
        { h: 'Valor', cls: 'r', f: function (d) { return '<b class="num">' + brl(d.valor_total) + '</b>'; }, l: 'Valor' },
        { h: '', cls: 'r', f: function (d) { return '<div class="row-act">' + (d.url_danfe ? '<a class="btn sm" href="' + esc(/^https:\/\//.test(d.url_danfe) ? d.url_danfe : '#') + '" target="_blank" rel="noopener">' + ic('ext', 'sm') + 'DANFE</a>' : '') + (d.status === 'PROCESSANDO' || d.status === 'REJEITADO' ? '<button class="btn sm ghost" data-act="fis-consultar" data-id="' + d.id_documento + '">' + ic('refresh', 'sm') + '</button>' : '') + (d.status === 'AUTORIZADO' && pode('FISCAL', 'APROVAR') ? '<button class="btn sm ghost danger" data-act="fis-cancelar" data-id="' + d.id_documento + '">Cancelar</button>' : '') + '</div>'; } }
      ],
      rowAttr: function (d) { return 'class="click" data-act="row" data-kind="os" data-id="' + d.id_ordem_servico + '"'; },
      vazio: vazio('receipt', 'Nenhum documento fiscal emitido', '<span>Emita NFC-e ou NFS-e a partir de uma OS finalizada.</span>')
    });
    p.title = 'Fiscal';
    return p;
  }
};
ACT['fis-consultar'] = function (d, el) { busy(el, function () { return api('fiscal.consultar', { id: d.id }).then(function (r) { upsert('documentos', 'id_documento', r.documento); toast('Status: ' + r.documento.status); render(); }); }); };
ACT['fis-cancelar'] = function (d, el) {
  certeza('Cancelar documento fiscal?', ['A nota deixa de valer na SEFAZ ou na prefeitura.', '<b>Não dá para desfazer.</b>', 'Existe um prazo para cancelar; se já passou, fale com o contador.', 'A venda não é estornada por aqui. Para isso, abra a venda e toque em Cancelar e estornar.'], 'Cancelar documento', { campo: 'Justificativa (mín. 15 caracteres)', min: 15, minMsg: 'A justificativa precisa ter ao menos 15 caracteres.' })
    .then(function (just) { if (!just) return; busy(el, function () { return api('fiscal.cancelar', { id: d.id, justificativa: just }).then(function (r) { upsert('documentos', 'id_documento', r.documento); toast('Documento ' + r.documento.status.toLowerCase() + '.'); if (!S.editing) render(); else render(); }); }); });
};

/* ================================================================
 * AUDITORIA
 * ================================================================ */
VIEWS.auditoria = {
  perm: 'AUDITORIA',
  render: function () {
    return {
      title: 'Auditoria', html: '<div class="toolbar"><div class="inp-ic" style="flex:1;max-width:420px">' + ic('search', 'sm') + '<input class="inp" id="aq" placeholder="Filtrar por usuário, módulo ou detalhe…"></div><div class="sp"></div><span class="muted small" id="an"></span></div><div class="card" id="ab"><div class="card-b"><div class="sk" style="height:300px"></div></div></div>',
      mount: function (v) {
        api('lista', { tabela: 'AUDITORIA', limite: 1000 }).then(function (r) {
          var linhas = r.linhas;
          function draw() {
            var q = $('#aq', v).value, l = linhas.filter(function (x) { return matchQ([x.nome_usuario, x.modulo, x.acao, x.detalhes_json].join(' '), q); });
            $('#an', v).textContent = l.length + ' de ' + r.total + ' registros';
            $('#ab', v).innerHTML = l.length ? tabelaHTML([
              { h: 'Quando', f: function (x) { return '<span class="strong">' + dhBR(x.data_hora) + '</span>'; }, first: true },
              { h: 'Usuário', f: function (x) { return esc(x.nome_usuario); } },
              { h: 'Ação', f: function (x) { var c = /FALHA|CANCEL|EXCLU|INATIV/.test(x.acao) ? 'bad' : /CRIAR|LOGIN_SUC|FINALIZAR|APROVADO|EMITIR/.test(x.acao) ? 'ok' : 'info'; return '<span class="tag">' + esc(x.modulo) + '</span> <span class="pill ' + c + ' plain">' + esc(x.acao) + '</span>'; }, pos: true },
              { h: 'Detalhes', f: function (x) { return '<span class="small">' + esc(x.detalhes_json) + '</span>'; } }
            ], l.slice(0, 400)) : vazio('history', 'Nenhum registro');
          }
          $('#aq', v).oninput = draw; draw();
        }).catch(erro);
      }
    };
  }
};

/* =====================================================================
   Parte 4: editor de Orçamento / OS, pagamento, venda balcão (PDV)
   ===================================================================== */
var E = null; // documento em edição

var _osRender = VIEWS.os.render;
VIEWS.os.render = function (a) { if (a[0] === 'nova') return editorDoc('os', null); return _osRender(a); };
VIEWS['os-det'] = { perm: 'ORDENS_SERVICO', render: function (a) { return editorDoc('os', a[0]); } };
VIEWS.orcamento = { perm: 'ORCAMENTOS', render: function (a) { return editorDoc('orc', a[0] === 'novo' ? null : a[0]); } };

function editorDoc(kind, id) {
  var titulo = kind === 'orc' ? 'Orçamento' : 'Ordem de serviço';
  return {
    title: '<a href="#/' + (kind === 'orc' ? 'orcamentos' : 'os') + '" class="crumb" style="text-decoration:none">' + (kind === 'orc' ? 'Orçamentos' : 'Ordens de serviço') + '</a> <span class="crumb">/</span> ' + (id ? '…' : (kind === 'orc' ? 'Novo orçamento' : 'Nova OS')),
    html: '<div class="grid g-side" style="margin-top:8px"><div class="stack"><div class="card sk" style="height:150px"></div><div class="card sk" style="height:260px"></div></div><div class="card sk" style="height:320px"></div></div>',
    mount: function (v) {
      S.editing = true;
      if (!id) {
        var pre = S.preCliente || ''; S.preCliente = null;
        var vs = pre ? S.d.veiculos.filter(function (x) { return x.id_cliente === pre && x.status !== 'INATIVO'; }) : [];
        E = { kind: kind, novo: true, rec: { id_cliente: pre, id_veiculo: vs.length === 1 ? vs[0].id_veiculo : '', status: kind === 'orc' ? 'ORCAMENTO' : 'ABERTA', valor_desconto: 0, valor_acrescimo: 0 }, itens: [], pag: [], docs: [], dirty: false };
        if (E.rec.id_veiculo) E.rec.km_veiculo = E.rec.km_entrada = veiculo(E.rec.id_veiculo).km_atual;
        return desenharEditor(v);
      }
      api(kind === 'orc' ? 'orc.obter' : 'os.obter', { id: id }).then(function (r) {
        if (!document.body.contains(v)) return;
        E = { kind: kind, novo: false, rec: kind === 'orc' ? r.orcamento : r.os, itens: r.itens, pag: r.pagamentos || [], docs: r.documentos || [], dirty: false };
        if (kind === 'os') upsert('ordens', 'id_ordem_servico', r.os); else upsert('orcamentos', 'id_orcamento', r.orcamento);
        desenharEditor(v);
      }).catch(function (e) { erro(e); go(kind === 'orc' ? 'orcamentos' : 'os'); });
    }
  };
}

function editavel() {
  if (!E) return false;
  if (E.kind === 'orc') return E.novo ? pode('ORCAMENTOS', 'CRIAR') : (E.rec.status === 'ORCAMENTO' && pode('ORCAMENTOS', 'ATUALIZAR'));
  return E.novo ? pode('ORDENS_SERVICO', 'CRIAR') : (['ENTREGUE', 'CANCELADA'].indexOf(E.rec.status) < 0 && pode('ORDENS_SERVICO', 'ATUALIZAR'));
}

function desenharEditor(v) {
  var r = E.rec, orc = E.kind === 'orc', ed = editavel(), venda = r.tipo === 'VENDA';
  var c = cliente(r.id_cliente), vei = veiculo(r.id_veiculo);
  var nome = orc ? 'Orçamento' : venda ? 'Venda balcão' : 'OS';
  $('#ttl').innerHTML = '<a href="#/' + (orc ? 'orcamentos' : 'os') + '" class="crumb" style="text-decoration:none">' + (orc ? 'Orçamentos' : 'Ordens de serviço') + '</a> <span class="crumb">/</span> ' + (E.novo ? (orc ? 'Novo orçamento' : 'Nova OS') : esc(r.numero_sequencial));
  var statusPill = orc ? pill(ST_ORC, stOrc(r)) : pill(ST_OS, r.status);

  /* ---- cabeçalho ---- */
  var head = '<div class="page-intro"><div><h2>' + (E.novo ? (orc ? 'Novo orçamento' : 'Nova ordem de serviço') : (orc ? 'Orçamento ' : '') + esc(r.numero_sequencial)) + ' ' + (E.novo ? '' : statusPill) + '</h2>' +
    (E.novo ? '<p>Selecione o cliente, o veículo e adicione serviços e peças.</p>' : '<p>' + (orc ? 'Emitido em ' + dBR(r.data_emissao) + ' · válido até ' + dBR(r.data_validade) + (r.id_atendente ? ' · ' + esc(r.id_atendente) : '') : 'Entrada ' + dhBR(r.data_entrada) + (r.id_atendente ? ' · aberta por ' + esc(r.id_atendente) : '') + (r.id_orcamento_origem ? ' · <a href="#/orcamento/' + r.id_orcamento_origem + '">ver orçamento</a>' : '')) + '</p>') +
    '</div><div class="sp"></div><div class="btn-row">' +
    (!E.novo ? '<button class="btn" data-ed="imprimir">' + ic('printer', 'sm') + (orc ? 'PDF / imprimir' : 'Imprimir OS') + '</button>' : '') +
    (!E.novo && c && (c.whatsapp || c.telefone) ? '<button class="btn" data-ed="whats">' + ic('chat', 'sm') + 'WhatsApp</button>' : '') +
    (!orc && r.status === 'ENTREGUE' ? '<button class="btn dark" data-ed="cupom">' + ic('receipt', 'sm') + 'Cupom</button>' : '') +
    '</div></div>';

  /* ---- status da OS ---- */
  var steps = '';
  if (!orc && !E.novo && !venda && r.status !== 'CANCELADA') {
    var ord = ['ABERTA', 'EM_EXECUCAO', 'AGUARDANDO_PECA', 'PRONTA', 'ENTREGUE'], at = ord.indexOf(r.status);
    steps = '<div class="card" style="margin-bottom:16px"><div class="card-b" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span class="small muted" style="font-weight:600">ETAPA</span><div class="steps">' +
      ord.map(function (s, i) { var dis = r.status === 'ENTREGUE' || s === 'ENTREGUE' || !pode('ORDENS_SERVICO', 'ATUALIZAR'); return '<button data-st="' + s + '" class="' + (s === r.status ? 'on' : i < at ? 'done' : '') + '"' + (dis ? ' disabled' : '') + '>' + (i < at ? ic('check', 'sm') : '') + ST_OS[s][1] + '</button>'; }).join('') + '</div></div></div>';
  }

  /* ---- cliente e veículo ---- */
  var vsCli = c ? S.d.veiculos.filter(function (x) { return x.id_cliente === c.id_cliente && (x.status !== 'INATIVO' || x.id_veiculo === r.id_veiculo); }) : [];
  var blocoCliente = ed
    ? '<div class="form-grid">' +
    '<div class="field c6"><label>Cliente <span class="req">*</span></label>' + comboHTML('clientes', 'id_cliente', r.id_cliente, 'Nome, CPF, telefone ou placa…') + '</div>' +
    (venda ? '' : '<div class="field c3"><label>Veículo' + (orc ? '' : ' <span class="req">*</span>') + '</label><select class="inp" name="id_veiculo"' + (c ? '' : ' disabled') + '><option value="">' + (c ? (vsCli.length ? 'Selecione…' : 'Nenhum veículo') : 'Escolha o cliente') + '</option>' + vsCli.map(function (x) { return '<option value="' + x.id_veiculo + '"' + (x.id_veiculo === r.id_veiculo ? ' selected' : '') + '>' + esc(x.placa + ' · ' + x.marca + ' ' + x.modelo) + '</option>'; }).join('') + (c && pode('VEICULOS', 'CRIAR') ? '<option value="__novo">+ Cadastrar veículo…</option>' : '') + '</select></div>' +
      '<div class="field c3"><label>KM atual</label><input class="inp r" name="km" inputmode="numeric" data-mask="int" value="' + esc(orc ? r.km_veiculo || '' : r.km_entrada || '') + '"></div>') +
    (!orc && !venda ? '<div class="field c3"><label>Técnico responsável</label><select class="inp" name="mecanico"><option value="">—</option>' + S.d.mecanicos.map(function (m) { return '<option' + (m.nome === r.id_mecanico_responsavel ? ' selected' : '') + '>' + esc(m.nome) + '</option>'; }).join('') + '</select></div><div class="field c3"><label>Previsão de entrega</label><input class="inp" type="date" name="previsao" value="' + esc(String(r.previsao_entrega || '').slice(0, 10)) + '"></div>' : '') +
    '</div>'
    : '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">' +
    '<div class="pick"><div class="ava">' + esc(iniciais(c ? c.nome_razao : '?')) + '</div><div class="tx"><b>' + esc(c ? c.nome_razao : '—') + '</b><small>' + esc([c && fDoc(c.cpf_cnpj), c && fFone(c.whatsapp || c.telefone)].filter(Boolean).join(' · ')) + '</small></div></div>' +
    (vei ? '<div class="pick">' + plate(vei.placa) + '<div class="tx"><b>' + esc(vei.marca + ' ' + vei.modelo) + '</b><small>' + [vei.ano_fab && esc(vei.ano_fab + '/' + vei.ano_mod), (orc ? r.km_veiculo : r.km_entrada) ? nint(orc ? r.km_veiculo : r.km_entrada) + ' km' : ''].filter(Boolean).join(' · ') + '</small></div></div>' : '') +
    (!orc && r.id_mecanico_responsavel ? '<div class="pick"><div class="ava" style="background:var(--accent)">' + ic('wrench', 'sm') + '</div><div class="tx"><b>' + esc(r.id_mecanico_responsavel) + '</b><small>Responsável' + (r.previsao_entrega ? ' · previsão ' + dBR(r.previsao_entrega) : '') + '</small></div></div>' : '') + '</div>';

  /* ---- relato ---- */
  var relato = venda ? (r.obs_cliente ? '<p style="margin:0">' + esc(r.obs_cliente) + '</p>' : '') : '<div class="form-grid">' +
    campoTexto('descricao_problema', 'Relato do cliente / problema', r.descricao_problema, ed, 'c3') +
    campoTexto('diagnostico', 'Diagnóstico técnico', r.diagnostico, ed, 'c3') +
    (!orc ? campoTexto('obs_cliente', 'Observações para o cliente (sai impresso)', r.obs_cliente, ed, 'c3') + campoTexto('obs_internas', 'Observações internas', r.obs_internas, ed, 'c3') : '') + '</div>';

  /* ---- pagamentos / fiscal (OS finalizada) ---- */
  var extra = '';
  if (!orc && E.pag.length) {
    extra += '<div class="card"><div class="card-h"><h3>Pagamentos</h3><div class="sp"></div>' + pill(ST_PAG, r.status_pagamento) + '</div><div class="card-b"><div class="alist">' +
      E.pag.map(function (p) { return '<div class="a"><div class="ic" style="background:var(--neutral-bg)">' + ic(p.forma_pagamento === 'PIX' ? 'pix' : /CARTAO/.test(p.forma_pagamento) ? 'card' : p.forma_pagamento === 'DINHEIRO' ? 'cash' : 'calendar', 'sm') + '</div><div class="tx"><b>' + esc(S.d.formas[p.forma_pagamento] || p.forma_pagamento) + (p.total_parcelas > 1 ? ' · ' + p.parcela_atual + '/' + p.total_parcelas : '') + '</b><small>' + (p.status === 'PAGO' ? 'Pago em ' + dBR(p.data_pagamento) : 'Vence ' + dBR(p.data_vencimento)) + (num(p.valor_troco) && p.parcela_atual == 1 ? ' · troco ' + brl(p.valor_troco) : '') + '</small></div><b class="num">' + brl(p.valor_parcela) + '</b>&nbsp;' + pill(ST_PAG, stPag(p)) + '</div>'; }).join('') + '</div></div></div>';
  }
  if (!orc && r.status === 'ENTREGUE' && pode('FISCAL', 'LER')) {
    var temP = E.itens.some(function (i) { return i.tipo_item === 'PRODUTO'; }), temS = E.itens.some(function (i) { return i.tipo_item === 'SERVICO'; });
    var prov = cfg('FISCAL_PROVEDOR', 'NENHUM');
    extra += '<div class="card"><div class="card-h"><h3>Documento fiscal</h3></div><div class="card-b">' +
      (E.docs.length ? '<div class="alist">' + E.docs.map(function (d) { return '<div class="a"><div class="ic" style="background:var(--neutral-bg)">' + ic('receipt', 'sm') + '</div><div class="tx"><b>' + ({ NFCE: 'NFC-e', NFE: 'NF-e', NFSE: 'NFS-e' }[d.modelo]) + (d.numero ? ' nº ' + esc(d.numero) : '') + '</b><small>' + esc(String(d.mensagem || '').slice(0, 80)) + '</small></div>' + pill(ST_FIS, d.status) + (d.url_danfe ? ' <a class="btn sm" href="' + esc(/^https:\/\//.test(d.url_danfe) ? d.url_danfe : '#') + '" target="_blank" rel="noopener">' + ic('ext', 'sm') + '</a>' : '') + (d.status === 'AUTORIZADO' && pode('FISCAL', 'APROVAR') ? ' <button class="btn sm ghost danger" data-act="fis-cancelar" data-id="' + d.id_documento + '">Cancelar</button>' : '') + '</div>'; }).join('') + '</div>' : '') +
      (prov === 'NENHUM' ? '<p class="muted small" style="margin:' + (E.docs.length ? '12px' : '0') + ' 0 0">Emissão fiscal desativada — imprima o cupom não fiscal. ' + (pode('CONFIGURACOES', 'ATUALIZAR') ? '<a href="#/config/fiscal">Configurar emissão</a>' : '') + '</p>'
        : pode('FISCAL', 'CRIAR') ? '<div class="btn-row" style="margin-top:' + (E.docs.length ? '12px' : '0') + '">' + (temP ? '<button class="btn" data-ed="nfce">' + ic('receipt', 'sm') + 'Emitir NFC-e (peças)</button>' : '') + (temS ? '<button class="btn" data-ed="nfse">' + ic('filecheck', 'sm') + 'Emitir NFS-e (serviços)</button>' : '') + (temP ? '<button class="btn ghost sm" data-ed="nfe">NF-e</button>' : '') + '</div>' : '') +
      '</div></div>';
  }

  /* ---- resumo ---- */
  var acoes = '';
  if (ed) acoes += '<button class="btn primary lg block" data-ed="salvar" data-busy-text="Salvando…">' + ic('check') + (E.novo ? (orc ? 'Criar orçamento' : 'Abrir OS') : 'Salvar alterações') + '</button>';
  if (orc && !E.novo) {
    if (r.status === 'ORCAMENTO' || r.status === 'APROVADO') {
      if (pode('ORDENS_SERVICO', 'CRIAR')) acoes += '<button class="btn dark block" data-ed="converter">' + ic('wrench', 'sm') + 'Aprovar e gerar OS</button>';
      if (r.status === 'ORCAMENTO' && pode('ORCAMENTOS', 'APROVAR')) acoes += '<div class="btn-row"><button class="btn ok" style="flex:1" data-ed="aprovar">' + ic('check', 'sm') + 'Aprovado</button><button class="btn danger" style="flex:1" data-ed="reprovar">' + ic('x', 'sm') + 'Reprovado</button></div>';
    }
    if (r.status === 'CONVERTIDO' && r.id_ordem_servico) acoes += '<a class="btn dark block" href="#/os-det/' + r.id_ordem_servico + '">' + ic('wrench', 'sm') + 'Abrir a OS</a>';
    if (['APROVADO', 'REPROVADO', 'CANCELADO'].indexOf(r.status) >= 0 && pode('ORCAMENTOS', 'ATUALIZAR')) acoes += '<button class="btn ghost block" data-ed="reabrir">' + ic('refresh', 'sm') + 'Reabrir orçamento</button>';
    if (r.status === 'ORCAMENTO' && pode('ORCAMENTOS', 'ATUALIZAR')) acoes += '<button class="btn ghost block danger" data-ed="cancelar-orc">Cancelar orçamento</button>';
    if (r.status === 'REPROVADO' && r.motivo_reprovacao) acoes += '<p class="small muted" style="margin:4px 0 0">Motivo: ' + esc(r.motivo_reprovacao) + '</p>';
  }
  if (!orc && !E.novo) {
    if (['ENTREGUE', 'CANCELADA'].indexOf(r.status) < 0 && pode('PAGAMENTOS', 'CRIAR')) acoes += '<button class="btn ok lg block" data-ed="finalizar">' + ic('wallet') + 'Finalizar e receber</button>';
    if (r.status !== 'CANCELADA' && (r.status !== 'ENTREGUE' ? pode('ORDENS_SERVICO', 'EXCLUIR') : pode('ORDENS_SERVICO', 'APROVAR'))) acoes += '<button class="btn ghost block danger" data-ed="cancelar-os">' + (r.status === 'ENTREGUE' ? 'Cancelar e estornar' : 'Cancelar OS') + '</button>';
  }
  var resumo = '<div class="card summary"><div class="card-b">' +
    '<div class="sum-line"><span>Serviços</span><span id="s-srv"></span></div><div class="sum-line"><span>Peças e produtos</span><span id="s-prd"></span></div>' +
    '<div class="sum-line"><span>Desconto</span>' + (ed ? '<input class="inp money" id="s-desc" inputmode="decimal" data-mask="money" value="' + n2(r.valor_desconto) + '">' : '<span>− ' + brl(r.valor_desconto) + '</span>') + '</div>' +
    (ed || num(r.valor_acrescimo) ? '<div class="sum-line"><span>Acréscimo</span>' + (ed ? '<input class="inp money" id="s-acr" inputmode="decimal" data-mask="money" value="' + n2(r.valor_acrescimo) + '">' : '<span>+ ' + brl(r.valor_acrescimo) + '</span>') + '</div>' : '') +
    '<div class="sum-total"><span>Total</span><b id="s-tot"></b></div>' +
    (orc ? '<div class="form-grid" style="margin:14px 0 4px;grid-template-columns:1fr">' +
      (ed ? '<div class="field"><label>Válido até</label><input class="inp" type="date" name="validade" value="' + esc(String(r.data_validade || '').slice(0, 10)) + '"></div><div class="field"><label>Condições de pagamento</label><input class="inp" name="condicoes" value="' + esc(r.condicoes_pagamento || '') + '" placeholder="Ex.: PIX ou cartão em até 3x"></div>' : (r.condicoes_pagamento ? '<p class="small" style="margin:0"><b>Condições:</b> ' + esc(r.condicoes_pagamento) + '</p>' : '')) + '</div>' : '') +
    '<div class="stack" style="gap:8px;margin-top:14px">' + acoes + '</div></div></div>';

  v.innerHTML = head + steps + '<div class="grid g-side"><div class="stack">' +
    '<div class="card"><div class="card-h"><h3>' + (venda ? 'Cliente' : 'Cliente e veículo') + '</h3></div><div class="card-b">' + blocoCliente + '</div></div>' +
    '<div class="card"><div class="card-h"><h3>Serviços e peças</h3><span class="muted small" id="n-itens"></span></div><div class="card-b"><div id="itens"></div>' +
    (ed ? '<div class="add-item">' + comboHTML('itens', null, '', 'Adicionar serviço ou peça — digite para buscar…') + '</div>' : '') + '</div></div>' +
    (relato ? '<div class="card"><div class="card-h"><h3>' + (venda ? 'Observação' : 'Relato e diagnóstico') + '</h3></div><div class="card-b">' + relato + '</div></div>' : '') +
    extra + '</div>' + resumo + '</div>';
  initCampos(v);
  desenharItens(v);
  ligarEditor(v);
}
function campoTexto(k, l, val, ed, c) {
  return '<div class="field ' + c + '"><label>' + l + '</label>' + (ed ? '<textarea class="inp" rows="3" name="' + k + '">' + esc(val || '') + '</textarea>' : '<div style="white-space:pre-wrap;color:' + (val ? 'var(--text)' : 'var(--muted)') + '">' + esc(val || '—') + '</div>') + '</div>';
}

function desenharItens(v) {
  var ed = editavel(), box = $('#itens', v);
  if (!E.itens.length) {
    box.innerHTML = '<div class="empty" style="padding:28px 12px"><div class="ic">' + ic('wrench', 'lg') + '</div><b>Nenhum item</b><span>' + (ed ? 'Busque abaixo serviços cadastrados ou peças do estoque.' : '') + '</span></div>';
  } else {
    box.innerHTML = '<table class="items"><thead><tr><th>Descrição</th><th class="w-q">Qtd</th><th class="w-v">Valor unit.</th><th class="w-t" style="text-align:right">Total</th>' + (ed ? '<th class="w-x"></th>' : '') + '</tr></thead><tbody>' +
      E.itens.map(function (it, i) {
        var p = it.tipo_item === 'PRODUTO' && it.id_referencia ? by('produtos', 'id_produto', it.id_referencia) : null;
        var aviso = p && !(E.kind === 'os' && E.rec.status === 'ENTREGUE') && num(it.quantidade) > num(p.estoque_atual) ? '<div class="small" style="color:var(--bad);margin-top:3px">' + ic('alert', 'sm') + ' Estoque: ' + nint(p.estoque_atual) + '</div>' : '';
        var tag = '<span class="tag kind ' + (it.tipo_item === 'PRODUTO' ? '' : 'acc') + '">' + (it.tipo_item === 'PRODUTO' ? 'PEÇA' : 'SERV') + '</span>';
        if (!ed) return '<tr><td class="desc">' + tag + esc(it.descricao) + '</td><td class="w-q num">' + n2(it.quantidade).replace(',00', '') + '</td><td class="w-v num">' + brl(it.valor_unitario - (it.desconto_unitario || 0)) + '</td><td class="w-t num">' + brl(it.valor_total) + '</td></tr>';
        return '<tr data-i="' + i + '"><td class="desc"><div style="display:flex;align-items:center">' + tag + '<input class="inp" data-f="descricao" value="' + esc(it.descricao) + '" aria-label="Descrição"></div>' + aviso + '</td>' +
          '<td class="w-q"><input class="inp r" data-f="quantidade" inputmode="decimal" data-mask="dec" value="' + String(it.quantidade).replace('.', ',') + '" aria-label="Quantidade"></td>' +
          '<td class="w-v"><input class="inp money" data-f="valor_unitario" inputmode="decimal" data-mask="money" value="' + n2(it.valor_unitario) + '" aria-label="Valor unitário"></td>' +
          '<td class="w-t num" data-tot>' + brl(it.valor_total) + '</td><td class="w-x"><button class="iconbtn" data-rm="' + i + '" aria-label="Remover item" title="Remover">' + ic('trash', 'sm') + '</button></td></tr>';
      }).join('') + '</tbody></table>';
  }
  $('#n-itens', v).textContent = E.itens.length ? E.itens.length + ' ite' + (E.itens.length > 1 ? 'ns' : 'm') : '';
  recalcular(v);
}
function recalcular(v) {
  var s = 0, p = 0;
  E.itens.forEach(function (it) { it.valor_total = r2((num(it.valor_unitario) - num(it.desconto_unitario)) * num(it.quantidade)); if (it.tipo_item === 'PRODUTO') p += it.valor_total; else s += it.valor_total; });
  var d = $('#s-desc', v) ? num($('#s-desc', v).value) : num(E.rec.valor_desconto), a = $('#s-acr', v) ? num($('#s-acr', v).value) : num(E.rec.valor_acrescimo);
  E.rec.valor_desconto = d; E.rec.valor_acrescimo = a;
  E.total = r2(s + p - d + a);
  $('#s-srv', v).textContent = brl(s); $('#s-prd', v).textContent = brl(p);
  $('#s-tot', v).textContent = brl(E.total);
  $('#s-tot', v).style.color = E.total < 0 ? 'var(--bad)' : '';
}
function lerEditor(v) {
  var r = E.rec, g = function (n) { var el = $('[name="' + n + '"]', v); return el ? el.value : undefined; };
  if (g('id_cliente') !== undefined) r.id_cliente = g('id_cliente');
  if (g('id_veiculo') !== undefined && g('id_veiculo') !== '__novo') r.id_veiculo = g('id_veiculo');
  if (g('km') !== undefined) { if (E.kind === 'orc') r.km_veiculo = num(g('km')); else r.km_entrada = num(g('km')); }
  ['descricao_problema', 'diagnostico', 'obs_cliente', 'obs_internas'].forEach(function (k) { if (g(k) !== undefined) r[k] = g(k); });
  if (g('mecanico') !== undefined) r.id_mecanico_responsavel = g('mecanico');
  if (g('previsao') !== undefined) r.previsao_entrega = g('previsao');
  if (g('validade') !== undefined) r.data_validade = g('validade');
  if (g('condicoes') !== undefined) r.condicoes_pagamento = g('condicoes');
}
function ligarEditor(v) {
  if (!v._ligado) { v._ligado = true; ligarDelegados(v); }
  ligarCampos(v);
}
function ligarDelegados(v) {
  // itens
  v.addEventListener('input', function (e) {
    var tr = e.target.closest('tr[data-i]');
    if (tr && e.target.dataset.f) {
      var it = E.itens[+tr.dataset.i], f = e.target.dataset.f;
      it[f] = f === 'descricao' ? e.target.value : num(e.target.value);
      if (f !== 'descricao') { recalcular(v); $('[data-tot]', tr).textContent = brl(it.valor_total); }
      E.dirty = true;
    } else if (e.target.id === 's-desc' || e.target.id === 's-acr') { recalcular(v); E.dirty = true; }
    else if (e.target.closest('.form-grid')) E.dirty = true;
  });
  v.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-rm]');
    if (rm) {
      var tirar = function () { E.itens.splice(+rm.dataset.rm, 1); E.dirty = true; desenharItens(v); }, itR = E.itens[+rm.dataset.rm];
      if (E.novo || !itR || !itR.descricao) tirar();
      else certeza('Tirar este item?', [esc(itR.descricao) + ', ' + brl(itR.valor_total) + ', sai ' + (E.kind === 'orc' ? 'do orçamento' : 'da OS') + '.', 'O total diminui. Só vale depois de salvar.'], 'Tirar item').then(function (ok) { if (ok) tirar(); });
      return;
    }
    var st = e.target.closest('[data-st]');
    if (st && !st.disabled && st.dataset.st !== E.rec.status) return mudarStatusOS(v, st.dataset.st, st);
    var b = e.target.closest('[data-ed]');
    if (b) acaoEditor(v, b.dataset.ed, b);
  });
  v.addEventListener('pick', function (e) {
    var d = e.detail, cb = e.target;
    if (cb.dataset.src === 'itens') {
      if (d.avulso) E.itens.push({ tipo_item: 'SERVICO', id_referencia: '', descricao: d.label, quantidade: 1, valor_unitario: 0, desconto_unitario: 0 });
      else {
        var ja = E.itens.filter(function (i) { return i.id_referencia === d.id; })[0];
        if (ja && d.tipo === 'PRODUTO') ja.quantidade = num(ja.quantidade) + 1;
        else E.itens.push({ tipo_item: d.tipo, id_referencia: d.id, descricao: d.label, quantidade: 1, valor_unitario: num(d.valor), desconto_unitario: 0 });
      }
      E.dirty = true; desenharItens(v);
      var last = $$('tr[data-i]', v).pop(); if (last && d.avulso) $('[data-f=valor_unitario]', last).focus();
      setTimeout(function () { var i = $('.add-item .inp', v); if (i) i.focus(); }, 30);
    } else if (cb.dataset.src === 'clientes') {
      lerEditor(v); E.rec.id_cliente = d.id; E.rec.id_veiculo = '';
      var vs = S.d.veiculos.filter(function (x) { return x.id_cliente === d.id && x.status !== 'INATIVO'; });
      if (vs.length === 1) { E.rec.id_veiculo = vs[0].id_veiculo; E.rec.km_veiculo = E.rec.km_entrada = vs[0].km_atual; }
      E.dirty = true; desenharEditor(v);
    }
  });
}
function ligarCampos(v) {
  var sv = $('[name=id_veiculo]', v);
  if (sv) sv.addEventListener('change', function () {
    if (sv.value === '__novo') { sv.value = E.rec.id_veiculo || ''; lerEditor(v); formVeiculo(null, E.rec.id_cliente, function (nv) { E.rec.id_veiculo = nv.id_veiculo; E.rec.km_veiculo = E.rec.km_entrada = nv.km_atual; desenharEditor(v); }); return; }
    var x = veiculo(sv.value); if (x && $('[name=km]', v) && !$('[name=km]', v).value) $('[name=km]', v).value = x.km_atual || '';
  });
  if (E.novo && !E.rec.id_cliente) setTimeout(function () { var i = $('.combo[data-src=clientes] .inp', v); if (i && window.innerWidth > 720) i.focus(); }, 80);
}

function salvarEditor(v, btn) {
  lerEditor(v);
  var r = E.rec, orc = E.kind === 'orc';
  if (!r.id_cliente) { toast('Selecione o cliente.', 'bad'); var ci = $('.combo[data-src=clientes] .inp', v); if (ci) { ci.classList.add('invalid'); ci.focus(); } return Promise.reject(Object.assign(new Error('cliente'), { silent: true })); }
  if (!orc && r.tipo !== 'VENDA' && !r.id_veiculo) { toast('Selecione o veículo da OS.', 'bad'); return Promise.reject(Object.assign(new Error('veiculo'), { silent: true })); }
  var itens = E.itens.map(function (i) { return { tipo_item: i.tipo_item, id_referencia: i.id_referencia, descricao: i.descricao, quantidade: i.quantidade, valor_unitario: i.valor_unitario, desconto_unitario: i.desconto_unitario || 0 }; });
  var acao = orc ? 'orc.salvar' : 'os.salvar';
  var payload = orc
    ? { orcamento: { id_orcamento: r.id_orcamento, id_cliente: r.id_cliente, id_veiculo: r.id_veiculo, km_veiculo: r.km_veiculo, descricao_problema: r.descricao_problema, diagnostico: r.diagnostico, valor_desconto: r.valor_desconto, valor_acrescimo: r.valor_acrescimo, condicoes_pagamento: r.condicoes_pagamento, data_validade: r.data_validade }, itens: itens }
    : { os: { id_ordem_servico: r.id_ordem_servico, id_cliente: r.id_cliente, id_veiculo: r.id_veiculo, km_entrada: r.km_entrada, descricao_problema: r.descricao_problema, diagnostico: r.diagnostico, obs_cliente: r.obs_cliente, obs_internas: r.obs_internas, id_mecanico_responsavel: r.id_mecanico_responsavel, previsao_entrega: r.previsao_entrega, valor_desconto: r.valor_desconto, valor_acrescimo: r.valor_acrescimo }, itens: itens };
  return api(acao, payload).then(function (res) {
    var rec = orc ? res.orcamento : res.os;
    if (orc) upsert('orcamentos', 'id_orcamento', rec); else upsert('ordens', 'id_ordem_servico', rec);
    var eraNovo = E.novo;
    E.rec = rec; E.itens = res.itens; E.novo = false; E.dirty = false;
    recarregar(true).catch(function () { });
    if (eraNovo) { location.replace('#/' + (orc ? 'orcamento/' + rec.id_orcamento : 'os-det/' + rec.id_ordem_servico)); }
    return rec;
  });
}
function salvarSeSujo(v) { return E.dirty || E.novo ? salvarEditor(v) : Promise.resolve(E.rec); }

function acaoEditor(v, a, btn) {
  var r = E.rec;
  if (a === 'salvar') { var eraNovo = E.novo; return busy(btn, function () { return salvarEditor(v).then(function () { toast(E.kind === 'orc' ? 'Orçamento salvo.' : 'OS aberta e salva.'); if (!eraNovo) desenharEditor(v); }); }); }
  if (a === 'imprimir') { lerEditor(v); return Print.documentoA4(E); }
  if (a === 'cupom') return Print.cupom({ os: r, itens: E.itens, pagamentos: E.pag, documentos: E.docs });
  if (a === 'whats') return enviarWhats();
  if (a === 'aprovar' || a === 'reabrir' || a === 'cancelar-orc') {
    var st = { aprovar: 'APROVADO', reabrir: 'ORCAMENTO', 'cancelar-orc': 'CANCELADO' }[a];
    var go2 = function () { return busy(btn, function () { return salvarSeSujo(v).then(function () { return api('orc.status', { id: r.id_orcamento, status: st }); }).then(function (x) { E.rec = x.orcamento; upsert('orcamentos', 'id_orcamento', x.orcamento); toast('Orçamento ' + ST_ORC[st][1].toLowerCase() + '.'); desenharEditor(v); recarregar(true); }); }); };
    return a === 'cancelar-orc' ? certeza('Cancelar orçamento?', ['Ele sai da lista de orçamentos em aberto.', 'Você pode reabrir depois.'], 'Cancelar orçamento').then(function (ok) { if (ok) go2(); }) : go2();
  }
  if (a === 'reprovar') return confirmar('Orçamento reprovado', 'Registre o motivo — isso ajuda a entender as vendas perdidas.', { campo: 'Motivo (ex.: preço, vai pensar, fez em outro lugar)', ok: 'Registrar' }).then(function (m) {
    if (!m) return; busy(btn, function () { return salvarSeSujo(v).then(function () { return api('orc.status', { id: r.id_orcamento, status: 'REPROVADO', motivo: m }); }).then(function (x) { E.rec = x.orcamento; upsert('orcamentos', 'id_orcamento', x.orcamento); toast('Registrado.'); desenharEditor(v); }); });
  });
  if (a === 'converter') return busy(btn, function () {
    return salvarSeSujo(v).then(function () { return api('orc.converter', { id: r.id_orcamento }); }).then(function (x) {
      upsert('ordens', 'id_ordem_servico', x.os); toast('OS ' + x.os.numero_sequencial + ' aberta.'); recarregar(true); go('os-det/' + x.os.id_ordem_servico);
    });
  });
  if (a === 'finalizar') return salvarSeSujo(v).then(function () {
    if (!E.itens.length) return toast('Adicione itens antes de finalizar.', 'bad');
    pagamentoModal(num(E.rec.valor_total_final), function (pags, close, okBtn) {
      return busy(okBtn, function () {
        return api('os.finalizar', { id: E.rec.id_ordem_servico, pagamentos: pags }).then(function (x) {
          close(); upsert('ordens', 'id_ordem_servico', x.os);
          E.rec = x.detalhe.os; E.itens = x.detalhe.itens; E.pag = x.detalhe.pagamentos; E.docs = x.detalhe.documentos;
          desenharEditor(v); recarregar(true);
          posFinalizacao(x.detalhe, x.troco);
        });
      });
    }, E.rec.numero_sequencial);
  }).catch(erro);
  if (a === 'cancelar-os') return cancelarOS(v, btn);
  if (a === 'nfce' || a === 'nfse' || a === 'nfe') return emitirFiscal(r.id_ordem_servico, a.toUpperCase(), btn, function (doc) { E.docs.push(doc); desenharEditor(v); });
}
/* Venda com nota: primeiro a nota, depois o estorno. Tudo em sequência, sem sair da tela. */
var NOME_NOTA = { NFCE: 'NFC-e', NFE: 'NF-e', NFSE: 'NFS-e' };
function cancelarOS(v, btn, motivo) {
  var r = E.rec, nota = E.docs.filter(function (d) { return d.status === 'AUTORIZADO' || d.status === 'PROCESSANDO'; })[0], entregue = r.status === 'ENTREGUE';
  if (nota) return notaAntes(v, btn, nota, motivo);
  var tipo = r.tipo === 'VENDA' ? 'venda' : 'OS';
  certeza(entregue ? 'Cancelar e estornar?' : 'Cancelar ' + tipo + '?', entregue ? ['As peças voltam para o estoque.', 'O pagamento é estornado e sai do faturamento. Se foi em dinheiro, sai do caixa.', E.pag.some(function (p) { return p.status === 'PENDENTE'; }) ? 'As parcelas a receber são canceladas.' : '', '<b>Não dá para desfazer.</b> Para vender de novo, faça outra ' + tipo + '.'] : ['A ' + tipo + ' sai do pátio e não pode mais ser editada.', '<b>Não dá para desfazer.</b>'],
    entregue ? 'Cancelar e estornar' : 'Cancelar ' + tipo, { campo: 'Motivo do cancelamento', valor: motivo }).then(function (m) {
    if (!m) return;
    busy(btn, function () {
      return api('os.status', { id: r.id_ordem_servico, status: 'CANCELADA', motivo: m }).then(function (x) { E.rec = x.os; E.dirty = false; upsert('ordens', 'id_ordem_servico', x.os); toast(entregue ? 'Cancelada e estornada.' : 'OS cancelada.'); desenharEditor(v); recarregar(true); }, function (e) {
        /* A nota saiu por outro aparelho depois que esta tela abriu. */
        if (String(e.codigo || '').indexOf('NOTA:') !== 0) throw e;
        return api('os.obter', { id: r.id_ordem_servico }).then(function (x) { E.docs = x.documentos || []; cancelarOS(v, btn, m); });
      });
    });
  });
}
function notaAntes(v, btn, nota, motivo) {
  var proc = nota.status === 'PROCESSANDO', podeC = pode('FISCAL', 'APROVAR'), nome = (NOME_NOTA[nota.modelo] || nota.modelo) + (nota.numero ? ' nº ' + nota.numero : '');
  modal({
    title: 'Esta ' + (E.rec.tipo === 'VENDA' ? 'venda' : 'OS') + ' tem nota fiscal', sub: proc ? 'A nota ainda está sendo processada.' : 'Cancele a nota primeiro. Depois o estorno continua daqui.',
    body: '<div class="pick"><div class="ava">' + ic('receipt', 'sm') + '</div><div class="tx"><b>' + esc(nome) + '</b><small>' + dhBR(nota.criado_em) + ' · ' + brl(nota.valor_total) + '</small></div>' + pill(ST_FIS, nota.status) + '</div>' +
      (proc ? '' : podeC ? '<div class="field" style="margin-top:16px"><label for="nj">Por que está cancelando? (mínimo 15 letras)</label><textarea class="inp" id="nj" rows="3" maxlength="255">' + esc(motivo || '') + '</textarea></div><div class="banner bad" style="margin:14px 0 0">' + ic('alert') + '<div class="tx"><b>O que acontece</b><ul class="conseq"><li>A nota deixa de valer na SEFAZ ou na prefeitura.</li><li><b>Não dá para desfazer.</b></li><li>Existe um prazo para cancelar; se já passou, fale com o contador.</li></ul></div></div>'
        : '<p class="hint" style="margin:12px 0 0">Só gerente ou administrador pode cancelar a nota.</p>'),
    foot: '<button class="btn ghost" data-close>Voltar</button><button class="btn" id="nv">Ver na tela Fiscal</button>' + (proc ? '<button class="btn primary" id="nc">Consultar agora</button>' : podeC ? '<button class="btn danger solid" id="nc">Cancelar a nota</button>' : ''),
    onMount: function (el, close) {
      $('#nv', el).onclick = function () { S.f.fis = 'ALL'; S.q.fis = E.rec.numero_sequencial; close(); go('fiscal'); };
      var b = $('#nc', el); if (!b) return;
      b.onclick = function () {
        var j = proc ? '' : $('#nj', el).value.trim();
        if (!proc && j.length < 15) { $('#nj', el).classList.add('invalid'); $('#nj', el).focus(); return toast('Escreva o motivo com pelo menos 15 letras.', 'bad'); }
        busy(b, function () {
          return api(proc ? 'fiscal.consultar' : 'fiscal.cancelar', { id: nota.id_documento, justificativa: j }).then(function (x) {
            var d = x.documento; upsert('documentos', 'id_documento', d);
            E.docs = E.docs.map(function (y) { return y.id_documento === d.id_documento ? d : y; });
            if (d.status === 'PROCESSANDO' || (!proc && d.status === 'AUTORIZADO')) return toast(d.mensagem || 'A nota ainda não foi cancelada. Tente de novo em instantes.', 'bad');
            close(); desenharEditor(v); toast(proc ? 'Nota: ' + (ST_FIS[d.status] || ['', d.status])[1].toLowerCase() + '.' : 'Nota cancelada.');
            cancelarOS(v, $('[data-ed="cancelar-os"]', v), j || motivo);
          });
        });
      };
    }
  });
}
function mudarStatusOS(v, st, btn) {
  busy(btn, function () {
    return salvarSeSujo(v).then(function () { return api('os.status', { id: E.rec.id_ordem_servico, status: st }); }).then(function (x) {
      E.rec = x.os; upsert('ordens', 'id_ordem_servico', x.os); toast('Etapa: ' + ST_OS[st][1]);
      desenharEditor(v); recarregar(true);
      if (st === 'PRONTA') { var c = cliente(x.os.id_cliente), vv = veiculo(x.os.id_veiculo); if (c && (c.whatsapp || c.telefone)) confirmar('Avisar o cliente?', 'O veículo está pronto. Deseja avisar ' + esc(c.nome_razao) + ' pelo WhatsApp?', { ok: 'Abrir WhatsApp' }).then(function (ok) { if (ok) window.open(waLink(c.whatsapp || c.telefone, 'Olá, ' + String(c.nome_razao).split(' ')[0] + '! Seu ' + (vv ? vv.marca + ' ' + vv.modelo + ' (' + vv.placa + ')' : 'veículo') + ' está pronto para retirada na ' + cfg('EMPRESA_NOME_FANTASIA', '') + '. Total: ' + brl(x.os.valor_total_final) + '. ' + cfg('EMPRESA_HORARIO', '')), '_blank', 'noopener'); }); }
    });
  });
}
function enviarWhats() {
  var r = E.rec, c = cliente(r.id_cliente) || {}, v = veiculo(r.id_veiculo), orc = E.kind === 'orc';
  var linhas = E.itens.map(function (i) { return '• ' + (num(i.quantidade) !== 1 ? n2(i.quantidade).replace(',00', '') + 'x ' : '') + i.descricao + ' — ' + brl(i.valor_total); });
  var msg = 'Olá, ' + String(c.nome_razao || '').split(' ')[0] + '! ' + (orc ? 'Segue o orçamento *' + r.numero_sequencial + '*' : 'Resumo da *' + r.numero_sequencial + '*') + ' da ' + cfg('EMPRESA_NOME_FANTASIA', '') + (v ? ' para o ' + v.marca + ' ' + v.modelo + ' (' + v.placa + ')' : '') + ':\n\n' + linhas.join('\n') +
    (num(r.valor_desconto) ? '\nDesconto: −' + brl(r.valor_desconto) : '') + '\n\n*Total: ' + brl(orc ? r.valor_total : r.valor_total_final) + '*' +
    (orc ? '\nVálido até ' + dBR(r.data_validade) + '.' + (r.condicoes_pagamento ? '\nPagamento: ' + r.condicoes_pagamento : '') + '\n\nPodemos aprovar o serviço?' : '');
  window.open(waLink(c.whatsapp || c.telefone, msg), '_blank', 'noopener');
}

/* ---------------- Pagamento ---------------- */
var FORMA_IC = { DINHEIRO: 'cash', PIX: 'pix', CARTAO_DEBITO: 'card', CARTAO_CREDITO: 'card', BOLETO: 'file', A_PRAZO: 'calendar' };
function pagamentoModal(total, onOk, ref) {
  var linhas = [], txid = pixTxid(ref);
  var venc = (function () { var d = new Date(); d.setDate(d.getDate() + 30); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); })();
  modal({
    cls: 'wide', title: 'Receber pagamento', sub: 'Escolha uma ou mais formas. O troco é calculado automaticamente.', sticky: true,
    body: '<div class="grid" style="grid-template-columns:1fr 1fr;gap:20px" id="pg"><div><div class="pay-forms">' + Object.keys(FORMA_IC).map(function (f) { return '<button data-add="' + f + '">' + ic(FORMA_IC[f]) + esc(S.d.formas[f]) + '</button>'; }).join('') + '</div><div id="pl" style="margin-top:12px"></div></div>' +
      '<div class="stack" style="gap:12px"><div class="card" style="background:var(--surface-2);box-shadow:none"><div class="card-b"><div class="pay-tot big"><span>Total</span><b>' + brl(total) + '</b></div><div class="pay-tot"><span>Recebido</span><b id="pr"></b></div><div class="pay-tot big" id="pf"></div></div></div><div id="ppix"></div></div></div>',
    foot: '<button class="btn ghost" data-close>Voltar</button><button class="btn ok lg" id="pok" data-busy-text="Registrando…" disabled>' + ic('check') + 'Confirmar recebimento</button>',
    onMount: function (el, close) {
      var falta = function () { return r2(total - linhas.reduce(function (s, l) { return s + num(l.valor); }, 0)); };
      function draw() {
        $('#pl', el).innerHTML = linhas.map(function (l, i) {
          var prazo = l.forma === 'A_PRAZO' || l.forma === 'BOLETO', cred = l.forma === 'CARTAO_CREDITO';
          return '<div class="pay-line" data-i="' + i + '"><b style="display:flex;gap:8px;align-items:center">' + ic(FORMA_IC[l.forma], 'sm') + esc(S.d.formas[l.forma]) + '</b>' +
            '<input class="inp money" data-k="valor" inputmode="decimal" value="' + n2(l.valor) + '" aria-label="Valor">' +
            (prazo || cred ? '<select class="inp" data-k="parcelas" aria-label="Parcelas">' + [1, 2, 3, 4, 5, 6, 8, 10, 12].map(function (n) { return '<option' + (n == l.parcelas ? ' selected' : '') + ' value="' + n + '">' + n + 'x</option>'; }).join('') + '</select>' : '<span></span>') +
            '<button class="iconbtn" data-rm="' + i + '" aria-label="Remover">' + ic('x', 'sm') + '</button>' +
            (prazo ? '<div class="field" style="grid-column:1/-1;flex-direction:row;align-items:center;gap:8px"><label style="white-space:nowrap">1º vencimento</label><input class="inp" type="date" data-k="venc" value="' + l.venc + '" style="max-width:180px"></div>' : '') + '</div>';
        }).join('') || '<p class="muted small" style="margin:8px 0">Toque em uma forma de pagamento acima.</p>';
        tot();
      }
      function tot() {
        var f = falta(), rec = r2(total - f);
        $('#pr', el).textContent = brl(rec);
        var temDin = linhas.some(function (l) { return l.forma === 'DINHEIRO'; });
        $('#pf', el).innerHTML = f > 0 ? '<span>Falta</span><b style="color:var(--bad)">' + brl(f) + '</b>' : f < 0 ? '<span>Troco</span><b style="color:' + (temDin ? 'var(--ok)' : 'var(--bad)') + '">' + brl(-f) + '</b>' : '<span>Tudo certo</span><b style="color:var(--ok)">' + ic('check') + '</b>';
        $('#pok', el).disabled = !(f <= 0 && (f === 0 || temDin)) || (!linhas.length && total > 0);
        var lp = linhas.filter(function (l) { return l.forma === 'PIX'; })[0], box = $('#ppix', el);
        var chave = lp ? lp.forma + '|' + num(lp.valor) : '';
        if (box.dataset.k !== chave) { box.dataset.k = chave; box.innerHTML = lp ? pixBoxHTML(num(lp.valor), txid) : ''; }
      }
      el.addEventListener('click', function (e) {
        var a = e.target.closest('[data-add]');
        if (a) { var f = falta(); linhas.push({ forma: a.dataset.add, valor: f > 0 ? f : 0, parcelas: 1, venc: venc }); draw(); var ins = $$('.pay-line .money', el); if (ins.length) { ins[ins.length - 1].focus(); ins[ins.length - 1].select(); } return; }
        var rm = e.target.closest('[data-rm]');
        if (rm) { linhas.splice(+rm.dataset.rm, 1); draw(); }
      });
      el.addEventListener('input', function (e) { var ln = e.target.closest('.pay-line'); if (!ln) return; var l = linhas[+ln.dataset.i], k = e.target.dataset.k; if (k === 'valor') { e.target.value = e.target.value.replace(/[^\d.,]/g, ''); l.valor = num(e.target.value); } tot(); });
      el.addEventListener('change', function (e) { var ln = e.target.closest('.pay-line'); if (!ln) return; var l = linhas[+ln.dataset.i], k = e.target.dataset.k; if (k === 'parcelas') l.parcelas = +e.target.value; if (k === 'venc') l.venc = e.target.value; if (k === 'valor') e.target.value = n2(l.valor); });
      $('#pok', el).onclick = function () {
        onOk(linhas.map(function (l) { return { forma_pagamento: l.forma, valor: num(l.valor), total_parcelas: l.parcelas, primeiro_vencimento: l.venc, txid: l.forma === 'PIX' ? txid : '' }; }), close, this);
      };
      if (total === 0) { $('#pok', el).disabled = false; }
      draw();
    }
  });
}
function posFinalizacao(det, troco) {
  var os = det.os, temP = det.itens.some(function (i) { return i.tipo_item === 'PRODUTO'; }), temS = det.itens.some(function (i) { return i.tipo_item === 'SERVICO'; });
  var prov = cfg('FISCAL_PROVEDOR', 'NENHUM'), fis = prov !== 'NENHUM' && pode('FISCAL', 'CRIAR');
  modal({
    title: '', body: '<div style="text-align:center;padding:10px 0 4px"><div style="width:64px;height:64px;border-radius:50%;background:var(--ok-bg);color:var(--ok);display:grid;place-items:center;margin:0 auto 14px">' + ic('check', 'lg') + '</div>' +
      '<h3 style="margin:0 0 4px;font-size:20px">' + esc(os.numero_sequencial) + ' finalizada</h3><p class="muted" style="margin:0">Total ' + brl(os.valor_total_final) + (os.status_pagamento === 'PARCIAL' ? ' · com parcelas a receber' : '') + '</p>' +
      (troco ? '<div style="margin:18px auto 0;padding:14px;border-radius:14px;background:var(--ink);color:#fff;max-width:260px"><div class="small" style="color:#d6d3d1">TROCO</div><div style="font-size:32px;font-weight:800;letter-spacing:-.03em">' + brl(troco) + '</div></div>' : '') + '</div>' + PatioMsg.caixaRevisao(os),
    foot: '<button class="btn ghost" data-close>Fechar</button>' + (fis && temS ? '<button class="btn" id="pf-nfse">' + ic('filecheck', 'sm') + 'NFS-e</button>' : '') + (fis && temP ? '<button class="btn" id="pf-nfce">' + ic('receipt', 'sm') + 'Emitir NFC-e</button>' : '') + '<button class="btn primary" id="pf-cupom" autofocus>' + ic('printer', 'sm') + 'Imprimir cupom</button>',
    onMount: function (el, close) {
      PatioMsg.ligarRevisao(el, os);
      $('#pf-cupom', el).onclick = function () { Print.cupom(det); };
      var n1 = $('#pf-nfce', el); if (n1) n1.onclick = function () { emitirFiscal(os.id_ordem_servico, 'NFCE', n1, function (d) { det.documentos = (det.documentos || []).concat([d]); n1.remove(); if (S.editing && E && E.rec.id_ordem_servico === os.id_ordem_servico) { E.docs.push(d); desenharEditor($('#view')); } }); };
      var n2b = $('#pf-nfse', el); if (n2b) n2b.onclick = function () { emitirFiscal(os.id_ordem_servico, 'NFSE', n2b, function (d) { det.documentos = (det.documentos || []).concat([d]); n2b.remove(); if (S.editing && E && E.rec.id_ordem_servico === os.id_ordem_servico) { E.docs.push(d); desenharEditor($('#view')); } }); };
    }
  });
}
function emitirFiscal(idOS, modelo, btn, ok) {
  btn.dataset.busyText = 'Transmitindo…';
  busy(btn, function () {
    return api('fiscal.emitir', { id_os: idOS, modelo: modelo }).then(function (r) {
      upsert('documentos', 'id_documento', r.documento);
      var d = r.documento;
      if (d.status === 'AUTORIZADO') toast(({ NFCE: 'NFC-e', NFE: 'NF-e', NFSE: 'NFS-e' }[modelo]) + ' autorizada' + (d.numero ? ' · nº ' + d.numero : '') + '.');
      else if (d.status === 'PROCESSANDO') toast('Documento em processamento. Consulte em instantes na tela Fiscal.');
      else toast('Documento ' + d.status.toLowerCase() + ': ' + (d.mensagem || ''), 'bad');
      if (ok) ok(d);
    });
  });
}

/* ================================================================
 * VENDA BALCÃO (PDV)
 * ================================================================ */
var PDV = { itens: [], id_cliente: '', desconto: 0, aba: 'PRD' };
VIEWS.venda = {
  perm: 'ORDENS_SERVICO',
  render: function () {
    if (!pode('ORDENS_SERVICO', 'CRIAR')) return { title: 'Venda balcão', html: vazio('lock', 'Sem permissão para vender') };
    var recebe = pode('PAGAMENTOS', 'CRIAR');
    return {
      title: 'Venda balcão',
      html: '<div class="pdv" style="margin-top:8px"><div class="stack">' +
        '<div class="inp-ic">' + ic('scan') + '<input class="inp" id="pq" style="height:52px;font-size:16px;border-radius:14px" placeholder="Bipe o código de barras ou digite o nome do produto…" autocomplete="off"></div>' +
        '<div class="toolbar" style="margin:0"><div class="tabs" id="pa"><button data-a="PRD" class="' + (PDV.aba === 'PRD' ? 'on' : '') + '">Peças e produtos</button><button data-a="SRV" class="' + (PDV.aba === 'SRV' ? 'on' : '') + '">Serviços</button></div><div class="sp"></div><span class="muted small">Enter adiciona · F2 ' + (recebe ? 'recebe' : 'manda para o caixa') + '</span></div>' +
        '<div class="prod-grid" id="pgd"></div></div>' +
        '<div class="card summary"><div class="card-h"><h3>Venda</h3><div class="sp"></div><button class="btn sm ghost" id="plimpa">' + ic('trash', 'sm') + 'Limpar</button></div><div class="card-b">' +
        '<div class="field" style="margin-bottom:8px"><label>Cliente (opcional)</label>' + comboHTML('clientes', 'pdv_cli', PDV.id_cliente, 'Consumidor final') + '</div>' +
        '<div id="pcart"></div>' +
        '<div class="sum-line" style="margin-top:8px"><span>Desconto</span><input class="inp money" id="pdesc" inputmode="decimal" data-mask="money" value="' + n2(PDV.desconto) + '"></div>' +
        '<div class="sum-total"><span>Total</span><b id="ptot"></b></div>' +
        (recebe ? '<button class="btn ok lg block" id="preceber" style="margin-top:12px">' + ic('wallet') + 'Receber <kbd style="font:600 11px var(--font);opacity:.8;margin-left:4px">F2</kbd></button>' : '') +
        '<button class="btn lg block' + (recebe ? '' : ' ok') + '" id="pmandar" style="margin-top:8px">' + ic('cash') + 'Mandar para o caixa</button><p class="hint" style="margin:8px 0 0">Outra pessoa recebe no caixa. O estoque baixa no recebimento.</p></div></div></div>' +
        '<button class="pdv-bar" id="pbar"><span>' + ic('wallet') + (recebe ? ' Receber' : ' Mandar para o caixa') + '</span><span id="pbar-t"></span></button>',
      mount: function (v) {
        S.editing = true;
        var q = $('#pq', v);
        function lista() {
          var t = q.value.trim();
          if (PDV.aba === 'SRV') return S.d.servicos.filter(function (s) { return s.status !== 'INATIVO' && matchQ(s.nome + ' ' + s.codigo, t); }).slice(0, 24).map(function (s) { return { id: s.id_servico, tipo: 'SERVICO', nome: s.nome, preco: s.valor_mao_obra, sub: s.codigo }; });
          return S.d.produtos.filter(function (p) { return p.status !== 'INATIVO' && matchQ(p.nome + ' ' + p.codigo_interno + ' ' + p.codigo_barras + ' ' + p.fabricante, t); }).slice(0, 24).map(function (p) { return { id: p.id_produto, tipo: 'PRODUTO', nome: p.nome, preco: p.preco_venda, sub: p.codigo_interno || '', nivel: nivelEstoque(p), selo: seloEstoque(p) }; });
        }
        function grade() {
          var l = lista();
          $('#pgd', v).innerHTML = l.length ? l.map(function (x) { return '<button class="prod ' + (x.nivel || '') + '" data-id="' + x.id + '" data-tipo="' + x.tipo + '"><b>' + esc(x.nome) + '</b><small>' + esc(x.sub || '') + '</small>' + (x.selo || '') + '<span class="p">' + brl(x.preco) + '</span></button>'; }).join('') : '<div class="card" style="grid-column:1/-1">' + vazio('search', 'Nada encontrado') + '</div>';
        }
        function add(id, tipo) {
          var ref = tipo === 'PRODUTO' ? by('produtos', 'id_produto', id) : by('servicos', 'id_servico', id);
          if (!ref) return;
          var ja = PDV.itens.filter(function (i) { return i.id_referencia === id; })[0];
          if (ja) ja.quantidade++; else PDV.itens.push({ tipo_item: tipo, id_referencia: id, descricao: ref.nome, quantidade: 1, valor_unitario: num(ref.preco_venda || ref.valor_mao_obra) });
          if (tipo === 'PRODUTO' && (ja ? ja.quantidade : 1) > num(ref.estoque_atual)) toast('Atenção: estoque de "' + ref.nome + '" é ' + nint(ref.estoque_atual) + '.', 'bad');
          carrinho();
        }
        function carrinho() {
          var tot = 0;
          $('#pcart', v).innerHTML = PDV.itens.length ? PDV.itens.map(function (it, i) {
            var t = r2(it.quantidade * it.valor_unitario), pe = it.tipo_item === 'PRODUTO' && by('produtos', 'id_produto', it.id_referencia); tot += t;
            return '<div class="cart-line"><div><b style="font-weight:600">' + esc(it.descricao) + '</b><div class="small muted">' + brl(it.valor_unitario) + ' cada</div>' + (pe && num(it.quantidade) > num(pe.estoque_atual) ? '<div class="small" style="color:var(--bad);font-weight:600">' + (num(pe.estoque_atual) > 0 ? 'Só tem ' + nint(pe.estoque_atual) + ' no estoque' : 'Acabou no estoque') + '</div>' : '') + '</div><b class="num" style="text-align:right">' + brl(t) + '</b>' +
              '<div class="q"><button data-q="-1" data-i="' + i + '" aria-label="Menos">−</button><span>' + n2(it.quantidade).replace(',00', '') + '</span><button data-q="1" data-i="' + i + '" aria-label="Mais">+</button></div><button class="btn sm ghost" data-del="' + i + '" style="justify-self:end">' + ic('trash', 'sm') + '</button></div>';
          }).join('') : '<div class="empty" style="padding:24px 8px"><div class="ic">' + ic('zap', 'lg') + '</div><b>Carrinho vazio</b><span>Toque nos produtos ou bipe o código.</span></div>';
          PDV.desconto = num($('#pdesc', v).value);
          PDV.total = r2(tot - PDV.desconto);
          $('#ptot', v).textContent = brl(PDV.total);
          if (recebe) $('#preceber', v).disabled = !PDV.itens.length || PDV.total < 0;
          $('#pmandar', v).disabled = !PDV.itens.length || PDV.total <= 0;
          $('#pbar', v).classList.toggle('on', PDV.itens.length > 0); $('#pbar-t', v).textContent = brl(PDV.total) + ' · ' + PDV.itens.length + ' ite' + (PDV.itens.length > 1 ? 'ns' : 'm');
        }
        PDV.atualizar = function () { if (v.isConnected) { grade(); carrinho(); } }; // estoque mudou em outro computador
        q.addEventListener('input', grade);
        q.addEventListener('keydown', function (e) {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          var t = q.value.trim(); if (!t) return;
          var exato = S.d.produtos.filter(function (p) { return p.status !== 'INATIVO' && (String(p.codigo_barras) === t || String(p.codigo_interno).toUpperCase() === t.toUpperCase()); })[0];
          if (exato) { add(exato.id_produto, 'PRODUTO'); q.value = ''; grade(); return; }
          var l = lista(); if (l.length === 1) { add(l[0].id, l[0].tipo); q.value = ''; grade(); } else if (!l.length) toast('Código não encontrado.', 'bad');
        });
        $('#pa', v).onclick = function (e) { var b = e.target.closest('button'); if (!b) return; PDV.aba = b.dataset.a; $$('#pa button', v).forEach(function (x) { x.classList.toggle('on', x === b); }); grade(); };
        $('#pgd', v).onclick = function (e) { var b = e.target.closest('.prod'); if (b) { add(b.dataset.id, b.dataset.tipo); q.focus(); } };
        $('#pcart', v).onclick = function (e) {
          var b = e.target.closest('[data-q]'); if (b) { var it = PDV.itens[+b.dataset.i]; it.quantidade = Math.max(1, it.quantidade + (+b.dataset.q)); carrinho(); return; }
          var d = e.target.closest('[data-del]'); if (d) { PDV.itens.splice(+d.dataset.del, 1); carrinho(); }
        };
        $('#pdesc', v).addEventListener('input', carrinho);
        v.addEventListener('pick', function (e) { if (e.target.dataset.src === 'clientes') PDV.id_cliente = e.detail.id; });
        $('#plimpa', v).onclick = async function () { if (PDV.itens.length && !await certeza('Limpar a venda?', ['Tudo o que está no carrinho sai da tela.', 'Nada é vendido e o estoque não muda.'], 'Limpar')) return; PDV.itens = []; PDV.desconto = 0; PDV.id_cliente = ''; render(); };
        function receber() {
          if (!PDV.itens.length) return;
          PDV.id_cliente = $('[name=pdv_cli]', v).value;
          pagamentoModal(PDV.total, function (pags, close, okBtn) {
            return busy(okBtn, function () {
              return api('venda.rapida', { id_cliente: PDV.id_cliente, itens: PDV.itens, valor_desconto: PDV.desconto, pagamentos: pags }).then(function (x) {
                close(); PDV.itens = []; PDV.desconto = 0; PDV.id_cliente = '';
                upsert('ordens', 'id_ordem_servico', x.os);
                x.detalhe.itens.forEach(function (i) { var p = i.tipo_item === 'PRODUTO' && by('produtos', 'id_produto', i.id_referencia); if (p) p.estoque_atual = num(p.estoque_atual) - num(i.quantidade); });
                render(); recarregar(true);
                posFinalizacao(x.detalhe, x.troco);
              });
            });
          }, 'VD' + Date.now().toString(36).toUpperCase());
        }
        function mandar() {
          if (!PDV.itens.length) return;
          PDV.id_cliente = $('[name=pdv_cli]', v).value;
          busy($('#pmandar', v), function () {
            return api('venda.enviar', { id_cliente: PDV.id_cliente, itens: PDV.itens, valor_desconto: PDV.desconto }).then(function (x) {
              PDV.itens = []; PDV.desconto = 0; PDV.id_cliente = '';
              upsert('ordens', 'id_ordem_servico', x.os); render(); recarregar(true).catch(function () { });
              toast(x.os.numero_sequencial + ' enviada ao caixa.');
            });
          });
        }
        $('#pmandar', v).onclick = mandar; if (recebe) $('#preceber', v).onclick = receber; $('#pbar', v).onclick = recebe ? receber : mandar;
        var f2 = function (e) { if (e.key === 'F2' && location.hash === '#/venda' && !modais.length) { e.preventDefault(); (recebe ? receber : mandar)(); } };
        document.addEventListener('keydown', f2);
        window.addEventListener('hashchange', function rm() { document.removeEventListener('keydown', f2); window.removeEventListener('hashchange', rm); });
        grade(); carrinho();
        if (window.innerWidth > 720) q.focus();
      }
    };
  }
};

/* =====================================================================
   Parte 5a: CAIXA — abrir, receber (dar baixa), suprimento/sangria, fechar
   ===================================================================== */
VIEWS.caixa = {
  perm: 'PAGAMENTOS',
  render: function () {
    var ca = S.d.caixa_aberto, podeMov = pode('PAGAMENTOS', 'CRIAR');
    var hist = (S.d.caixas || []).filter(function (c) { return c.status === 'FECHADO'; }).slice().reverse().slice(0, 15);
    var tabHist = hist.length ? '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Fechamentos anteriores</h3></div><div class="card-b" style="padding:0;margin-top:10px">' + tabelaHTML([
      { h: 'Caixa', f: function (c) { return '<span class="strong">' + esc(c.numero) + '</span><span class="sub">' + dhBR(c.aberto_em) + ' → ' + dhBR(c.fechado_em) + '</span>'; }, first: true },
      { h: 'Responsável', f: function (c) { return esc(c.aberto_por) + (c.fechado_por && c.fechado_por !== c.aberto_por ? ' / ' + esc(c.fechado_por) : ''); }, hideM: true },
      { h: 'Recebido', cls: 'r', f: function (c) { var r = jsonSeguro(c.resumo_json); return '<b class="num">' + brl(r.total_recebido) + '</b>'; }, l: 'Recebido' },
      { h: 'Diferença', cls: 'r', f: function (c) { var d = num(c.diferenca); return '<span class="pill ' + (d === 0 ? 'ok' : 'bad') + ' plain">' + (d > 0 ? '+' : '') + brl(d) + '</span>'; }, pos: true },
      { h: '', cls: 'r', f: function (c) { return '<button class="iconbtn" data-act="cx-imprimir" data-id="' + c.id_caixa + '" title="Imprimir fechamento" aria-label="Imprimir fechamento">' + ic('printer', 'sm') + '</button>'; } }
    ], hist) + '</div></div>' : '';

    if (!ca) {
      return {
        title: 'Caixa',
        html: '<div class="card" style="max-width:520px;margin:24px auto 0;text-align:center"><div class="card-b" style="padding:32px 28px">' +
          '<div style="width:64px;height:64px;border-radius:18px;background:var(--neutral-bg);display:grid;place-items:center;margin:0 auto 14px">' + ic('lock', 'lg') + '</div>' +
          '<h2 style="margin:0 0 6px;letter-spacing:-.02em">Caixa fechado</h2><p class="muted" style="margin:0 0 20px">Abra o caixa para começar o dia: informe quanto dinheiro tem na gaveta para troco.</p>' +
          (podeMov ? '<div class="field" style="text-align:left;max-width:260px;margin:0 auto 14px"><label for="cx-si">Dinheiro inicial (troco)</label><input class="inp money" id="cx-si" inputmode="decimal" data-mask="money" value="0,00" style="height:48px;font-size:20px;font-weight:700"></div>' +
            '<button class="btn primary lg" id="cx-abrir" data-busy-text="Abrindo…">' + ic('check') + 'Abrir caixa</button>' : '<p class="muted">Você não tem permissão para abrir o caixa.</p>') +
          '</div></div>' + tabHist,
        mount: function (v) {
          var b = $('#cx-abrir', v);
          if (b) b.onclick = function () { busy(b, function () { return api('caixa.abrir', { saldo_inicial: num($('#cx-si', v).value) }).then(function (r) { toast('Caixa ' + r.caixa.numero + ' aberto.'); return recarregar(); }); }); };
        }
      };
    }

    var cx = ca.caixa, rs = ca.resumo, pf = rs.por_forma || {};
    var cartoes = (pf.CARTAO_CREDITO || 0) + (pf.CARTAO_DEBITO || 0);
    var aba = S.f.cx_aba || 'OS';
    var osAbertas = S.d.ordens.filter(function (o) { return ['ABERTA', 'EM_EXECUCAO', 'AGUARDANDO_PECA', 'PRONTA'].indexOf(o.status) >= 0 && num(o.valor_total_final) > 0; }), ordemCx = function (o) { return o.tipo === 'VENDA' ? 0 : o.status === 'PRONTA' ? 1 : 2; };
    osAbertas.sort(function (a, b) { return ordemCx(a) - ordemCx(b) || String(a.data_entrada).localeCompare(String(b.data_entrada)); });
    var parcelas = S.d.pagamentos.filter(function (p) { return p.status === 'PENDENTE'; }).sort(function (a, b) { return String(a.data_vencimento).localeCompare(String(b.data_vencimento)); });
    var receber = aba === 'OS'
      ? (osAbertas.length ? '<div class="alist">' + osAbertas.map(function (o) {
        var c = cliente(o.id_cliente) || {}, v = veiculo(o.id_veiculo) || {};
        var vd = o.tipo === 'VENDA';
        return '<div class="a">' + (vd ? '<div class="ic" style="background:var(--accent-soft);color:var(--accent)">' + ic('zap', 'sm') + '</div>' : plate(v.placa)) + '<div class="tx" data-act="row" data-kind="os" data-id="' + o.id_ordem_servico + '" style="cursor:pointer"><b>' + esc(o.numero_sequencial) + ' · ' + esc(c.nome_razao || '') + '</b><small>' + (vd ? 'Venda balcão · ' + esc(o.id_atendente || '') + ' · ' + dhBR(o.data_entrada).slice(-5) : esc([v.marca, v.modelo].filter(Boolean).join(' ')) + ' · ' + (ST_OS[o.status] || ['', o.status])[1]) + '</small></div><b class="num">' + brl(o.valor_total_final) + '</b>' +
          (podeMov ? '<button class="btn sm ok" data-act="cx-receber-os" data-id="' + o.id_ordem_servico + '">Receber</button>' : '') + '</div>';
      }).join('') + '</div>' : vazio('check', 'Nada para receber', '<span>As vendas mandadas para o caixa e as OS da oficina aparecem aqui sozinhas.</span>'))
      : (parcelas.length ? '<div class="alist">' + parcelas.map(function (p) {
        var g = PatioReceber.origem(p), venc = stPag(p) === 'VENCIDO';
        return '<div class="a"><div class="ic" style="background:' + (venc ? 'var(--bad-bg);color:var(--bad)' : 'var(--neutral-bg)') + '">' + ic('calendar', 'sm') + '</div><div class="tx"><b>' + esc(g.nome) + '</b><small>' + esc(g.ref) + ' · ' + (venc ? '<span style="color:var(--bad);font-weight:600">venceu ' + dBR(p.data_vencimento) + '</span>' : 'vence ' + dBR(p.data_vencimento)) + '</small></div><b class="num">' + brl(p.valor_parcela) + '</b>' +
          (podeMov ? '<button class="btn sm ok" data-act="baixar" data-id="' + p.id_pagamento + '">Receber</button>' : '') + '</div>';
      }).join('') + '</div>' : vazio('wallet', 'Nenhuma parcela pendente'));

    var movs = rs.pagamentos.map(function (p) {
      var g = PatioReceber.origem(p), f = p.forma_recebimento || p.forma_pagamento;
      return { t: p.criado_em && p.data_pagamento === String(p.criado_em).slice(0, 10) ? p.criado_em : p.data_pagamento, ic: FORMA_IC[f] || 'cash', titulo: (S.d.formas[f] || f) + ' · ' + g.curto, sub: g.c.nome_razao || '', v: num(p.valor_parcela), cor: 'var(--ok)' };
    }).concat(rs.movimentos.map(function (m) {
      return { t: m.data_hora, ic: m.tipo === 'SANGRIA' ? 'up' : 'dn', titulo: m.tipo === 'SANGRIA' ? 'Sangria (retirada)' : 'Suprimento (reforço)', sub: (m.motivo || '') + ' · ' + m.usuario, v: m.tipo === 'SANGRIA' ? -num(m.valor) : num(m.valor), cor: m.tipo === 'SANGRIA' ? 'var(--bad)' : 'var(--info)' };
    })).sort(function (a, b) { return String(b.t).localeCompare(String(a.t)); });

    return {
      title: 'Caixa',
      html: '<div class="page-intro"><div><h2>Caixa ' + esc(cx.numero) + ' <span class="pill ok">Aberto</span></h2><p>Aberto em ' + dhBR(cx.aberto_em) + ' por ' + esc(cx.aberto_por) + ' · troco inicial ' + brl(cx.saldo_inicial) + '</p></div><div class="sp"></div>' +
        (podeMov ? '<div class="btn-row"><a class="btn" href="#/venda">' + ic('zap', 'sm') + 'Venda balcão</a><button class="btn" data-act="cx-mov" data-t="SUPRIMENTO">' + ic('dn', 'sm') + 'Suprimento</button><button class="btn" data-act="cx-mov" data-t="SANGRIA">' + ic('up', 'sm') + 'Sangria</button><button class="btn dark" data-act="cx-fechar">' + ic('lock', 'sm') + 'Fechar caixa</button></div>' : '') + '</div>' +
        '<div class="grid g-kpi"><div class="card kpi hero"><div class="lbl"><span class="ic">' + ic('cash', 'sm') + '</span>Dinheiro na gaveta</div><div class="val">' + brl(rs.esperado_dinheiro) + '</div><div class="sub">troco ' + brl(cx.saldo_inicial) + ' + vendas ' + brl(pf.DINHEIRO || 0) + (rs.suprimentos ? ' + supr. ' + brl(rs.suprimentos) : '') + (rs.sangrias ? ' − sangria ' + brl(rs.sangrias) : '') + '</div></div>' +
        '<div class="card kpi"><div class="lbl"><span class="ic">' + ic('trend', 'sm') + '</span>Total recebido</div><div class="val">' + brl(rs.total_recebido) + '</div><div class="sub">' + rs.qtd_recebimentos + ' recebimento(s)</div></div>' +
        '<div class="card kpi"><div class="lbl"><span class="ic">' + ic('pix', 'sm') + '</span>Pix</div><div class="val">' + brl(pf.PIX || 0) + '</div><div class="sub">confira no app do banco</div></div>' +
        '<div class="card kpi"><div class="lbl"><span class="ic">' + ic('card', 'sm') + '</span>Cartões</div><div class="val">' + brl(cartoes) + '</div><div class="sub">débito ' + brl(pf.CARTAO_DEBITO || 0) + ' · crédito ' + brl(pf.CARTAO_CREDITO || 0) + '</div></div></div>' +
        '<div class="grid g-2" style="margin-top:16px"><div class="card"><div class="card-h"><h3>Receber agora</h3><div class="sp"></div><div class="tabs" id="cxa"><button data-a="OS" class="' + (aba === 'OS' ? 'on' : '') + '">Vendas e OS <span class="n">' + osAbertas.length + '</span></button><button data-a="PARC" class="' + (aba === 'PARC' ? 'on' : '') + '">Parcelas <span class="n">' + parcelas.length + '</span></button></div></div><div class="card-b">' + receber + '</div></div>' +
        '<div class="card"><div class="card-h"><h3>Movimentos deste caixa</h3></div><div class="card-b">' + (movs.length ? '<div class="alist">' + movs.slice(0, 40).map(function (m) { return '<div class="a"><div class="ic" style="background:var(--neutral-bg);color:' + m.cor + '">' + ic(m.ic, 'sm') + '</div><div class="tx"><b>' + esc(m.titulo) + '</b><small>' + esc(m.sub) + ' · ' + dhBR(m.t).slice(-5) + '</small></div><b class="num" style="color:' + m.cor + '">' + (m.v < 0 ? '− ' : '') + brl(Math.abs(m.v)) + '</b></div>'; }).join('') + '</div>' : vazio('receipt', 'Nenhum movimento ainda')) + '</div></div></div>' + tabHist,
      mount: function (v) { $('#cxa', v).onclick = function (e) { var b = e.target.closest('button'); if (b) { S.f.cx_aba = b.dataset.a; render(); } }; }
    };
  }
};
function jsonSeguro(s) { try { return JSON.parse(s || '{}') || {}; } catch (e) { return {}; } }

ACT['cx-receber-os'] = function (d) {
  var o = by('ordens', 'id_ordem_servico', d.id);
  if (!o) return;
  pagamentoModal(num(o.valor_total_final), function (pags, close, okBtn) {
    return busy(okBtn, function () {
      return api('os.finalizar', { id: o.id_ordem_servico, pagamentos: pags }).then(function (x) {
        close(); upsert('ordens', 'id_ordem_servico', x.os);
        recarregar(); posFinalizacao(x.detalhe, x.troco);
      });
    });
  }, o.numero_sequencial);
};
ACT['cx-mov'] = function (d) {
  var sang = d.t === 'SANGRIA';
  modal({
    title: sang ? 'Sangria (retirada de dinheiro)' : 'Suprimento (reforço de troco)',
    sub: 'Dinheiro na gaveta agora: <b>' + brl(S.d.caixa_aberto.resumo.esperado_dinheiro) + '</b>',
    body: '<div class="form-grid"><div class="field c3"><label>Valor</label><input class="inp money" id="mv-v" inputmode="decimal" data-mask="money" autofocus></div><div class="field c6"><label>Motivo' + (sang ? ' <span class="req">*</span>' : '') + '</label><input class="inp" id="mv-m" placeholder="' + (sang ? 'Ex.: depósito no banco, pagamento de fornecedor' : 'Ex.: troco extra') + '"></div></div>',
    foot: '<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="mv-ok">' + ic('check') + 'Confirmar</button>',
    onMount: function (el, close) {
      $('#mv-ok', el).onclick = function () {
        var bt = this, val = num($('#mv-v', el).value), tem = num(S.d.caixa_aberto.resumo.esperado_dinheiro);
        (sang && val > 0 && val <= tem && $('#mv-m', el).value.trim() ? certeza('Retirar ' + brl(val) + ' do caixa?', ['A gaveta passa de ' + brl(tem) + ' para <b>' + brl(tem - val) + '</b>.', 'Não dá para apagar depois. Se errar, lance um suprimento para devolver.'], 'Retirar') : Promise.resolve(true)).then(function (ok) { if (ok) busy(bt, function () { return api('caixa.movimentar', { tipo: d.t, valor: num($('#mv-v', el).value), motivo: $('#mv-m', el).value }).then(function () { close(); toast(sang ? 'Sangria registrada.' : 'Suprimento registrado.'); return recarregar(); }); }); });
      };
    }
  });
};
ACT['cx-fechar'] = function () {
  var ca = S.d.caixa_aberto, rs = ca.resumo, pf = rs.por_forma;
  var linhas = Object.keys(pf).map(function (f) { return '<div class="pay-tot"><span>' + esc(S.d.formas[f] || f) + '</span><b>' + brl(pf[f]) + '</b></div>'; }).join('') || '<p class="muted small">Nenhum recebimento.</p>';
  modal({
    cls: 'wide', title: 'Fechar caixa ' + ca.caixa.numero, sub: 'Conte o dinheiro da gaveta e informe o valor. As outras formas confira no app do banco e na maquininha.',
    body: '<div class="grid" style="grid-template-columns:1fr 1fr;gap:18px"><div class="card" style="box-shadow:none;background:var(--surface-2)"><div class="card-b"><div class="small muted" style="font-weight:700;margin-bottom:6px">RECEBIDO NESTE CAIXA</div>' + linhas +
      '<div class="pay-tot big" style="border-top:1px dashed var(--line-strong);margin-top:6px;padding-top:10px"><span>Total</span><b>' + brl(rs.total_recebido) + '</b></div></div></div>' +
      '<div><div class="pay-tot"><span>Troco inicial</span><b>' + brl(ca.caixa.saldo_inicial) + '</b></div><div class="pay-tot"><span>+ Dinheiro recebido</span><b>' + brl(pf.DINHEIRO || 0) + '</b></div>' +
      (rs.suprimentos ? '<div class="pay-tot"><span>+ Suprimentos</span><b>' + brl(rs.suprimentos) + '</b></div>' : '') + (rs.sangrias ? '<div class="pay-tot"><span>− Sangrias</span><b>' + brl(rs.sangrias) + '</b></div>' : '') +
      '<div class="pay-tot big"><span>Esperado na gaveta</span><b>' + brl(rs.esperado_dinheiro) + '</b></div>' +
      '<div class="field" style="margin-top:12px"><label for="fc-c">Dinheiro contado</label><input class="inp money" id="fc-c" inputmode="decimal" data-mask="money" autofocus style="height:48px;font-size:20px;font-weight:700"></div>' +
      '<div class="pay-tot big" id="fc-d" style="margin-top:8px"></div>' +
      '<div class="field" style="margin-top:8px"><label for="fc-o">Observação</label><textarea class="inp" id="fc-o" rows="2" placeholder="Obrigatória se houver diferença"></textarea></div></div></div>',
    foot: '<button class="btn ghost" data-close>Voltar</button><button class="btn dark" id="fc-ok">' + ic('lock', 'sm') + 'Fechar caixa</button>',
    onMount: function (el, close) {
      var c = $('#fc-c', el), dv = $('#fc-d', el);
      var calc = function () { if (c.value === '') { dv.innerHTML = ''; return; } var d = r2(num(c.value) - rs.esperado_dinheiro); dv.innerHTML = '<span>' + (d === 0 ? 'Confere' : d > 0 ? 'Sobra' : 'Falta') + '</span><b style="color:' + (d === 0 ? 'var(--ok)' : 'var(--bad)') + '">' + (d === 0 ? ic('check') : brl(Math.abs(d))) + '</b>'; };
      c.addEventListener('input', calc);
      $('#fc-ok', el).onclick = function () {
        if (c.value === '') { c.classList.add('invalid'); return toast('Informe o dinheiro contado.', 'bad'); }
        var bt = this, dif = r2(num(c.value) - rs.esperado_dinheiro);
        certeza('Fechar o caixa?', ['Dinheiro contado: <b>' + brl(num(c.value)) + '</b>.' + (dif ? ' ' + (dif > 0 ? 'Sobra ' : '<b>Falta</b> ') + brl(Math.abs(dif)) + '.' : ' Confere com o esperado.'), '<b>Um caixa fechado não abre de novo.</b> Para receber depois disso, abra outro.'], 'Fechar caixa').then(function (ok) { if (ok) busy(bt, function () {
          return api('caixa.fechar', { contado_dinheiro: num(c.value), observacao: $('#fc-o', el).value }).then(function (r) {
            close(); toast('Caixa ' + r.caixa.numero + ' fechado.');
            upsert('caixas', 'id_caixa', r.caixa);
            Print.fechamento(r.caixa, r.resumo);
            return recarregar();
          });
        }); });
      };
    }
  });
};
ACT['cx-imprimir'] = function (d, el) {
  busy(el, function () { return api('caixa.obter', { id: d.id }).then(function (r) { Print.fechamento(r.caixa, r.resumo); }); });
};

/* =====================================================================
   Parte 5: configurações, usuários e permissões
   ===================================================================== */
var ABAS_CFG = [
  ['empresa', 'Empresa', 'home'], ['usuarios', 'Funcionários', 'users'], ['documentos', 'Orçamentos e impressos', 'file'], ['mensagens', 'Mensagens', 'chat'], ['impressao', 'Impressora', 'printer'],
  ['aparencia', 'Aparência', 'sliders'], ['pix', 'Pix e caixa', 'pix'], ['fiscal', 'Fiscal', 'receipt'], ['permissoes', 'Permissões', 'shield']
];
var CFG_CAMPOS = {
  empresa: [
    { k: 'EMPRESA_NOME_FANTASIA', l: 'Nome fantasia', c: 'c3', req: 1 }, { k: 'EMPRESA_RAZAO_SOCIAL', l: 'Razão social', c: 'c3' },
    { k: 'EMPRESA_CNPJ', l: 'CNPJ', t: 'doc', c: 'c2' }, { k: 'EMPRESA_IE', l: 'Inscrição estadual', c: 'c2' }, { k: 'EMPRESA_IM', l: 'Inscrição municipal', c: 'c2' },
    { k: 'EMPRESA_TELEFONE', l: 'Telefone', c: 'c2' }, { k: 'EMPRESA_WHATSAPP', l: 'WhatsApp', t: 'fone', c: 'c2' }, { k: 'EMPRESA_EMAIL', l: 'E-mail', t: 'email', c: 'c2' },
    { k: 'EMPRESA_ENDERECO', l: 'Endereço', c: 'c4' }, { k: 'EMPRESA_CIDADE_UF', l: 'Cidade / UF', c: 'c2', ph: 'Ex.: Cuiabá / MT' },
    { k: 'EMPRESA_HORARIO', l: 'Horário de atendimento', c: 'c4' }, { k: 'EMPRESA_CODIGO_IBGE', l: 'Código IBGE do município', c: 'c2', hint: '7 números. Procure por “código IBGE” e o nome da cidade.' }
  ],
  documentos: [
    { k: 'ORCAMENTO_VALIDADE_DIAS', l: 'Validade padrão do orçamento (dias)', t: 'int', c: 'c3' },
    { k: 'VENDA_DESCONTO_MAX', l: 'Desconto máximo da equipe (%)', t: 'num', c: 'c3', hint: 'Em branco: sem limite. Administrador e gerente não têm limite.' },
    { k: 'PDF_TERMOS_CONDICOES', l: 'Termos e garantia (sai no orçamento, OS e cupom)', t: 'textarea', c: 'c6', rows: 3 },
    { k: 'PDF_RODAPE_TEXTO', l: 'Mensagem de rodapé', c: 'c6' }
  ],
  mensagens: [
    { k: 'MSG_ANIVERSARIO', l: 'Mensagem de aniversário', t: 'textarea', c: 'c6', rows: 4, max: 700, hint: 'O app troca {nome} pelo nome do cliente e {oficina} pelo nome da oficina. Em branco, usa o texto de exemplo.' },
    { k: 'MSG_REVISAO', l: 'Lembrete de revisão', t: 'textarea', c: 'c6', rows: 4, max: 700, hint: 'Aqui também valem {carro}, {placa}, {data} e {situacao}, que vira “venceu em” ou “vence em” com a data.' },
    { k: 'MSG_REVISAO_DIAS', l: 'Avisar da revisão quantos dias antes?', t: 'int', c: 'c3', max: 2, ph: '7' }
  ],
  impressao: [
    { k: 'IMPRESSAO_LARGURA_CUPOM', l: 'Largura da bobina', t: 'seg', opts: [['80', '80 mm'], ['58', '58 mm']], c: 'c3' },
    { k: 'IMPRESSAO_VIAS', l: 'Vias do cupom', t: 'select', opts: [['1', '1 via'], ['2', '2 vias (cliente + oficina)']], c: 'c3' }
  ],
  pix: [
    { k: 'PIX_TIPO_CHAVE', l: 'Tipo da chave Pix', t: 'select', opts: [['CNPJ', 'CNPJ'], ['CPF', 'CPF'], ['TELEFONE', 'Celular'], ['EMAIL', 'E-mail'], ['ALEATORIA', 'Chave aleatória']], c: 'c2' },
    { k: 'PIX_CHAVE', l: 'Chave Pix', c: 'c4', hint: 'A mesma cadastrada no seu banco. O dinheiro cai direto na conta da oficina.' },
    { k: 'PIX_NOME', l: 'Nome do recebedor', c: 'c3', max: 25, hint: 'Até 25 letras, sem acentos (aparece no app do cliente).' },
    { k: 'PIX_CIDADE', l: 'Cidade', c: 'c3', max: 15, ph: 'Ex.: CUIABA', hint: 'Até 15 letras.' },
    { k: 'CAIXA_OBRIGATORIO', l: 'Exigir caixa aberto para receber', t: 'seg', opts: [['NAO', 'Não'], ['SIM', 'Sim']], c: 'c6', hint: 'Com “Sim”, ninguém recebe pagamento sem abrir o caixa (melhor controle do dinheiro).' }
  ],
  aparencia: [
    { k: 'TEMA_COR_SECUNDARIA', l: 'Cor de destaque', t: 'color', c: 'c3' }, { k: 'TEMA_COR_PRIMARIA', l: 'Cor principal (menu)', t: 'color', c: 'c3' }
  ],
  fiscal: [
    { k: 'FISCAL_PROVEDOR', l: 'Provedor de emissão', t: 'select', opts: [['NENHUM', 'Desativado — somente cupom não fiscal'], ['SIMULACAO', 'Simulação (treinamento, sem valor fiscal)'], ['FOCUS_NFE', 'Focus NFe (API)']], c: 'c3' },
    { k: 'FISCAL_AMBIENTE', l: 'Ambiente', t: 'seg', opts: [['HOMOLOGACAO', 'Homologação'], ['PRODUCAO', 'Produção']], c: 'c3' },
    { k: 'FISCAL_TOKEN', l: 'Token da API', t: 'password', c: 'c6', hint: 'Guardado protegido no servidor, nunca na planilha. Deixe em branco para manter o atual.' },
    { k: 'FISCAL_REGIME', l: 'Regime tributário', t: 'select', opts: [['1', 'Simples Nacional'], ['2', 'Simples — excesso de sublimite'], ['3', 'Regime normal'], ['4', 'MEI']], c: 'c2' },
    { k: 'FISCAL_CFOP_PADRAO', l: 'CFOP padrão (peças)', c: 'c2' }, { k: 'FISCAL_CSOSN_PADRAO', l: 'CSOSN padrão', c: 'c2' },
    { k: 'FISCAL_COD_SERVICO_PADRAO', l: 'Item de serviço padrão (LC 116)', c: 'c3' }, { k: 'FISCAL_ALIQUOTA_ISS', l: 'Alíquota ISS (%)', c: 'c3' }
  ]
};
VIEWS.config = {
  perm: 'CONFIGURACOES',
  render: function (a) {
    var aba = a[0] || S.f.cfg_aba || 'empresa';
    S.f.cfg_aba = aba;
    var abas = ABAS_CFG.filter(function (x) { return x[0] !== 'usuarios' && x[0] !== 'permissoes' || (x[0] === 'usuarios' ? pode('USUARIOS', 'LER') : pode('USUARIOS', 'APROVAR')); });
    var ed = pode('CONFIGURACOES', 'ATUALIZAR');
    CFG_CAMPOS.mensagens[0].ph = PatioMsg.TEXTO.ANIVERSARIO; CFG_CAMPOS.mensagens[1].ph = PatioMsg.TEXTO.REVISAO;
    var corpo = '';
    if (CFG_CAMPOS[aba]) {
      var extra = '';
      if (aba === 'fiscal') extra = '<div class="banner info" style="margin-bottom:18px">' + ic('info') + '<div class="tx"><b>Como funciona a emissão</b>Peças vendidas → <b>NFC-e</b> (SEFAZ do seu estado); mão de obra → <b>NFS-e</b> (prefeitura). O sistema envia os dados a um provedor de API fiscal, que assina com o seu certificado A1 e transmite. Passos: (1) contrate o provedor e cadastre a empresa e o certificado nele; (2) peça à SEFAZ o CSC da NFC-e e cadastre no provedor; (3) preencha NCM/CFOP/CSOSN nos produtos; (4) teste em <b>Homologação</b> e só então mude para Produção. Confirme CFOP, CSOSN e as novas regras de IBS/CBS com o seu contador.' + (cfg('FISCAL_TOKEN_DEFINIDO') ? '<div style="margin-top:6px">' + pill({ x: ['ok', 'Token configurado'] }, 'x') + '</div>' : '') + '</div></div>';
      if (aba === 'pix') extra = '<div class="banner info" style="margin-bottom:18px">' + ic('pix') + '<div class="tx"><b>Pix com QR Code no padrão do Banco Central (BR Code)</b>Ao receber em Pix, o sistema mostra um QR com o valor e a identificação da OS já preenchidos, e o “copia e cola”. O cliente paga pelo app do banco e o dinheiro cai na sua conta; o atendente confere o crédito e confirma. Para confirmação automática, no futuro, dá para ligar a API Pix do seu banco (Pix Cobrança).' + (cfg('PIX_CHAVE') ? '<div style="margin-top:10px">' + qrSVG(pixPayload(1, 'TESTE'), 120) + '<div class="small muted">QR de teste de R$ 1,00 — leia com o app do banco e confira o recebedor (não precisa pagar).</div></div>' : '') + '</div></div>';
      if (aba === 'impressao') extra = '<div class="banner info" style="margin-bottom:18px">' + ic('printer') + '<div class="tx"><b>Impressora térmica</b>Instale o driver da impressora (Elgin, Bematech, Epson, Daruma…) e defina-a como padrão. Na janela de impressão, escolha o papel da bobina, margens “Nenhuma” e desative cabeçalhos e rodapés do navegador.</div></div>';
      corpo = '<div class="card"><div class="card-b">' + extra + formHTML(CFG_CAMPOS[aba], S.d.config) + '</div>' +
        (ed ? '<div class="m-f" style="border-radius:0 0 var(--r-lg) var(--r-lg)">' + (aba === 'impressao' ? '<button class="btn" id="cteste">' + ic('printer', 'sm') + 'Imprimir teste</button>' : '') + (aba === 'aparencia' ? '<button class="btn ghost" id="creset">Restaurar cores</button>' : '') + '<span class="sp"></span><button class="btn primary" id="csalvar">' + ic('check') + 'Salvar</button></div>' : '') + '</div>';
      if (aba === 'aparencia') corpo += '<div class="grid g-2" style="margin-top:16px;grid-template-columns:1fr 1.4fr">' +
        '<div class="card"><div class="card-h"><h3>Logo</h3></div><div class="card-b"><div class="img-drop" style="height:160px">' + (S.marca && S.marca.logo ? '<img src="' + S.marca.logo + '" alt="Logo atual">' : '<span class="muted small">Sem logo — usando as iniciais</span>') + '</div>' +
        '<p class="small muted" style="margin:10px 0">Aparece no menu, na tela de login e nos impressos (orçamento, OS e cupom). Use PNG com fundo transparente, de preferência quadrado.</p>' +
        (ed ? '<div class="btn-row"><label class="btn primary sm" style="cursor:pointer">' + ic('plus', 'sm') + 'Escolher logo<input type="file" accept="image/png,image/jpeg,image/webp" id="up-logo" hidden></label>' + (S.marca && S.marca.logo ? '<button class="btn sm ghost danger" data-rm-img="LOGO">Remover</button>' : '') + '</div>' : '') + '</div></div>' +
        '<div class="card"><div class="card-h"><h3>Imagem de fundo do login</h3></div><div class="card-b"><div class="img-drop" style="height:160px">' + (S.marca && S.marca.fundo ? '<img class="cover" src="' + S.marca.fundo + '" alt="Fundo atual">' : '<span class="muted small">Sem imagem — usando o fundo padrão</span>') + '</div>' +
        '<p class="small muted" style="margin:10px 0">Uma foto da oficina, da fachada ou da equipe. Imagens na horizontal ficam melhores; o sistema reduz o tamanho sozinho e escurece a parte de baixo para o texto ficar legível.</p>' +
        (ed ? '<div class="btn-row"><label class="btn primary sm" style="cursor:pointer">' + ic('plus', 'sm') + 'Escolher imagem<input type="file" accept="image/png,image/jpeg,image/webp" id="up-fundo" hidden></label>' + (S.marca && S.marca.fundo ? '<button class="btn sm ghost danger" data-rm-img="FUNDO">Remover</button>' : '') + '</div>' : '') + '</div></div></div>';
      if (aba === 'aparencia') corpo += '<div class="card" style="margin-top:16px"><div class="card-b" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><div style="flex:1;min-width:220px"><b>Modo escuro</b><div class="muted small">Preferência deste aparelho.</div></div><div class="seg"><label><input type="radio" name="modo" value="light"' + (LS.get('tema', 'light') === 'light' ? ' checked' : '') + '><span>Claro</span></label><label><input type="radio" name="modo" value="dark"' + (LS.get('tema', 'light') === 'dark' ? ' checked' : '') + '><span>Escuro</span></label></div></div></div>';
      if (aba === 'documentos' && S.demo) corpo += '<div class="card" style="margin-top:16px"><div class="card-b" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><div style="flex:1"><b>Dados da demonstração</b><div class="muted small">Apaga tudo o que você fez e recria os dados de exemplo.</div></div><button class="btn danger" id="dreset">Restaurar demonstração</button></div></div>';
    } else if (aba === 'usuarios') {
      corpo = '<div class="toolbar" style="margin-top:0"><div class="sp"></div>' + (S.d.codigo_oficina ? '<button class="btn" data-act="convite">' + ic('chat', 'sm') + 'Código da oficina: <b>' + esc(S.d.codigo_oficina) + '</b></button>' : '') + (pode('USUARIOS', 'CRIAR') ? '<button class="btn primary" id="unovo">' + ic('plus') + 'Novo funcionário</button>' : '') + '</div><div class="card">' + tabelaHTML([
        { h: 'Funcionário', f: function (u) { return '<span class="strong">' + esc(u.nome) + '</span><span class="sub">' + esc(u.login) + (u.dono ? ' · dono, entra com o Google' : u.email ? ' · ' + esc(u.email) : '') + '</span>'; }, first: true },
        { h: 'Perfil', f: function (u) { return '<span class="tag' + (u.perfil_id === 'ADMIN' ? ' acc' : '') + '">' + esc(S.d.perfis[u.perfil_id] || u.perfil_id) + '</span>'; } },
        { h: 'Último acesso', f: function (u) { return u.ultimo_login ? dhBR(u.ultimo_login) : '<span class="muted">nunca</span>'; }, l: 'Último acesso', hideM: true },
        { h: 'Status', f: function (u) { return u.status === 'ATIVO' ? '<span class="pill ok">Ativo</span>' : '<span class="pill">Inativo</span>'; }, pos: true }
      ], S.d.usuarios, function (u) { return 'class="click' + (u.status !== 'ATIVO' ? ' inativo' : '') + '" data-u="' + u.id_usuario + '"'; }) + '</div>';
    } else if (aba === 'permissoes') {
      var pf = S.f.perm_pf || 'ATENDENTE', mz = (S.d.matrizes || {})[pf] || {};
      var nomesRec = { CLIENTES: 'Clientes', VEICULOS: 'Veículos', SERVICOS: 'Serviços', PRODUTOS: 'Produtos e categorias', FORNECEDORES: 'Fornecedores', ESTOQUE: 'Estoque', ORCAMENTOS: 'Orçamentos', ORDENS_SERVICO: 'Ordens de serviço / vendas', PAGAMENTOS: 'Pagamentos / financeiro', FISCAL: 'Fiscal', RELATORIOS: 'Relatórios', CONFIGURACOES: 'Configurações', USUARIOS: 'Usuários e permissões', AUDITORIA: 'Auditoria', CONTAS_PAGAR: 'Contas a pagar' };
      corpo = '<div class="toolbar" style="margin-top:0"><div class="tabs" id="ppf">' + Object.keys(S.d.perfis).filter(function (p) { return p !== 'ADMIN'; }).map(function (p) { return '<button data-p="' + p + '" class="' + (p === pf ? 'on' : '') + '">' + esc(S.d.perfis[p]) + '</button>'; }).join('') + '</div><div class="sp"></div><span class="muted small">Administrador tem acesso total.</span></div>' +
        '<div class="card"><div class="tbl-wrap"><table class="tbl matrix"><thead><tr><th>Módulo</th>' + S.d.acoes.map(function (a) { return '<th>' + { CRIAR: 'Criar', LER: 'Ver', ATUALIZAR: 'Editar', EXCLUIR: 'Inativar / cancelar', APROVAR: 'Aprovar / estornar' }[a] + '</th>'; }).join('') + '</tr></thead><tbody>' +
        S.d.recursos.map(function (r) { return '<tr><td class="strong">' + nomesRec[r] + '</td>' + S.d.acoes.map(function (a) { return '<td><input type="checkbox" class="pchk" data-r="' + r + '" data-a="' + a + '"' + (mz[r] && mz[r][a] ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)" aria-label="' + nomesRec[r] + ' ' + a + '"></td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div><div class="m-f" style="border-radius:0 0 var(--r-lg) var(--r-lg)"><span class="sp"></span><button class="btn primary" id="psalvar">' + ic('check') + 'Salvar permissões</button></div></div>';
    }
    return {
      title: 'Configurações',
      html: '<div class="toolbar"><div class="tabs" id="cab">' + abas.map(function (x) { return '<button data-a="' + x[0] + '" class="' + (x[0] === aba ? 'on' : '') + '">' + ic(x[2], 'sm') + x[1] + '</button>'; }).join('') + '</div></div>' + corpo,
      mount: function (v) {
        $('#cab', v).onclick = function (e) { var b = e.target.closest('button'); if (b) go('config/' + b.dataset.a); };
        if (!ed) $$('.card .inp', v).forEach(function (i) { i.disabled = true; });
        var cs = $('#csalvar', v);
        if (cs) cs.onclick = function () {
          var vals; try { vals = lerForm(v, CFG_CAMPOS[aba]); } catch (e) { return erro(e); }
          if (aba === 'pix' && vals.PIX_CHAVE) { var ep = Core.pix.validar(vals.PIX_TIPO_CHAVE, vals.PIX_CHAVE); if (ep) return toast(ep, 'bad'); }
          if (aba === 'empresa' && vals.EMPRESA_CNPJ && !Core.util.cnpjValido(vals.EMPRESA_CNPJ)) return toast('CNPJ inválido.', 'bad');
          busy(cs, function () { return api('config.salvar', { valores: vals }).then(function (r) { S.d.config = r.config; aplicarTema(); toast('Configurações salvas.'); montarShell(); render(); }); });
        };
        $$('input[name=modo]', v).forEach(function (r) { r.onchange = function () { LS.set('tema', r.value); aplicarTema(); }; });
        function enviarImg(tipo, dados, alvo) {
          return busy(alvo, function () {
            return api('marca.salvar', { tipo: tipo, dados: dados }).then(function (r) {
              S.marca = S.marca || {}; S.marca.versao = r.versao; S.marca[tipo === 'LOGO' ? 'logo' : 'fundo'] = dados; LS.set('marca', S.marca);
              if (S.d && S.d.config) S.d.config.MARCA_VERSAO = r.versao;
              toast(dados ? (tipo === 'LOGO' ? 'Logo atualizada.' : 'Imagem de fundo atualizada.') : 'Imagem removida.');
              montarShell(); render();
            });
          });
        }
        [['up-logo', 'LOGO', 512, 'image/png', 1], ['up-fundo', 'FUNDO', 1920, 'image/jpeg', .78]].forEach(function (x) {
          var inp = $('#' + x[0], v); if (!inp) return;
          inp.onchange = function () {
            var f = inp.files[0], lbl = inp.closest('label'); if (!f) return;
            lbl.innerHTML = '<span class="spin"></span>Preparando…';
            prepararImagem(f, x[2], x[3], x[4]).then(function (d) { return enviarImg(x[1], d, lbl); }).catch(function (e) { erro(e); render(); });
          };
        });
        $$('[data-rm-img]', v).forEach(function (b) { b.onclick = function () { var t = b.dataset.rmImg; certeza('Remover imagem?', t === 'LOGO' ? ['A logo sai do menu, dos orçamentos, do cupom e dos cartões de mensagem.', 'No lugar aparecem as iniciais da oficina.', 'Para voltar, será preciso enviar a imagem de novo.'] : ['A tela de entrada volta ao fundo padrão.', 'Para voltar, será preciso enviar a imagem de novo.'], 'Remover').then(function (ok) { if (ok) enviarImg(t, '', b); }); }; });
        var cr = $('#creset', v); if (cr) cr.onclick = function () { $('[name=TEMA_COR_SECUNDARIA]', v).value = '#d97706'; $('[name=TEMA_COR_PRIMARIA]', v).value = '#18181b'; $$('input[type=color]', v).forEach(function (c) { c.value = $('#' + c.dataset.sync, v).value; }); };
        var ct = $('#cteste', v); if (ct) ct.onclick = function () { Print.teste(); };
        var dr = $('#dreset', v); if (dr) dr.onclick = function () { confirmar('Restaurar demonstração?', 'Todos os dados criados por você na demonstração serão apagados.', { ok: 'Restaurar', perigo: true }).then(function (ok) { if (ok) { Demo.comecar(); } }); };
        // preview de cor ao vivo
        $$('[name^=TEMA_COR]', v).forEach(function (i) { i.addEventListener('input', function () { if (/^#[0-9a-f]{6}$/i.test(i.value)) { var k = i.name === 'TEMA_COR_SECUNDARIA' ? '--accent' : '--ink'; document.documentElement.style.setProperty(k, i.value); if (k === '--accent') document.documentElement.style.setProperty('--accent-ink', contraste(i.value)); } }); });
        // usuários
        var un = $('#unovo', v); if (un) un.onclick = function () { formUsuario(); };
        $$('[data-u]', v).forEach(function (tr) { tr.onclick = function () { formUsuario(by('usuarios', 'id_usuario', tr.dataset.u)); }; });
        // permissões
        var pp = $('#ppf', v); if (pp) pp.onclick = function (e) { var b = e.target.closest('button'); if (b) { S.f.perm_pf = b.dataset.p; render(); } };
        var ps = $('#psalvar', v);
        if (ps) ps.onclick = function () {
          var pf = S.f.perm_pf || 'ATENDENTE', m = {};
          $$('.pchk', v).forEach(function (c) { m[c.dataset.r] = m[c.dataset.r] || {}; m[c.dataset.r][c.dataset.a] = c.checked; });
          var antes = (S.d.matrizes || {})[pf] || {}, tira = 0, da = 0;
          Object.keys(m).forEach(function (rr) { Object.keys(m[rr]).forEach(function (ac) { var tinha = !!(antes[rr] && antes[rr][ac]); if (tinha && !m[rr][ac]) tira++; if (!tinha && m[rr][ac]) da++; }); });
          if (!tira && !da) return toast('Nada mudou nas permissões.');
          certeza('Mudar o que ' + S.d.perfis[pf] + ' pode fazer?', ['Vale na hora para <b>todos</b> com esse perfil.', tira ? 'Perde ' + tira + ' permissão(ões): alguém pode ficar sem conseguir trabalhar.' : '', da ? 'Ganha ' + da + ' permissão(ões): confira se pode ver ou mexer nisso.' : ''], 'Mudar permissões').then(function (ok) { if (ok) busy(ps, function () { return api('permissoes.salvar', { perfil_id: pf, matriz: m }).then(function (r) { S.d.matrizes[pf] = r.matriz; toast('Permissões de ' + S.d.perfis[pf] + ' salvas.'); }); }); });
        };
      }
    };
  }
};
function formUsuario(u) {
  var eu = u && u.id_usuario === S.d.usuario.id_usuario, dono = u && u.dono;
  var campos = [
    { k: 'nome', l: 'Nome', req: 1, c: 'c4', max: 120 }, { k: 'perfil_id', l: 'Perfil', t: 'select', opts: Object.keys(S.d.perfis).map(function (p) { return [p, S.d.perfis[p]]; }), c: 'c2' },
    { k: 'login', l: 'Usuário para entrar', req: 1, c: 'c3', ro: dono, hint: dono ? 'O dono entra com a conta Google.' : 'Letras minúsculas, números, ponto ou traço.' }, { k: 'email', l: 'E-mail', t: 'email', c: 'c3', ro: dono }
  ];
  if (!eu && !dono) campos.push({ k: 'senha', l: u ? 'Nova senha provisória (em branco mantém a atual)' : 'Senha provisória', t: 'password', req: !u, c: 'c3', hint: 'A pessoa cria a dela no primeiro acesso.' },
    { k: 'status', l: 'Situação', t: 'seg', opts: [['ATIVO', 'Ativo'], ['INATIVO', 'Inativo']], c: 'c3' });
  modal({
    title: u ? u.nome : 'Novo funcionário', body: formHTML(campos, u || { perfil_id: 'ATENDENTE', status: 'ATIVO' }),
    foot: '<button class="btn ghost" data-close>Cancelar</button>' + (pode('USUARIOS', u ? 'ATUALIZAR' : 'CRIAR') ? '<button class="btn primary" id="salvar">' + ic('check') + 'Salvar</button>' : ''),
    onMount: function (el, close) {
      var s = $('#salvar', el);
      if (s) s.onclick = function () {
        var r; try { r = lerForm(el, campos); } catch (e) { return erro(e); }
        if (r.senha && (r.senha.length < 8 || !/[A-Za-z]/.test(r.senha) || !/\d/.test(r.senha))) return toast('A senha precisa ter 8+ caracteres, com letras e números.', 'bad');
        if (u) r.id_usuario = u.id_usuario;
        if (eu || dono) { r.perfil_id = u.perfil_id; r.status = 'ATIVO'; }
        var avisos = [], desliga = u && u.status === 'ATIVO' && r.status === 'INATIVO';
        if (desliga) avisos.push(esc(u.nome) + ' perde o acesso na hora, em todos os aparelhos.', 'O que já fez continua guardado. Você pode ativar de novo depois.');
        else if (u && r.senha) avisos.push('A senha atual de ' + esc(u.nome) + ' para de funcionar.', 'Os aparelhos são desconectados. Para entrar, é preciso usar a senha nova.');
        if (r.perfil_id === 'ADMIN' && !(u && u.perfil_id === 'ADMIN')) avisos.push('<b>Administrador pode tudo:</b> ver o faturamento, mudar dados, cancelar vendas e tirar o acesso dos outros.');
        else if (u && r.perfil_id !== u.perfil_id) avisos.push('O perfil muda de ' + esc(S.d.perfis[u.perfil_id]) + ' para ' + esc(S.d.perfis[r.perfil_id]) + ', e o que essa pessoa pode fazer muda na hora.');
        (avisos.length ? certeza(desliga ? 'Tirar o acesso de ' + u.nome + '?' : 'Tem certeza?', avisos, desliga ? 'Tirar o acesso' : 'Confirmar') : Promise.resolve(true)).then(function (ok) { if (ok) busy(s, function () { return api('usuario.salvar', { usuario: r }).then(function (x) { upsert('usuarios', 'id_usuario', x.usuario); close(); toast('Funcionário salvo.'); render(); recarregar(true).catch(function () { }); if (r.senha) telaConvite(x.usuario.login, r.senha); }); }); });
      };
    }
  });
}

/* =====================================================================
   Parte 6: impressão — cupom térmico 58/80 mm e documentos A4
   Tudo é gerado no navegador e impresso por um iframe (com pré-visualização).
   Nos impressos só entram os dados da oficina: nada do nome do app nem do desenvolvedor.
   Para emissão fiscal, o DANFE oficial vem do provedor (link no documento).
   ===================================================================== */
var Print = (function () {
  function emp() {
    return {
      nome: nomeOficina(), razao: cfg('EMPRESA_RAZAO_SOCIAL', ''), cnpj: fDoc(cfg('EMPRESA_CNPJ', '')), ie: cfg('EMPRESA_IE', ''),
      end: cfg('EMPRESA_ENDERECO', ''), cidade: cfg('EMPRESA_CIDADE_UF', ''), fone: cfg('EMPRESA_TELEFONE', ''), whats: fFone(cfg('EMPRESA_WHATSAPP', '')), email: cfg('EMPRESA_EMAIL', ''),
      horario: cfg('EMPRESA_HORARIO', ''), termos: cfg('PDF_TERMOS_CONDICOES', ''), rodape: cfg('PDF_RODAPE_TEXTO', ''), cor: cfg('TEMA_COR_SECUNDARIA', '#d97706'), ink: cfg('TEMA_COR_PRIMARIA', '#18181b')
    };
  }

  function preview(html, o) {
    var largura = o.largura || 794;
    modal({
      cls: 'xl', title: o.titulo, sub: (o.sub || '') + '',
      body: '<div class="preview"><iframe id="pv" title="Pré-visualização" style="width:' + largura + 'px;max-width:100%;height:' + (o.altura || '70vh') + '"></iframe></div>',
      foot: (o.extra || '') + '<span class="sp"></span><button class="btn ghost" data-close>Fechar</button><button class="btn primary" id="pvp" autofocus>' + ic('printer', 'sm') + 'Imprimir</button>',
      onMount: function (el) {
        $('.m-b', el).style.padding = '0';
        var f = $('#pv', el);
        f.addEventListener('load', function () { try { f.contentDocument.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modais.length) modais[modais.length - 1](); }); } catch (e) { } });
        f.srcdoc = html;
        $('#pvp', el).onclick = function () {
          try { f.contentWindow.focus(); f.contentWindow.print(); }
          catch (e) { var w = window.open('', '_blank'); if (w) { w.document.write(html); w.document.close(); w.focus(); w.print(); } else toast('Permita pop-ups para imprimir.', 'bad'); }
        };
        if (o.onMount) o.onMount(el, f);
      }
    });
  }

  /* ---------------- CUPOM ---------------- */
  function cupomHTML(det, largura) {
    var e = emp(), os = det.os, itens = det.itens || [], pags = (det.pagamentos || []).filter(function (p) { return p.status !== 'ESTORNADO'; });
    var c = cliente(os.id_cliente) || {}, v = veiculo(os.id_veiculo);
    var doc = (det.documentos || []).filter(function (d) { return d.status === 'AUTORIZADO' && d.modelo === 'NFCE'; })[0];
    var w = +largura === 58 ? 58 : 80, fs = w === 58 ? 10.5 : 12;
    var hr = '<div class="hr"></div>';
    var pagos = pags.filter(function (p) { return p.status === 'PAGO' || p.parcela_atual == 1 || p.forma_pagamento !== 'A_PRAZO'; });
    var parcelas = pags.filter(function (p) { return p.status === 'PENDENTE'; });
    var troco = pags.reduce(function (m, p) { return Math.max(m, num(p.valor_troco)); }, 0);
    var porForma = {};
    pags.forEach(function (p) { if (p.status === 'PAGO' || p.forma_pagamento !== 'A_PRAZO' && p.forma_pagamento !== 'BOLETO') porForma[p.forma_pagamento] = (porForma[p.forma_pagamento] || 0) + num(p.valor_parcela) + (p.forma_pagamento === 'DINHEIRO' && p.parcela_atual == 1 ? num(p.valor_troco) : 0); });
    var prazo = pags.filter(function (p) { return p.forma_pagamento === 'A_PRAZO' || p.forma_pagamento === 'BOLETO'; }).reduce(function (s, p) { return s + num(p.valor_parcela); }, 0);
    var via = function (nomeVia) {
      return '<div class="via">' +
        (S.marca && S.marca.logo ? '<div class="c"><img src="' + S.marca.logo + '" alt="" style="max-width:38mm;max-height:16mm;filter:grayscale(1) contrast(1.4)"></div>' : '') +
        '<div class="c b big">' + esc(e.nome) + '</div>' +
        (e.razao ? '<div class="c">' + esc(e.razao) + '</div>' : '') +
        (e.cnpj ? '<div class="c">CNPJ ' + esc(e.cnpj) + (e.ie ? ' IE ' + esc(e.ie) : '') + '</div>' : '') +
        (e.end ? '<div class="c">' + esc(e.end) + (e.cidade ? ' - ' + esc(e.cidade) : '') + '</div>' : '') +
        (e.fone || e.whats ? '<div class="c">' + esc([e.fone, e.whats && 'WhatsApp ' + e.whats].filter(Boolean).join(' · ')) + '</div>' : '') + hr +
        (doc ? '<div class="c b">DANFE NFC-e — Documento Auxiliar da Nota Fiscal de Consumidor Eletrônica</div>' + (doc.ambiente === 'HOMOLOGACAO' || doc.provedor === 'SIMULACAO' ? '<div class="c b">EMITIDA EM AMBIENTE DE HOMOLOGAÇÃO — SEM VALOR FISCAL</div>' : '')
          : '<div class="c b">*** CUPOM NÃO FISCAL ***</div><div class="c">Comprovante de ' + (os.tipo === 'VENDA' ? 'venda' : 'serviço') + '</div>') +
        (nomeVia ? '<div class="c">' + nomeVia + '</div>' : '') + hr +
        '<div class="row"><span class="b">' + esc(os.numero_sequencial) + '</span><span>' + dhBR(os.data_conclusao || os.criado_em) + '</span></div>' +
        (c.nome_razao ? '<div>Cliente: ' + esc(c.nome_razao) + '</div>' : '') + (c.cpf_cnpj ? '<div>CPF/CNPJ: ' + esc(fDoc(c.cpf_cnpj)) + '</div>' : '') +
        (v ? '<div>Veículo: ' + esc(v.placa + ' ' + v.marca + ' ' + v.modelo) + '</div>' + (os.km_entrada ? '<div>KM: ' + nint(os.km_entrada) + '</div>' : '') : '') + hr +
        '<div class="row b"><span>ITEM / DESCRIÇÃO</span><span>TOTAL</span></div>' +
        itens.map(function (it, i) {
          return '<div class="it"><div>' + ('00' + (i + 1)).slice(-3) + ' ' + esc(it.descricao) + '</div><div class="row"><span>' + n2(it.quantidade).replace(',00', '') + ' ' + (it.tipo_item === 'PRODUTO' ? 'UN' : 'SV') + ' x ' + n2(num(it.valor_unitario) - num(it.desconto_unitario)) + '</span><span>' + n2(it.valor_total) + '</span></div></div>';
        }).join('') + hr +
        '<div class="row"><span>Qtd. de itens</span><span>' + itens.length + '</span></div>' +
        (num(os.subtotal_servicos) && num(os.subtotal_produtos) ? '<div class="row"><span>Serviços</span><span>' + n2(os.subtotal_servicos) + '</span></div><div class="row"><span>Peças</span><span>' + n2(os.subtotal_produtos) + '</span></div>' : '') +
        (num(os.valor_desconto) ? '<div class="row"><span>Desconto</span><span>-' + n2(os.valor_desconto) + '</span></div>' : '') +
        (num(os.valor_acrescimo) ? '<div class="row"><span>Acréscimo</span><span>+' + n2(os.valor_acrescimo) + '</span></div>' : '') +
        '<div class="row b total"><span>TOTAL R$</span><span>' + n2(os.valor_total_final) + '</span></div>' + hr +
        '<div class="b">FORMA DE PAGAMENTO</div>' +
        Object.keys(porForma).map(function (f) { return '<div class="row"><span>' + esc(S.d.formas[f] || f) + '</span><span>' + n2(porForma[f]) + '</span></div>'; }).join('') +
        (prazo ? '<div class="row"><span>A prazo</span><span>' + n2(prazo) + '</span></div>' : '') +
        (troco ? '<div class="row b"><span>TROCO</span><span>' + n2(troco) + '</span></div>' : '') +
        (parcelas.length ? hr + '<div class="b">PARCELAS</div>' + parcelas.map(function (p) { return '<div class="row"><span>' + p.parcela_atual + '/' + p.total_parcelas + ' venc. ' + dBR(p.data_vencimento) + '</span><span>' + n2(p.valor_parcela) + '</span></div>'; }).join('') + '<div style="margin-top:14px">Assinatura: _______________________</div>' : '') +
        (doc ? hr + '<div class="c">NFC-e nº ' + esc(doc.numero) + ' Série ' + esc(doc.serie || '1') + '</div><div class="c">Protocolo ' + esc(doc.protocolo || '') + '</div><div class="c b">Chave de acesso</div><div class="c mono">' + esc(String(doc.chave || '').replace(/(\d{4})/g, '$1 ')) + '</div><div class="c">Consulte pela chave de acesso no portal da SEFAZ do seu estado.</div>' + (doc.url_danfe ? '<div class="c">DANFE completo com QR Code disponível no sistema.</div>' : '') : '') +
        (os.obs_cliente ? hr + '<div>' + esc(os.obs_cliente) + '</div>' : '') +
        (e.termos ? hr + '<div class="sm">' + esc(e.termos) + '</div>' : '') + hr +
        '<div class="c">' + esc(e.rodape || 'Obrigado pela preferência!') + '</div>' +
        '<div class="c sm">Atendente: ' + esc(os.id_atendente || S.d.usuario.nome) + (os.id_mecanico_responsavel ? ' · Técnico: ' + esc(os.id_mecanico_responsavel) : '') + '</div>' +
        '<div class="c sm">Impresso em ' + new Date().toLocaleString('pt-BR') + '</div></div>';
    };
    var vias = +cfg('IMPRESSAO_VIAS', '1') === 2 ? via('VIA DO CLIENTE') + '<div class="cut"></div>' + via('VIA DO ESTABELECIMENTO') : via('');
    return '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + esc(os.numero_sequencial) + '</title><style>' +
      '@page{size:' + w + 'mm auto;margin:0}*{box-sizing:border-box}html,body{margin:0;background:#fff;color:#000}' +
      'body{width:' + w + 'mm;padding:3mm ' + (w === 58 ? 2 : 3.5) + 'mm 6mm;font:' + fs + 'px/1.32 "Courier New",Courier,monospace;-webkit-print-color-adjust:exact}' +
      '.c{text-align:center}.b{font-weight:700}.big{font-size:' + (fs + 3) + 'px;letter-spacing:.02em}.sm{font-size:' + (fs - 1.5) + 'px}.mono{word-break:break-all}' +
      '.row{display:flex;justify-content:space-between;gap:6px}.row span:last-child{text-align:right;white-space:nowrap}.it{margin:2px 0}' +
      '.hr{border-top:1px dashed #000;margin:5px 0}.total{font-size:' + (fs + 3) + 'px;margin-top:3px}.cut{border-top:1px dotted #000;margin:8mm 0 5mm;page-break-after:always}' +
      '</style></head><body>' + vias + '</body></html>';
  }
  function cupom(det) {
    var larg = cfg('IMPRESSAO_LARGURA_CUPOM', '80');
    var docFiscal = (det.documentos || []).filter(function (d) { return d.status === 'AUTORIZADO' && d.url_danfe; })[0];
    preview(cupomHTML(det, larg), {
      titulo: 'Cupom ' + det.os.numero_sequencial, sub: 'Bobina ' + larg + ' mm · ' + (docFiscal ? 'com dados da NFC-e' : 'não fiscal'), largura: +larg === 58 ? 240 : 320, altura: '72vh',
      extra: '<div class="seg"><label><input type="radio" name="lg" value="80"' + (larg != 58 ? ' checked' : '') + '><span>80 mm</span></label><label><input type="radio" name="lg" value="58"' + (larg == 58 ? ' checked' : '') + '><span>58 mm</span></label></div>' +
        (docFiscal ? '<a class="btn" href="' + esc(docFiscal.url_danfe) + '" target="_blank" rel="noopener">' + ic('ext', 'sm') + 'DANFE oficial</a>' : ''),
      onMount: function (el, f) {
        $$('input[name=lg]', el).forEach(function (r) { r.onchange = function () { f.srcdoc = cupomHTML(det, r.value); f.style.width = (r.value == 58 ? 240 : 320) + 'px'; }; });
      }
    });
  }

  /* ---------------- A4: orçamento / OS ---------------- */
  function documentoA4(ed) {
    var e = emp(), r = ed.rec, orc = ed.kind === 'orc', itens = ed.itens;
    var c = cliente(r.id_cliente) || {}, v = veiculo(r.id_veiculo);
    var tipo = orc ? 'ORÇAMENTO' : (r.tipo === 'VENDA' ? 'COMPROVANTE DE VENDA' : 'ORDEM DE SERVIÇO');
    var srv = itens.filter(function (i) { return i.tipo_item !== 'PRODUTO'; }), prd = itens.filter(function (i) { return i.tipo_item === 'PRODUTO'; });
    var linhas = function (arr, titulo, ini) {
      if (!arr.length) return '';
      return '<tr class="grp"><td colspan="5">' + titulo + '</td></tr>' + arr.map(function (it, i) {
        return '<tr><td class="ix">' + (ini + i + 1) + '</td><td>' + esc(it.descricao) + '</td><td class="r">' + n2(it.quantidade).replace(',00', '') + '</td><td class="r">' + n2(num(it.valor_unitario) - num(it.desconto_unitario)) + '</td><td class="r b">' + n2(it.valor_total) + '</td></tr>';
      }).join('');
    };
    var total = orc ? r.valor_total : r.valor_total_final;
    var bloco = function (t, txt) { return txt ? '<div class="box"><div class="lbl">' + t + '</div><div class="pre">' + esc(txt) + '</div></div>' : ''; };
    var html = '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + tipo + ' ' + esc(r.numero_sequencial || '') + '</title><style>' +
      '@page{size:A4;margin:12mm}*{box-sizing:border-box}body{margin:0;font:10.5pt/1.45 "Inter","Segoe UI",Arial,sans-serif;color:#1c1917;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.page{max-width:186mm;margin:0 auto;padding:6mm 0}.hd{display:flex;justify-content:space-between;gap:16px;padding-bottom:12px;border-bottom:3px solid ' + e.cor + '}' +
      '.brand{display:flex;gap:12px;align-items:flex-start}.mk{width:46px;height:46px;border-radius:10px;background:' + e.ink + ';color:#fff;display:grid;place-items:center;font-weight:800;font-size:16px;flex:none;border-bottom:3px solid ' + e.cor + '}' +
      '.brand h1{margin:0;font-size:17pt;letter-spacing:-.02em}.brand p{margin:1px 0;color:#57534e;font-size:9pt}' +
      '.doc{text-align:right}.doc .t{font-size:9pt;letter-spacing:.12em;font-weight:700;color:' + e.cor + '}.doc .n{white-space:nowrap;font-size:18pt;font-weight:800;letter-spacing:-.02em}.doc p{margin:1px 0;font-size:9pt;color:#57534e}' +
      '.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.box{border:1px solid #e7e5e4;border-radius:8px;padding:9px 11px;margin-top:10px}.grid .box{margin-top:0}' +
      '.lbl{font-size:7.5pt;letter-spacing:.1em;text-transform:uppercase;color:#78716c;font-weight:700;margin-bottom:3px}.box b{font-size:11pt}.box p{margin:1px 0;font-size:9.5pt}.pre{white-space:pre-wrap;font-size:9.5pt}' +
      '.plate{display:inline-block;border:1.5px solid #111;border-radius:3px;font:700 10pt monospace;letter-spacing:.08em;padding:0 6px;margin-right:6px;border-top:5px solid #1d4ed8}' +
      'table{width:100%;border-collapse:collapse;margin-top:14px;font-size:9.5pt}th{text-align:left;font-size:7.5pt;letter-spacing:.08em;text-transform:uppercase;color:#78716c;border-bottom:1.5px solid #1c1917;padding:6px 6px}' +
      'td{padding:6px;border-bottom:1px solid #eeebe7;vertical-align:top}.r{text-align:right;white-space:nowrap}.b{font-weight:700}.ix{color:#a8a29e;width:22px}.grp td{background:#f6f5f3;font-weight:700;font-size:8pt;letter-spacing:.06em;text-transform:uppercase;color:#57534e}' +
      '.tot{display:flex;justify-content:flex-end;margin-top:10px}.tot table{width:250px;margin:0}.tot td{border:0;padding:3px 6px}.tot .g td{border-top:2px solid #1c1917;font-size:13pt;font-weight:800;padding-top:7px}' +
      '.sig{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:46px;text-align:center;font-size:9pt;color:#57534e}.sig div{border-top:1px solid #1c1917;padding-top:5px}' +
      '.ft{margin-top:22px;padding-top:8px;border-top:1px solid #e7e5e4;font-size:8.5pt;color:#78716c;display:flex;justify-content:space-between;gap:10px}.stamp{display:inline-block;padding:2px 8px;border-radius:99px;background:#f1efec;font-size:8pt;font-weight:700;letter-spacing:.06em}' +
      '</style></head><body><div class="page">' +
      '<div class="hd"><div class="brand">' + (S.marca && S.marca.logo ? '<img src="' + S.marca.logo + '" alt="" style="width:64px;height:64px;object-fit:contain;flex:none">' : '<div class="mk">' + esc(marca(e.nome)) + '</div>') + '<div><h1>' + esc(e.nome) + '</h1>' + (e.razao ? '<p>' + esc(e.razao) + (e.cnpj ? ' · CNPJ ' + esc(e.cnpj) : '') + '</p>' : '') + '<p>' + esc([e.end, e.cidade].filter(Boolean).join(' · ')) + '</p><p>' + esc([e.fone, e.whats && 'WhatsApp ' + e.whats, e.email].filter(Boolean).join(' · ')) + '</p></div></div>' +
      '<div class="doc"><div class="t">' + tipo + '</div><div class="n">' + esc(r.numero_sequencial || 'RASCUNHO') + '</div>' +
      (orc ? '<p>Emissão: ' + dBR(r.data_emissao || hoje()) + '</p><p><b>Válido até: ' + dBR(r.data_validade) + '</b></p>' : '<p>Entrada: ' + dhBR(r.data_entrada) + '</p>' + (r.previsao_entrega ? '<p>Previsão: ' + dBR(r.previsao_entrega) + '</p>' : '') + (r.data_conclusao && r.status === 'ENTREGUE' ? '<p>Conclusão: ' + dhBR(r.data_conclusao) + '</p>' : '') + '<p><span class="stamp">' + esc((ST_OS[r.status] || ['', r.status])[1]).toUpperCase() + '</span></p>') + '</div></div>' +
      '<div class="grid"><div class="box"><div class="lbl">Cliente</div><b>' + esc(c.nome_razao || '—') + '</b>' + (c.cpf_cnpj ? '<p>' + (String(dig(c.cpf_cnpj)).length > 11 ? 'CNPJ ' : 'CPF ') + esc(fDoc(c.cpf_cnpj)) + '</p>' : '') + '<p>' + esc([fFone(c.whatsapp || c.telefone), c.email].filter(Boolean).join(' · ')) + '</p>' + (c.logradouro ? '<p>' + esc([c.logradouro, c.numero, c.bairro, c.cidade, c.estado].filter(Boolean).join(', ')) + '</p>' : '') + '</div>' +
      (v ? '<div class="box"><div class="lbl">Veículo</div><b><span class="plate">' + esc(v.placa) + '</span>' + esc(v.marca + ' ' + v.modelo) + '</b><p>' + esc([v.ano_fab && 'Ano ' + v.ano_fab + '/' + v.ano_mod, v.cor, v.combustivel].filter(Boolean).join(' · ')) + '</p><p>' + esc([(orc ? r.km_veiculo : r.km_entrada) && 'KM ' + nint(orc ? r.km_veiculo : r.km_entrada), v.chassi && 'Chassi ' + v.chassi].filter(Boolean).join(' · ')) + '</p>' + (!orc && r.id_mecanico_responsavel ? '<p>Técnico: ' + esc(r.id_mecanico_responsavel) + '</p>' : '') + '</div>' : '<div></div>') + '</div>' +
      bloco('Relato do cliente', r.descricao_problema) + bloco('Diagnóstico técnico', r.diagnostico) + (!orc ? bloco('Observações', r.obs_cliente) : '') +
      '<table><thead><tr><th>#</th><th>Descrição</th><th class="r">Qtd</th><th class="r">Unit. (R$)</th><th class="r">Total (R$)</th></tr></thead><tbody>' + linhas(srv, 'Serviços — mão de obra', 0) + linhas(prd, 'Peças e produtos', srv.length) + '</tbody></table>' +
      '<div class="tot"><table>' + (srv.length ? '<tr><td>Serviços</td><td class="r">' + brl(r.subtotal_servicos) + '</td></tr>' : '') + (prd.length ? '<tr><td>Peças</td><td class="r">' + brl(r.subtotal_produtos) + '</td></tr>' : '') +
      (num(r.valor_desconto) ? '<tr><td>Desconto</td><td class="r">− ' + brl(r.valor_desconto) + '</td></tr>' : '') + (num(r.valor_acrescimo) ? '<tr><td>Acréscimo</td><td class="r">+ ' + brl(r.valor_acrescimo) + '</td></tr>' : '') +
      '<tr class="g"><td>TOTAL</td><td class="r">' + brl(total) + '</td></tr></table></div>' +
      (orc && r.condicoes_pagamento ? bloco('Condições de pagamento', r.condicoes_pagamento) : '') +
      (!orc && ed.pag && ed.pag.length ? '<div class="box"><div class="lbl">Pagamento</div>' + ed.pag.filter(function (p) { return p.status !== 'ESTORNADO'; }).map(function (p) { return '<p>' + esc(S.d.formas[p.forma_pagamento] || p.forma_pagamento) + (p.total_parcelas > 1 ? ' ' + p.parcela_atual + '/' + p.total_parcelas : '') + ' — ' + brl(p.valor_parcela) + (p.status === 'PENDENTE' ? ' · vence ' + dBR(p.data_vencimento) : ' · pago ' + dBR(p.data_pagamento)) + '</p>'; }).join('') + '</div>' : '') +
      (function () {
        var aPagar = orc ? (r.status === 'ORCAMENTO' || r.status === 'APROVADO') : (r.status !== 'ENTREGUE' && r.status !== 'CANCELADA');
        if (!pixAtivo() || !aPagar || !(num(total) > 0)) return '';
        var pl = pixPayload(num(total), pixTxid(r.numero_sequencial));
        return '<div class="box" style="display:flex;gap:14px;align-items:center;page-break-inside:avoid">' + qrSVG(pl, 110) + '<div><div class="lbl">Pague com Pix</div><b>' + brl(total) + '</b><p>Abra o app do seu banco, escolha <b>Pix › Ler QR Code</b> e confira o recebedor: ' + esc(cfg('PIX_NOME', e.nome)) + '.</p><p style="font-size:7.5pt;word-break:break-all;color:#78716c">Copia e cola: ' + esc(pl) + '</p></div></div>';
      })() +
      bloco('Termos e garantia', e.termos) +
      '<div class="sig"><div>' + esc(c.nome_razao || 'Cliente') + '<br>' + (orc ? 'Aprovação do cliente' : 'Recebi o veículo e os serviços acima') + '</div><div>' + esc(e.nome) + '<br>Responsável técnico</div></div>' +
      '<div class="ft"><span>' + esc(e.rodape) + (e.horario ? ' · ' + esc(e.horario) : '') + '</span><span>Emitido em ' + new Date().toLocaleString('pt-BR') + '</span></div>' +
      '</div></body></html>';
    preview(html, { titulo: tipo.charAt(0) + tipo.slice(1).toLowerCase() + ' ' + (r.numero_sequencial || ''), sub: 'A4 · use “Salvar como PDF” para enviar por e-mail', largura: 820 });
  }

  function teste() {
    var det = {
      os: { numero_sequencial: 'TESTE-0001', tipo: 'VENDA', criado_em: new Date().toISOString(), valor_total_final: 123.45, subtotal_servicos: 80, subtotal_produtos: 43.45, valor_desconto: 0, id_atendente: S.d.usuario.nome },
      itens: [{ tipo_item: 'SERVICO', descricao: 'Serviço de teste', quantidade: 1, valor_unitario: 80, valor_total: 80 }, { tipo_item: 'PRODUTO', descricao: 'Produto de teste com nome comprido para quebrar a linha', quantidade: 2, valor_unitario: 21.725, valor_total: 43.45 }],
      pagamentos: [{ forma_pagamento: 'DINHEIRO', valor_parcela: 123.45, valor_troco: 26.55, parcela_atual: 1, total_parcelas: 1, status: 'PAGO' }]
    };
    cupom(det);
  }

  function fechamento(cx, rs) {
    var e = emp(), w = +cfg('IMPRESSAO_LARGURA_CUPOM', '80') === 58 ? 58 : 80, fs = w === 58 ? 10.5 : 12, pf = rs.por_forma || {};
    var linha = function (a, b) { return '<div class="row"><span>' + a + '</span><span>' + b + '</span></div>'; };
    var html = '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Fechamento ' + esc(cx.numero) + '</title><style>@page{size:' + w + 'mm auto;margin:0}body{margin:0;width:' + w + 'mm;padding:3mm 3mm 6mm;font:' + fs + 'px/1.35 "Courier New",monospace;color:#000;box-sizing:border-box}.c{text-align:center}.b{font-weight:700}.row{display:flex;justify-content:space-between;gap:6px}.hr{border-top:1px dashed #000;margin:5px 0}</style></head><body>' +
      (S.marca && S.marca.logo ? '<div class="c"><img src="' + S.marca.logo + '" alt="" style="max-width:38mm;max-height:16mm;filter:grayscale(1) contrast(1.4)"></div>' : '') +
      '<div class="c b" style="font-size:' + (fs + 3) + 'px">' + esc(e.nome) + '</div>' + (e.cnpj ? '<div class="c">CNPJ ' + esc(e.cnpj) + '</div>' : '') + '<div class="c b">FECHAMENTO DE CAIXA</div><div class="c">' + esc(cx.numero) + '</div><div class="hr"></div>' +
      linha('Abertura', dhBR(cx.aberto_em)) + linha('Por', esc(cx.aberto_por)) + linha('Fechamento', dhBR(cx.fechado_em)) + linha('Por', esc(cx.fechado_por || '')) + '<div class="hr"></div>' +
      '<div class="b">RECEBIMENTOS</div>' + Object.keys(pf).map(function (f) { return linha(esc(S.d.formas[f] || f), n2(pf[f])); }).join('') + linha('<b>TOTAL</b>', '<b>' + n2(rs.total_recebido) + '</b>') + '<div class="hr"></div>' +
      '<div class="b">DINHEIRO</div>' + linha('Troco inicial', n2(cx.saldo_inicial)) + linha('+ Recebido', n2(pf.DINHEIRO || 0)) + linha('+ Suprimentos', n2(rs.suprimentos)) + linha('- Sangrias', n2(rs.sangrias)) +
      linha('<b>Esperado</b>', '<b>' + n2(cx.esperado_dinheiro !== '' && cx.esperado_dinheiro !== undefined ? cx.esperado_dinheiro : rs.esperado_dinheiro) + '</b>') + linha('Contado', n2(cx.contado_dinheiro)) + linha('<b>Diferença</b>', '<b>' + n2(cx.diferenca) + '</b>') +
      (rs.movimentos && rs.movimentos.length ? '<div class="hr"></div><div class="b">SANGRIAS / SUPRIMENTOS</div>' + rs.movimentos.map(function (m) { return linha(esc(m.tipo.slice(0, 4)) + ' ' + dhBR(m.data_hora).slice(-5) + ' ' + esc(String(m.motivo || '').slice(0, 18)), n2(m.valor)); }).join('') : '') +
      (cx.observacao ? '<div class="hr"></div><div>Obs.: ' + esc(cx.observacao) + '</div>' : '') +
      '<div style="margin-top:26px" class="c">______________________________<br>' + (cx.fechado_por ? esc(cx.fechado_por) + '<br>' : '') + 'Responsável</div><div class="c" style="margin-top:8px;font-size:' + (fs - 1.5) + 'px">' + esc(e.nome) + '</div></body></html>';
    preview(html, { titulo: 'Fechamento ' + cx.numero, sub: 'Bobina ' + w + ' mm', largura: w === 58 ? 240 : 320, altura: '72vh' });
  }

  return { cupom: cupom, documentoA4: documentoA4, teste: teste, cupomHTML: cupomHTML, fechamento: fechamento };
})();
