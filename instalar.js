/* Instalar no celular - desenvolvido por Adilton Andre. (c) 2026 Todos os direitos reservados.
   Peça padrão dos apps: o mesmo arquivo serve em todos. Usa abrir, fechar, cab, esc, ic e avisar do base.js.
   O nome do app vem de <meta name="application-name">. */
var Instalar = (function () {
  var convite = null, ua = navigator.userAgent || '', nome = $('meta[name=application-name]').content;
  var iphone = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua), interno = /FBAN|FBAV|Instagram|WhatsApp|Line\//i.test(ua);
  var safari = iphone && !/CriOS|FxiOS|EdgiOS/i.test(ua);
  function instalado() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function tirar() { document.querySelectorAll('[data-a=instalar]').forEach(function (b) { b.remove(); }); }
  /* O Chrome avisa quando dá para instalar com um toque só. */
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); convite = e; });
  window.addEventListener('appinstalled', function () { convite = null; tirar(); avisar(nome + ' instalado. Procure o ícone junto dos seus apps.'); });

  function passos(l) { return '<ol class="passos">' + l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'; }
  function ajuda() {
    if (interno) return '<p>Você abriu este link dentro de outro aplicativo. Toque nos três pontinhos e escolha <b>Abrir no ' + (iphone ? 'Safari' : 'Chrome') + '</b>. Depois toque em instalar de novo.</p>';
    if (iphone) return (safari ? '' : '<p>No iPhone, a instalação é pelo <b>Safari</b>. Copie o link e abra nele.</p>') +
      passos(['Toque em <b>Compartilhar</b>, o quadrado com a seta para cima.', 'Escolha <b>Adicionar à Tela de Início</b>.', 'Toque em <b>Adicionar</b>.']);
    if (android) return passos(['Toque nos <b>três pontinhos</b>, no alto da tela.', 'Escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.', 'Confirme em <b>Instalar</b>.']) + '<p class="sub">Se você já instalou, procure o ícone ' + esc(nome) + ' junto dos seus apps.</p>';
    return '<p>Para ter o app no <b>celular</b>, copie o link, mande para o seu WhatsApp e abra no celular. Lá, toque em instalar.</p><p>Neste computador, no Chrome ou no Edge: abra o menu do navegador e escolha instalar esta página como app.</p>';
  }
  return {
    instalado: instalado,
    botao: function () { return instalado() ? '' : '<button class="bt t" data-a="instalar">' + ic('celular') + 'Instalar no celular</button>'; },
    abrir: async function () {
      if (convite && !interno) {
        var c = convite; convite = null;          // o Chrome só deixa usar cada convite uma vez
        c.prompt(); await c.userChoice;
        return;
      }
      var f = abrir(cab('Instalar o ' + nome) + '<div class="pilha">' + ajuda() + '<button class="bt t" data-link>Copiar o link do app</button></div>');
      var link = location.origin + location.pathname.replace(/[^/]*$/, '');
      $('[data-link]', f).onclick = function () { navigator.clipboard.writeText(link).then(function () { avisar('Link copiado.'); }, function () { avisar('O link é ' + link, true); }); };
    }
  };
})();
