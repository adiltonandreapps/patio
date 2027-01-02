/* ================================================================
 * Pátio · SINCRONIZAÇÃO ENTRE COMPUTADORES
 * A cada 10 segundos pergunta ao servidor se algo mudou na oficina. A pergunta é
 * leve (não abre a planilha); os dados só são baixados quando mudou mesmo.
 * Nunca mexe na tela enquanto a pessoa digita ou está com uma janela aberta.
 * Desenvolvido por Adilton Andre · adiltonandre@gmail.com
 * ================================================================ */
var Sinc = (function () {
  var SEGUNDOS = 10, PARADO = 30, ESCONDIDO = 60;   // parado: 30 min sem ninguém mexer; escondido: a aba não está à vista
  var timer = null, falhas = 0, rodando = false, pendente = false, ultimo = null, mexeu = Date.now(), avisado = '';

  function ligado() { return !!(S.d && S.token && !S.demo); }
  function espera() {
    if (falhas) return Math.min(60, SEGUNDOS * Math.pow(2, falhas));
    return document.hidden ? ESCONDIDO : Date.now() - mexeu > 18e5 ? PARADO : SEGUNDOS;
  }
  function agendar(s) { clearTimeout(timer); timer = setTimeout(passo, (s === undefined ? espera() : s) * 1000); }

  /* Dá para redesenhar sem atrapalhar? */
  function livre() {
    var r = (location.hash.replace(/^#\/?/, '').split('/')[0]) || 'painel', a = document.activeElement;
    return !S.editing && !PatioVoz.ocupado() && !modais.length && !$('.pin') && r !== 'venda' && r !== 'config' && !(a && a.closest && a.closest('#view') && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
  }
  function mostrar() {
    if (!pendente) return;
    if (!livre()) return setTimeout(mostrar, 1500);
    pendente = false; render(); $('#view').style.animation = 'none';
  }
  function marcar() {
    var b = $('#sinc'); if (!b) return;
    var t = falhas ? 'Sem conexão. Toque para tentar de novo.' : 'Sincroniza sozinho.' + (ultimo ? ' Última vez às ' + ultimo + '.' : '') + ' Toque para sincronizar agora.';
    b.classList.toggle('falha', falhas > 1); b.title = t; b.setAttribute('aria-label', 'Sincronizar. ' + t);
  }
  function deuCerto() { falhas = 0; ultimo = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); marcar(); }

  /* O que os outros fizeram e interessa a quem está no caixa. */
  function novidades(antes, d) {
    if (!pode('PAGAMENTOS', 'CRIAR')) return;
    var tinha = {}, l = []; antes.ordens.forEach(function (o) { tinha[o.id_ordem_servico] = o.status; }); antes.orcamentos.forEach(function (o) { tinha[o.id_orcamento] = 1; });
    d.ordens.forEach(function (o) {
      var a = tinha[o.id_ordem_servico], v = o.numero_sequencial + ' · ' + brl(o.valor_total_final);
      if (!a && o.tipo === 'VENDA') l.push((o.status === 'ABERTA' ? 'Venda para receber: ' : 'Venda feita: ') + v);
      else if (!a && o.status !== 'CANCELADA') l.push('Nova ordem de serviço: ' + v);
      else if (a && a !== 'PRONTA' && o.status === 'PRONTA') l.push('Pronta para entregar: ' + v);
    });
    d.orcamentos.forEach(function (o) { if (!tinha[o.id_orcamento]) l.push('Novo orçamento: ' + o.numero_sequencial + ' · ' + brl(o.valor_total)); });
    if (l.length > 2) toast(l.length + ' novidades de outros computadores.'); else l.forEach(function (t) { toast(t); });
  }
  /* A OS aberta nesta tela foi mudada em outro computador. */
  function conferirAberta() {
    if (S.rota === 'venda') { if (PDV.atualizar) PDV.atualizar(); return; }
    if (!S.editing || !E || E.novo || !/^#\/(os-det|orcamento)\//.test(location.hash)) return;
    var r = E.kind === 'orc' ? by('orcamentos', 'id_orcamento', E.rec.id_orcamento) : by('ordens', 'id_ordem_servico', E.rec.id_ordem_servico);
    if (!r || String(r.atualizado_em) === String(E.rec.atualizado_em) || avisado === r.atualizado_em) return;
    if (!E.dirty && !modais.length) return render();
    avisado = r.atualizado_em;
    toast((E.kind === 'orc' ? 'Este orçamento' : 'Este atendimento') + ' foi mudado em outro computador. Abra de novo antes de salvar.', 'bad');
  }
  function baixar() {
    var antes = S.d;
    return recarregar(true, true).then(function (d) {
      deuCerto(); novidades(antes, d);
      if ($('#nav')) desenharNav(S.rota);
      conferirAberta();
      pendente = true; mostrar();
    });
  }
  async function passo() {
    if (!ligado()) return;
    if (rodando || $('.pin')) return agendar();
    rodando = true;
    try {
      var r = await servidor('mudou', S.token);
      if (!ligado()) return;
      if (r.sinal && r.sinal === S.d.sinal) deuCerto(); else await baixar();
    } catch (e) { if (!e.silent) { falhas++; marcar(); } }
    finally { rodando = false; if (ligado()) agendar(); }
  }
  function agora(b) {
    return busy(b, function () {
      if (S.demo) return new Promise(function (ok) { setTimeout(ok, 400); }).then(function () { toast('Tudo atualizado.'); });
      return baixar().then(function () { agendar(); toast('Tudo atualizado.'); }, function (e) { falhas++; marcar(); throw e; });
    }).then(marcar);
  }
  ['pointerdown', 'keydown'].forEach(function (n) { document.addEventListener(n, function () { mexeu = Date.now(); }, { passive: true, capture: true }); });
  document.addEventListener('visibilitychange', function () { if (ligado()) agendar(document.hidden ? undefined : .2); });
  window.addEventListener('online', function () { if (ligado()) { falhas = 0; agendar(.5); } });
  return { ligar: function () { falhas = 0; marcar(); agendar(); }, marcar: marcar, agora: agora };
})();
ACT['sincronizar'] = function (d, el) { Sinc.agora(el); };
