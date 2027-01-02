/* Pátio - entrada de estoque pela nota fiscal de compra. Desenvolvido por Adilton Andre.
 *
 * O fornecedor é obrigado a mandar o arquivo XML da nota (NF-e), geralmente por e-mail ou WhatsApp.
 * Aqui o XML é lido no próprio aparelho: fornecedor, número, peças, quantidades e custo real de cada
 * item (com frete, IPI, ST e desconto rateados pela própria nota). A pessoa confere, liga cada item a
 * um produto do estoque (ou cria um novo) e confirma. O servidor valida tudo e grava de uma vez só
 * (Core.gs, entradaNota): a mesma nota nunca entra duas vezes.
 *
 * A câmera lê o código de barras da nota em papel (DANFE) só para conferir: ele traz o número da
 * nota, não as peças. Sem nota, a entrada continua pelo botão "Entrada" de cada produto.
 */
(function () {
  'use strict';

  /* ---------------- Leitura do XML ---------------- */
  function primeiro(raiz, nome) { if (!raiz) return null; var l = raiz.getElementsByTagNameNS('*', nome); return l.length ? l[0] : null; }
  function txt(raiz, nome) { var e = primeiro(raiz, nome); return e ? String(e.textContent || '').trim() : ''; }
  function valor(raiz, nome) { var t = txt(raiz, nome); return t ? Number(t) || 0 : 0; }
  function somaTags(raiz, nome) { var l = raiz.getElementsByTagNameNS('*', nome), s = 0; for (var i = 0; i < l.length; i++) s += Number(l[i].textContent) || 0; return s; }
  var soDig = function (s) { return String(s || '').replace(/\D/g, ''); };

  function lerXml(texto) {
    var doc;
    try { doc = new DOMParser().parseFromString(texto, 'application/xml'); } catch (e) { doc = null; }
    if (!doc || doc.getElementsByTagName('parsererror').length) throw new Error('Este arquivo não é um XML válido. Escolha o arquivo .xml da nota (não o PDF).');
    var inf = primeiro(doc, 'infNFe');
    if (!inf) {
      if (primeiro(doc, 'infCte')) throw new Error('Este XML é de conhecimento de frete (CT-e), não de nota de compra de peças.');
      if (primeiro(doc, 'CompNfse') || primeiro(doc, 'Nfse')) throw new Error('Este XML é de nota de serviço (NFS-e), que não tem peças para o estoque.');
      throw new Error('Não encontrei uma nota fiscal (NF-e) neste arquivo.');
    }
    var chave = soDig(inf.getAttribute('Id')) || soDig(txt(doc, 'chNFe'));
    if (chave.length !== 44) throw new Error('Não encontrei a chave da nota no arquivo.');
    var ide = primeiro(inf, 'ide'), emit = primeiro(inf, 'emit'), dest = primeiro(inf, 'dest'), end = primeiro(emit, 'enderEmit');
    var prot = primeiro(doc, 'infProt'), cStat = prot ? txt(prot, 'cStat') : '';
    var itens = [];
    var dets = inf.getElementsByTagNameNS('*', 'det');
    for (var i = 0; i < dets.length; i++) {
      var d = dets[i], p = primeiro(d, 'prod'), imp = primeiro(d, 'imposto');
      var q = valor(p, 'qCom'), vProd = valor(p, 'vProd');
      var ipi = imp ? somaTags(imp, 'vIPI') : 0, st = imp ? somaTags(imp, 'vICMSST') : 0;
      var total = vProd + valor(p, 'vFrete') + valor(p, 'vSeg') + valor(p, 'vOutro') + ipi + st - valor(p, 'vDesc');
      var ean = soDig(txt(p, 'cEAN')) || soDig(txt(p, 'cEANTrib'));
      var uCom = txt(p, 'uCom').toUpperCase(), uTrib = txt(p, 'uTrib').toUpperCase(), qTrib = valor(p, 'qTrib');
      var fator = 1;
      if (uTrib && uCom && uTrib !== uCom && q > 0 && qTrib > q) { var f = qTrib / q; if (Math.abs(f - Math.round(f)) < 0.001 && f <= 1000) fator = Math.round(f); }
      itens.push({ n: i + 1, cod: txt(p, 'cProd'), ean: ean.length >= 8 ? ean : '', nome: txt(p, 'xProd'), ncm: soDig(txt(p, 'NCM')), cest: soDig(txt(p, 'CEST')),
        unidade: uCom || 'UN', unidadeTrib: uTrib, qtd: q, total: Math.round(total * 100) / 100, fator: fator });
    }
    if (!itens.length) throw new Error('A nota não tem itens.');
    var duplicatas = [], cobr = primeiro(inf, 'cobr'), dups = cobr ? cobr.getElementsByTagNameNS('*', 'dup') : [];
    for (var k = 0; k < dups.length; k++) {
      var vd = valor(dups[k], 'vDup'), dv = txt(dups[k], 'dVenc').slice(0, 10);
      if (vd > 0 && /^\d{4}-\d{2}-\d{2}$/.test(dv)) duplicatas.push({ documento: txt(dups[k], 'nDup'), vencimento: dv, valor: Math.round(vd * 100) / 100 });
    }
    return {
      duplicatas: duplicatas,
      chave: chave, modelo: txt(ide, 'mod'), numero: txt(ide, 'nNF'), serie: txt(ide, 'serie'), data: (txt(ide, 'dhEmi') || txt(ide, 'dEmi')).slice(0, 10),
      tipo: txt(ide, 'tpNF'), autorizada: cStat === '100' || cStat === '150', situacao: cStat, temProtocolo: !!prot,
      fornecedor: { cnpj: soDig(txt(emit, 'CNPJ') || txt(emit, 'CPF')), razao: txt(emit, 'xNome'), fantasia: txt(emit, 'xFant'), ie: txt(emit, 'IE'), telefone: soDig(txt(end, 'fone')),
        endereco: [txt(end, 'xLgr') + (txt(end, 'nro') ? ', ' + txt(end, 'nro') : ''), txt(end, 'xBairro'), txt(end, 'xMun') + (txt(end, 'UF') ? '/' + txt(end, 'UF') : '')].filter(Boolean).join(' - ') },
      destinatario: soDig(txt(dest, 'CNPJ') || txt(dest, 'CPF')),
      total: valor(primeiro(inf, 'ICMSTot'), 'vNF'), itens: itens
    };
  }

  /* ---------------- Qual produto do estoque é este item? ---------------- */
  function chaveNome(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function palavras(s) { return chaveNome(s).split(' ').filter(function (w) { return w.length > 1; }); }
  function parecido(a, b) {
    var A = palavras(a), B = palavras(b); if (!A.length || !B.length) return 0;
    var em = A.filter(function (w) { return B.indexOf(w) >= 0; }).length;
    return em / Math.max(A.length, B.length);
  }
  function sugerir(it, cnpj, produtos) {
    var ativos = produtos.filter(function (p) { return p.status !== 'INATIVO'; });
    var k = cnpj + ':' + it.cod, p;
    p = ativos.filter(function (x) { return it.cod && String(x.codigos_fornecedor || '').split(';').indexOf(k) >= 0; })[0];
    if (p) return { id: p.id_produto, como: 'código do fornecedor', certeza: true };
    p = it.ean && ativos.filter(function (x) { return soDig(x.codigo_barras) === it.ean; })[0];
    if (p) return { id: p.id_produto, como: 'código de barras', certeza: true };
    p = it.cod && ativos.filter(function (x) { return String(x.codigo_interno) === it.cod; })[0];
    if (p) return { id: p.id_produto, como: 'mesmo código', certeza: false };
    var melhor = null, nota = 0;
    ativos.forEach(function (x) { var s = parecido(it.nome, x.nome); if (s > nota) { nota = s; melhor = x; } });
    if (melhor && nota >= 0.6) return { id: melhor.id_produto, como: 'nome parecido', certeza: false };
    return null;
  }

  /* ---------------- Telas ---------------- */
  var CATS = [['PECAS', 'Peças'], ['ELETRICA', 'Peças elétricas'], ['LUBRIFICANTES', 'Lubrificantes'], ['ACESSORIOS', 'Acessórios'], ['PNEUS', 'Pneus'], ['OUTROS', 'Outros']];
  function categorias() { return CATS.concat(S.d.categorias.filter(function (c) { return c.tipo === 'PRODUTO'; }).map(function (c) { return [c.id_categoria, c.nome]; })); }
  var dataBR = function (s) { return s ? s.split('-').reverse().join('/') : ''; };
  var cnpjBR = function (c) { return c.length === 14 ? c.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5') : c; };
  var dinheiro = function (v) { return n2(v); };

  ACT['nota-xml'] = function () { telaInicio(null); };

  function telaInicio(chaveLida) {
    var m = modal({
      title: 'Entrada por nota fiscal', sub: 'Dá entrada de todas as peças da nota de compra de uma vez.',
      body: '<div class="nx-passo"><span class="nx-n">1</span><div><b>Escolha o arquivo XML da nota</b><p>O fornecedor manda junto com a nota, por e-mail ou WhatsApp. É o arquivo que termina em <b>.xml</b>.</p></div></div>' +
        '<label class="btn primary nx-grande" for="nxArq">' + ic('file') + 'Escolher arquivo XML</label><input type="file" id="nxArq" accept=".xml,text/xml,application/xml" hidden>' +
        '<div class="nx-msg" id="nxMsg"></div>' +
        '<div class="nx-sep"></div>' +
        '<div class="nx-passo"><span class="nx-n">' + ic('scan', 'sm') + '</span><div><b>Conferir pela nota em papel</b> <span class="small" style="color:var(--muted)">(opcional)</span>' +
        '<p>Leia o código de barras do papel para saber se esta nota já deu entrada e para conferir se o XML é dela.</p></div></div>' +
        '<div class="nx-chave"><input class="inp" id="nxChave" inputmode="numeric" maxlength="60" placeholder="Chave de 44 números" value="' + esc(chaveLida || '') + '">' +
        '<button class="btn" id="nxLer" type="button">' + ic('scan', 'sm') + 'Ler código</button></div>' +
        '<div class="nx-msg" id="nxConf"></div>' +
        '<p class="small nx-dica">Comprou sem nota? Use o botão <b>Entrada</b> ao lado do produto, na lista do estoque.</p>',
      foot: '<button class="btn ghost" data-close>Fechar</button>',
      onMount: function (el, close) {
        var msg = $('#nxMsg', el), conf = $('#nxConf', el), campo = $('#nxChave', el);
        function conferir() {
          var c = soDig(campo.value);
          if (!c) { conf.innerHTML = ''; return Promise.resolve(null); }
          if (c.length !== 44) { conf.innerHTML = '<span class="pill warn plain">A chave tem 44 números (tem ' + c.length + ')</span>'; return Promise.resolve(null); }
          conf.innerHTML = '<span class="spin"></span> Conferindo…';
          return api('estoque.nota.verificar', { chave: c }).then(function (r) {
            conf.innerHTML = r.lancada ? '<span class="pill bad plain">Esta nota já deu entrada em ' + dhBR(r.quando) + (r.por ? ' por ' + esc(r.por) : '') + '</span>'
              : '<span class="pill ok plain">Nota ' + Number(c.slice(25, 34)) + ' ainda não deu entrada. Agora escolha o XML dela.</span>';
            return r;
          }).catch(function (e) { conf.innerHTML = ''; erro(e); });
        }
        campo.addEventListener('input', function () { if (soDig(campo.value).length === 44) conferir(); });
        if (chaveLida) conferir();
        $('#nxLer', el).onclick = function () { lerCodigo(function (c) { campo.value = c; conferir(); }); };
        $('#nxArq', el).onchange = function (e) {
          var arq = e.target.files && e.target.files[0]; e.target.value = '';
          if (!arq) return;
          if (arq.size > 5 * 1024 * 1024) { msg.innerHTML = '<span class="pill bad plain">Arquivo grande demais para ser um XML de nota.</span>'; return; }
          msg.innerHTML = '<span class="spin"></span> Lendo a nota…';
          arq.text().then(function (t) {
            var nota = lerXml(t);
            var lida = soDig(campo.value);
            if (lida.length === 44 && lida !== nota.chave) throw new Error('Este XML é da nota ' + Number(nota.chave.slice(25, 34)) + ', mas o papel lido é da nota ' + Number(lida.slice(25, 34)) + '. Confira se escolheu o arquivo certo.');
            return api('estoque.nota.verificar', { chave: nota.chave }).then(function (r) {
              if (r.lancada) throw new Error('Esta nota (' + nota.numero + ') já deu entrada no estoque em ' + dhBR(r.quando) + (r.por ? ', por ' + r.por : '') + '.');
              close(); telaConferir(nota);
            });
          }).catch(function (er) { msg.innerHTML = '<span class="pill bad plain nx-erro">' + esc(er.message || String(er)) + '</span>'; });
        };
      }
    });
    return m;
  }

  /* Câmera: lê o código de barras do DANFE (ou o QR Code). Sem leitor no aparelho, digita-se a chave. */
  function lerCodigo(pronto) {
    if (!('BarcodeDetector' in window) || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
      toast('Este aparelho não lê código de barras pela câmera. Digite os 44 números da chave, que ficam embaixo do código de barras.', 'bad');
      var c = $('#nxChave'); if (c) c.focus();
      return;
    }
    var fluxo = null, parar = false;
    var m = modal({
      title: 'Ler código de barras da nota', sub: 'Aponte para o código de barras do alto da nota (DANFE).',
      body: '<div class="nx-cam"><video playsinline muted></video><div class="nx-mira"></div></div><p class="small" style="color:var(--muted);margin:10px 0 0">Deixe o celular deitado, com o código de barras ocupando a largura do quadro.</p>',
      foot: '<button class="btn ghost" data-close>Cancelar</button>',
      onClose: function () { parar = true; if (fluxo) fluxo.getTracks().forEach(function (t) { t.stop(); }); },
      onMount: function (el, close) {
        var video = $('video', el);
        window.BarcodeDetector.getSupportedFormats().then(function (fs) {
          var quero = ['code_128', 'itf', 'qr_code'].filter(function (f) { return fs.indexOf(f) >= 0; });
          if (!quero.length) throw new Error('sem formato');
          var det = new window.BarcodeDetector({ formats: quero });
          return navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } }, audio: false }).then(function (s) {
            fluxo = s; video.srcObject = s; return video.play().then(function () {
              (function passo() {
                if (parar) return;
                det.detect(video).then(function (r) {
                  for (var i = 0; i < r.length; i++) {
                    var v = r[i].rawValue || '', c = soDig(v).length === 44 ? soDig(v) : ((v.match(/\d{44}/) || [])[0] || '');
                    if (!c) { try { var p = new URL(v).searchParams.get('p'); c = p ? soDig(p.split('|')[0]) : ''; } catch (e) { } }
                    if (c.length === 44) { if (navigator.vibrate) navigator.vibrate(80); close(); pronto(c); return; }
                  }
                  setTimeout(passo, 200);
                }).catch(function () { setTimeout(passo, 300); });
              })();
            });
          });
        }).catch(function () { close(); toast('Não consegui abrir a câmera. Digite os 44 números da chave.', 'bad'); });
      }
    });
    return m;
  }

  function telaConferir(nota) {
    var cnpjOficina = soDig(cfg('EMPRESA_CNPJ', ''));
    var avisos = [];
    if (!nota.temProtocolo) avisos.push('Este XML não tem o protocolo de autorização da Sefaz. Confira com o fornecedor se a nota foi autorizada.');
    else if (!nota.autorizada) avisos.push('A Sefaz não autorizou esta nota (situação ' + esc(nota.situacao) + '). Confira com o fornecedor antes de dar entrada.');
    if (cnpjOficina && nota.destinatario && nota.destinatario !== cnpjOficina) avisos.push('Esta nota foi emitida para outro CNPJ (' + cnpjBR(nota.destinatario) + '), não para a sua empresa.');
    if (nota.tipo === '0') avisos.push('Esta é uma nota de entrada emitida pelo próprio fornecedor (devolução ou retorno). Confira se é mesmo uma compra.');

    var margem = Number(localStorage.getItem('patio_margem_nota')) || 80;
    var produtos = S.d.produtos, cnpj = nota.fornecedor.cnpj;
    var forn = S.d.fornecedores.filter(function (f) { return soDig(f.cnpj_cpf) === cnpj; })[0];
    var podeCriar = pode('PRODUTOS', 'CRIAR');
    var linhas = nota.itens.map(function (it) {
      var s = sugerir(it, cnpj, produtos);
      return { it: it, acao: s ? 'VINCULAR' : (podeCriar ? 'NOVO' : ''), id: s ? s.id : '', como: s ? s.como : '', certeza: s ? s.certeza : false, fator: it.fator, preco: '', cat: /bater|alternad|arranq|rele|relé|fusiv|lampad|farol|chicote|fio |sensor|bobina|regulador|motor de partida|escova/i.test(it.nome) ? 'ELETRICA' : 'PECAS' };
    });
    var opcoesProdutos = produtos.filter(function (p) { return p.status !== 'INATIVO'; }).slice().sort(function (a, b) { return String(a.nome).localeCompare(b.nome, 'pt-BR'); })
      .map(function (p) { return '<option value="' + esc(p.id_produto) + '">' + esc(p.nome) + (p.codigo_interno ? ' · ' + esc(p.codigo_interno) : '') + '</option>'; }).join('');
    var optCats = categorias().map(function (c) { return '<option value="' + esc(c[0]) + '">' + esc(c[1]) + '</option>'; }).join('');

    function custoUn(l) { var q = num(l.it.qtd) * (num(l.fator) || 1); return q > 0 ? l.it.total / q : 0; }
    function precoSugerido(l) { var c = custoUn(l) * (1 + margem / 100); return c > 0 ? Math.ceil(c * 10) / 10 : ''; }

    function cartao(l, i) {
      var it = l.it, q = num(it.qtd), un = esc(it.unidade);
      var destino = '<select class="inp nx-dest" data-i="' + i + '">' + (podeCriar ? '<option value="NOVO">+ Cadastrar como produto novo</option>' : '') +
        '<option value="IGNORAR">Não dar entrada neste item</option><optgroup label="Produtos do estoque">' + opcoesProdutos + '</optgroup></select>';
      return '<div class="nx-item" data-i="' + i + '">' +
        '<div class="nx-it-top"><div class="nx-it-nome"><b>' + esc(it.nome) + '</b><span class="sub">' + (it.cod ? 'Cód. ' + esc(it.cod) : '') + (it.ean ? ' · EAN ' + esc(it.ean) : '') + (it.ncm ? ' · NCM ' + esc(it.ncm) : '') + '</span></div>' +
        '<div class="nx-it-val"><b>' + brl(it.total) + '</b><span class="sub">' + nint(q) + ' ' + un + '</span></div></div>' +
        '<div class="nx-grid">' +
          '<div class="field"><label>Vai para</label>' + destino + '<span class="hint nx-como" data-i="' + i + '"></span></div>' +
          '<div class="field nx-fator"><label>Cada ' + un + ' tem</label><div class="nx-fator-in"><input class="inp" data-f="' + i + '" inputmode="decimal" value="' + esc(String(l.fator).replace('.', ',')) + '"><span>un.</span></div></div>' +
          '<div class="field nx-novo" data-n="' + i + '"><label>Preço de venda (R$)</label><input class="inp" data-p="' + i + '" inputmode="decimal"></div>' +
          '<div class="field nx-novo" data-n="' + i + '"><label>Categoria</label><select class="inp" data-c="' + i + '">' + optCats + '</select></div>' +
        '</div><div class="nx-resumo" data-r="' + i + '"></div></div>';
    }

    var m = modal({
      cls: 'wide', sticky: true, title: 'Conferir a nota ' + esc(nota.numero),
      sub: esc(nota.fornecedor.fantasia || nota.fornecedor.razao) + ' · ' + cnpjBR(cnpj) + ' · ' + dataBR(nota.data),
      body: (avisos.length ? '<div class="nx-avisos">' + avisos.map(function (a) { return '<div>' + ic('alert', 'sm') + '<span>' + a + '</span></div>'; }).join('') + '</div>' : '') +
        '<div class="nx-topo"><div><span class="sub">Fornecedor</span><b>' + esc(nota.fornecedor.fantasia || nota.fornecedor.razao) + '</b><span class="sub">' + (forn ? 'Já cadastrado' : 'Será cadastrado agora') + '</span></div>' +
        '<div><span class="sub">Itens</span><b>' + nota.itens.length + '</b></div><div><span class="sub">Total da nota</span><b>' + brl(nota.total) + '</b></div>' +
        (podeCriar ? '<div class="field nx-margem"><label>Margem para produtos novos</label><div class="nx-fator-in"><input class="inp" id="nxMargem" inputmode="decimal" value="' + margem + '"><span>%</span></div></div>' : '') + '</div>' +
        '<p class="small nx-dica">Confira cada item. Quando o fornecedor vende em caixa ou pacote, informe quantas unidades vêm em cada um: o estoque entra em unidades.</p>' +
        '<div class="nx-itens">' + linhas.map(cartao).join('') + '</div>' + blocoPagar(nota),
      foot: '<button class="btn ghost" data-close>Cancelar</button><span class="sp"></span><button class="btn primary" id="nxOk">' + ic('check') + 'Dar entrada</button>',
      onMount: function (el, close) {
        function atualizar(i) {
          var l = linhas[i], card = $('.nx-item[data-i="' + i + '"]', el);
          $$('.nx-novo[data-n="' + i + '"]', el).forEach(function (x) { x.style.display = l.acao === 'NOVO' ? '' : 'none'; });
          $('.nx-fator', card).style.display = l.acao === 'IGNORAR' ? 'none' : '';
          var p = l.acao === 'VINCULAR' && by('produtos', 'id_produto', l.id), q = num(l.it.qtd) * (num(l.fator) || 1);
          $('.nx-como', card).innerHTML = l.acao === 'VINCULAR' && l.como ? (l.certeza ? '<span style="color:var(--ok)">Achado pelo ' + l.como + '</span>' : '<span style="color:var(--warn)">Sugerido pelo ' + l.como + ': confira</span>') : '';
          card.classList.toggle('ignorar', l.acao === 'IGNORAR');
          card.classList.toggle('confira', l.acao === 'VINCULAR' && !l.certeza);
          $('[data-r="' + i + '"]', el).innerHTML = l.acao === 'IGNORAR' ? 'Não entra no estoque.' :
            'Entram <b>' + nint(q) + ' ' + esc(p ? p.unidade_medida || 'UN' : (l.fator > 1 ? 'UN' : l.it.unidade)) + '</b> a ' + brl(custoUn(l)) + ' cada' + (p ? ' · estoque de ' + esc(p.nome) + ': ' + nint(p.estoque_atual) + ' → ' + nint(num(p.estoque_atual) + q) : '');
        }
        linhas.forEach(function (l, i) {
          var sel = $('select.nx-dest[data-i="' + i + '"]', el);
          sel.value = l.acao === 'VINCULAR' ? l.id : (l.acao || 'IGNORAR');
          $('[data-c="' + i + '"]', el).value = l.cat;
          var pr = $('[data-p="' + i + '"]', el); pr.value = String(precoSugerido(l)).replace('.', ',');
          sel.onchange = function () { var v = sel.value; if (v === 'NOVO' || v === 'IGNORAR') { l.acao = v; l.id = ''; } else { l.acao = 'VINCULAR'; l.id = v; l.como = ''; l.certeza = true; } atualizar(i); };
          $('[data-f="' + i + '"]', el).oninput = function () { l.fator = num(this.value) || 1; if (!pr.dataset.tocado) pr.value = String(precoSugerido(l)).replace('.', ','); atualizar(i); };
          pr.oninput = function () { pr.dataset.tocado = '1'; };
          atualizar(i);
        });
        var mg = $('#nxMargem', el);
        if (mg) mg.oninput = function () {
          margem = Math.max(0, num(mg.value)); try { localStorage.setItem('patio_margem_nota', String(margem)); } catch (e) { }
          linhas.forEach(function (l, i) { var pr = $('[data-p="' + i + '"]', el); if (!pr.dataset.tocado) pr.value = String(precoSugerido(l)).replace('.', ','); });
        };
        $('#nxOk', el).onclick = function () {
          var faltando = [];
          var itens = linhas.map(function (l, i) {
            var o = { acao: l.acao, id_produto: l.id, cod: l.it.cod, ean: l.it.ean, nome: l.it.nome, ncm: l.it.ncm, cest: l.it.cest, unidade: l.fator > 1 ? 'UN' : l.it.unidade,
              qtd_nota: l.it.qtd, fator: num(l.fator) || 1, custo_total: l.it.total };
            if (l.acao === 'NOVO') { o.preco_venda = num($('[data-p="' + i + '"]', el).value); o.id_categoria = $('[data-c="' + i + '"]', el).value; if (!(o.preco_venda > 0)) faltando.push(i); }
            if (!l.acao) faltando.push(i);
            return o;
          });
          $$('.nx-item', el).forEach(function (c) { c.classList.remove('falta'); });
          if (faltando.length) {
            faltando.forEach(function (i) { $('.nx-item[data-i="' + i + '"]', el).classList.add('falta'); });
            $('.nx-item[data-i="' + faltando[0] + '"]', el).scrollIntoView({ block: 'center', behavior: 'smooth' });
            return toast('Falta o preço de venda de ' + faltando.length + (faltando.length > 1 ? ' itens novos.' : ' item novo.'), 'bad');
          }
          if (!itens.some(function (o) { return o.acao !== 'IGNORAR'; })) return toast('Nenhum item para dar entrada.', 'bad');
          var contasPagar = lerPagar(el, nota);
          if (contasPagar === null) return;
          var btn = this;
          busy(btn, function () {
            return api('estoque.nota', { chave: nota.chave, numero: nota.numero, serie: nota.serie, data: nota.data, fornecedor: nota.fornecedor, itens: itens, contas_pagar: contasPagar }).then(function (r) {
              (r.produtos || []).forEach(function (p) { upsert('produtos', 'id_produto', p); });
              if (r.fornecedor) upsert('fornecedores', 'id_fornecedor', r.fornecedor);
              close();
              toast('Entrada feita: ' + r.itens + (r.itens > 1 ? ' itens' : ' item') + (r.criados ? ', ' + r.criados + ' produto(s) novo(s)' : '') + (r.contas_pagar ? ' e ' + r.contas_pagar + ' conta(s) a pagar' : '') + '.');
              render(); recarregar(true).catch(function () { });
            });
          });
        };
      }
    });
    return m;
  }

  /* Boletos da nota: viram contas a pagar (só se a pessoa pode lançar contas a pagar). */
  function blocoPagar(nota) {
    if (!pode('CONTAS_PAGAR', 'CRIAR')) return '';
    var d = nota.duplicatas || [];
    if (d.length) return '<div class="nx-pagar"><label class="chk"><input type="checkbox" id="nxPagar" checked> Lançar ' + (d.length > 1 ? 'os ' + d.length + ' boletos' : 'o boleto') + ' desta nota em Contas a pagar</label>' +
      '<div class="nx-dups">' + d.map(function (x) { return '<div><span>' + (x.documento ? 'Nº ' + esc(x.documento) + ' · ' : '') + 'vence ' + dataBR(x.vencimento) + '</span><b>' + brl(x.valor) + '</b></div>'; }).join('') + '</div></div>';
    var v30 = (function () { var t = new Date(); t.setDate(t.getDate() + 30); return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); })();
    return '<div class="nx-pagar"><label class="chk"><input type="checkbox" id="nxPagar"> A nota ficou para pagar depois: lançar ' + brl(nota.total) + ' em Contas a pagar</label>' +
      '<div class="field nx-venc" style="display:none;max-width:220px"><label for="nxVenc">Vence em</label><input class="inp" type="date" id="nxVenc" value="' + v30 + '"></div></div>';
  }
  function lerPagar(el, nota) {
    var ck = $('#nxPagar', el);
    if (!ck || !ck.checked) return [];
    if ((nota.duplicatas || []).length) return nota.duplicatas;
    var v = $('#nxVenc', el).value;
    if (!v) { toast('Informe quando vence a conta da nota.', 'bad'); return null; }
    return [{ documento: nota.numero, vencimento: v, valor: nota.total }];
  }
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'nxPagar') { var b = e.target.closest('.nx-pagar'), f = b && $('.nx-venc', b); if (f) f.style.display = e.target.checked ? '' : 'none'; }
  });

  /* Entrada sem nota: escolhe o produto e abre a movimentação de sempre. */
  ACT['mov-escolher'] = function () {
    var ps = S.d.produtos.filter(function (p) { return p.status !== 'INATIVO'; }).sort(function (a, b) { return String(a.nome).localeCompare(b.nome, 'pt-BR'); });
    if (!ps.length) return toast('Cadastre o produto primeiro, em Serviços e peças.', 'bad');
    var m = modal({
      title: 'Entrada sem nota', sub: 'Escolha o produto que chegou.',
      body: '<input class="inp" id="nxBusca" placeholder="Buscar produto ou código…" autofocus><div class="nx-lista" id="nxLista"></div>',
      foot: '<button class="btn ghost" data-close>Cancelar</button>',
      onMount: function (el, close) {
        function desenhar() {
          var t = chaveNome($('#nxBusca', el).value);
          $('#nxLista', el).innerHTML = ps.filter(function (p) { return !t || chaveNome(p.nome + ' ' + p.codigo_interno + ' ' + p.codigo_barras).indexOf(t) >= 0; }).slice(0, 40)
            .map(function (p) { return '<button type="button" class="nx-op" data-id="' + esc(p.id_produto) + '"><b>' + esc(p.nome) + '</b><span class="sub">' + esc(p.codigo_interno || '') + ' · estoque ' + nint(p.estoque_atual) + ' ' + esc(p.unidade_medida || 'UN') + '</span></button>'; }).join('') || '<p class="small" style="color:var(--muted)">Nada encontrado.</p>';
        }
        $('#nxBusca', el).oninput = desenhar; desenhar();
        $('#nxLista', el).onclick = function (e) { var b = e.target.closest('[data-id]'); if (!b) return; close(); ACT['mov']({ id: b.dataset.id, t: 'ENTRADA' }); };
      }
    });
    return m;
  };

  window.PatioNota = { lerXml: lerXml, sugerir: sugerir };

  var css = document.createElement('style');
  css.textContent = [
    '.nx-passo{display:flex;gap:12px;align-items:flex-start;margin-bottom:12px}.nx-passo p{margin:2px 0 0;color:var(--text-2);font-size:13.5px}',
    '.nx-n{flex:none;width:28px;height:28px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;font-weight:700}',
    '.nx-grande{width:100%;justify-content:center;height:48px;font-size:15px}.nx-msg{margin-top:10px;min-height:4px}.nx-msg .pill{height:auto;white-space:normal;padding:6px 10px;line-height:1.35}',
    '.nx-sep{height:1px;background:var(--line);margin:18px 0}.nx-chave{display:flex;gap:8px}.nx-chave .inp{flex:1;min-width:0}.nx-dica{color:var(--muted);margin:14px 0 0}',
    '.nx-avisos{display:grid;gap:8px;margin-bottom:12px}.nx-avisos div{display:flex;gap:8px;align-items:flex-start;padding:10px 12px;border-radius:var(--r-md,10px);background:var(--warn-bg);color:var(--warn);font-size:13.5px;font-weight:600}',
    '.nx-topo{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:flex-end;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface-2,var(--surface))}.nx-topo>div{display:flex;flex-direction:column;min-width:0}',
    '.nx-topo .sub{font-size:12px;color:var(--muted)}.nx-topo b{font-size:15px}.nx-margem{max-width:170px}',
    '.nx-pagar{margin-top:14px;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r-lg);background:var(--surface-2,var(--surface))}.nx-dups>div{display:flex;justify-content:space-between;padding:6px 0 0 26px;font-size:13.5px}',
    '.nx-itens{display:grid;gap:10px;margin-top:10px}.nx-item{border:1px solid var(--line);border-radius:var(--r-lg);padding:12px;background:var(--surface)}',
    '.nx-item.confira{border-color:var(--warn)}.nx-item.falta{border-color:var(--bad);box-shadow:0 0 0 3px var(--bad-bg)}.nx-item.ignorar{opacity:.6}',
    '.nx-it-top{display:flex;gap:12px;justify-content:space-between}.nx-it-nome{min-width:0}.nx-it-nome b{display:block;overflow-wrap:anywhere}.nx-it-nome .sub,.nx-it-val .sub{display:block;font-size:12px;color:var(--muted)}',
    '.nx-it-val{text-align:right;white-space:nowrap}.nx-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:10px;margin-top:10px}',
    '@media (max-width:720px){.nx-grid{grid-template-columns:1fr 1fr}.nx-grid>.field:first-child{grid-column:1/-1}}',
    '.nx-fator-in{display:flex;align-items:center;gap:6px}.nx-fator-in .inp{min-width:0}.nx-fator-in span{color:var(--muted);font-size:13px}',
    '.nx-resumo{margin-top:8px;font-size:13px;color:var(--text-2)}',
    '.nx-cam{position:relative;border-radius:var(--r-lg);overflow:hidden;background:#111;aspect-ratio:4/3}.nx-cam video{width:100%;height:100%;object-fit:cover;display:block}',
    '.nx-mira{position:absolute;left:8%;right:8%;top:38%;height:24%;border:3px solid var(--accent);border-radius:12px;box-shadow:0 0 0 999px rgba(0,0,0,.35)}',
    '.nx-lista{display:grid;gap:6px;margin-top:10px;max-height:50vh;overflow:auto}.nx-op{display:block;text-align:left;width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:var(--r-md,10px);background:var(--surface);color:var(--text)}',
    '.nx-op:hover{border-color:var(--accent)}.nx-op .sub{display:block;font-size:12px;color:var(--muted)}'
  ].join('\n');
  document.head.appendChild(css);
})();
