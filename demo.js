/* Pátio - demonstração: o app inteiro na memória do navegador, com dados inventados. Nada é gravado nem enviado.
   Desenvolvido por Adilton Andre. (c) 2026 Todos os direitos reservados. */
'use strict';
var Demo = (function () {
  var T, seq, adiante;
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function local(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + 'T' + d.toTimeString().slice(0, 8); }
  var loja = {
    all: function (t) { return T[t] || (T[t] = []); },
    insertMany: function (t, l) { return l.map(function (o) { var c = {}; Core.SCHEMA[t].forEach(function (k) { c[k] = o[k] === undefined || o[k] === null ? '' : o[k]; }); loja.all(t).push(c); return c; }); },
    insert: function (t, o) { return loja.insertMany(t, [o])[0]; },
    update: function (t, id, p) { var l = loja.all(t), k = Core.PK[t], i = l.findIndex(function (x) { return x[k] === id; }); if (i < 0) throw Core.Erro('Registro não encontrado.'); return l[i] = Object.assign({}, l[i], p); },
    removeWhere: function (t, f) { var a = loja.all(t); T[t] = a.filter(function (x) { return !f(x); }); return a.length - T[t].length; },
    uuid: function () { return 'demo-' + (++seq); }, now: function () { return local(new Date(Date.now() + adiante)); },
    hashPassword: function () { return { senha_hash: '', salt: '', hash_versao: 3 }; }, setSecret: function () { }, hasSecret: function () { return false; }
  };
  function eu() { return T.USUARIOS[0]; }
  function faz(a, d) { return Core.handle(loja, eu(), a, copia(d || {})); }
  function dia(n) { adiante = n * 864e5; }
  function semear() {
    T = {}; seq = 0; adiante = 0;
    [['Rafael Lima', 'dono', 'ADMIN'], ['Marina Alves', 'marina', 'ATENDENTE'], ['Diego Rocha', 'diego', 'MECANICO'], ['Paulo Nunes', 'paulo', 'MECANICO']].forEach(function (u, i) { loja.insert('USUARIOS', { id_usuario: 'USR-' + i, nome: u[0], login: u[1], perfil_id: u[2], status: 'ATIVO', google: i ? '' : 'x', criado_em: loja.now(), ultimo_login: loja.now() }); });
    var conf = { EMPRESA_NOME_FANTASIA: 'Oficina Modelo', EMPRESA_CNPJ: '11222333000181', EMPRESA_ENDERECO: 'Av. Principal, 100', EMPRESA_CIDADE_UF: 'Sua Cidade / RO', EMPRESA_TELEFONE: '(00) 3000-0000', EMPRESA_HORARIO: 'Seg a sex, 7h30 às 18h', ORCAMENTO_VALIDADE_DIAS: '15',
      PDF_TERMOS_CONDICOES: 'Garantia de 90 dias para peças e serviços.', PDF_RODAPE_TEXTO: 'Obrigado pela preferência!', PIX_TIPO_CHAVE: 'EMAIL', PIX_CHAVE: 'pix@exemplo.com.br', PIX_NOME: 'OFICINA MODELO', PIX_CIDADE: 'SUA CIDADE', FISCAL_PROVEDOR: 'NENHUM', IMPRESSAO_LARGURA_CUPOM: '80' };
    Object.keys(conf).forEach(function (k) { loja.insert('CONFIGURACOES', { id_config: 'C' + k, chave: k, valor: conf[k], categoria: 'DEMO' }); });
    dia(-150); faz('catalogo.padrao');
    loja.all('PRODUTOS').forEach(function (p, i) { loja.update('PRODUTOS', p.id_produto, { estoque_atual: i % 9 === 4 ? 1 : i % 9 === 7 ? 0 : 12 + i % 20 }); });
    function emDias(n) { return local(new Date(Date.now() + n * 864e5)).slice(0, 10); }
    var aniv = { 0: 0, 1: 4, 3: 12, 5: -2, 7: 21 }, rev = { 0: -6, 7: 3 };
    var nomes = ['Ana Beatriz Souza', 'Carlos Menezes', 'Fernanda Dias', 'João Pedro Reis', 'Luciana Prado', 'Marcos Vieira', 'Transportes Estrela', 'Sílvia Campos'];
    var carros = [['VW', 'Gol 1.0', 'Prata'], ['Fiat', 'Strada 1.4', 'Branca'], ['Chevrolet', 'Onix 1.0', 'Preto'], ['Toyota', 'Hilux 2.8', 'Prata'], ['Honda', 'Fit 1.5', 'Cinza'], ['Ford', 'Ka 1.0', 'Vermelho'], ['Renault', 'Master 2.3', 'Branca'], ['Hyundai', 'HB20 1.0', 'Azul']];
    var cs = nomes.map(function (n, i) { return faz('cadastro.salvar', { entidade: 'CLIENTES', registro: { nome_razao: n, tipo_pessoa: i === 6 ? 'PJ' : 'PF', whatsapp: '0090000000' + i, cidade: 'Sua Cidade', estado: 'RO', data_nascimento: aniv[i] === undefined ? '' : '-' + emDias(aniv[i]).slice(4), aceita_mensagens: i % 3 ? 'SIM' : '' } }).registro; });
    var vs = carros.map(function (c, i) { return faz('cadastro.salvar', { entidade: 'VEICULOS', registro: { id_cliente: cs[i].id_cliente, placa: 'DEM' + i + 'A1' + i, marca: c[0], modelo: c[1], cor: c[2], ano_fab: 2014 + i, ano_mod: 2015 + i, km_atual: 38000 + i * 9100, combustivel: i === 3 || i === 6 ? 'DIESEL' : 'FLEX', proxima_revisao: rev[i] === undefined ? '' : emDias(rev[i]) } }).registro; });
    faz('cadastro.salvar', { entidade: 'FORNECEDORES', registro: { razao_social: 'Distribuidora de Peças Exemplo', nome_fantasia: 'Peças Exemplo', contato_responsavel: 'Rita' } });
    var pr = loja.all('PRODUTOS'), sv = loja.all('SERVICOS');
    function itens(i) {
      var s = sv[i % sv.length], p = pr[(i * 3) % pr.length], l = [{ tipo_item: 'SERVICO', id_referencia: s.id_servico, quantidade: 1, valor_unitario: s.valor_mao_obra }];
      if (loja.all('PRODUTOS').find(function (x) { return x.id_produto === p.id_produto; }).estoque_atual > 3) l.push({ tipo_item: 'PRODUTO', id_referencia: p.id_produto, quantidade: 1 + i % 2, valor_unitario: p.preco_venda });
      return l;
    }
    function os(i, mec) { return faz('os.salvar', { os: { id_cliente: cs[i % 8].id_cliente, id_veiculo: vs[i % 8].id_veiculo, km_entrada: vs[i % 8].km_atual, id_mecanico_responsavel: mec || (i % 2 ? 'Diego Rocha' : 'Paulo Nunes'), descricao_problema: ['Barulho na suspensão', 'Revisão dos 40 mil km', 'Freio rangendo', 'Troca de óleo e filtros'][i % 4], previsao_entrega: local(new Date(Date.now() + adiante + 2 * 864e5)).slice(0, 10) }, itens: itens(i) }).os; }
    for (var i = 0; i < 26; i++) {
      dia(-140 + i * 5.3); var o = os(i);
      faz('os.finalizar', { id: o.id_ordem_servico, pagamentos: [i === 24 ? { forma_pagamento: 'A_PRAZO', valor: o.valor_total_final, total_parcelas: 2 } : { forma_pagamento: ['PIX', 'CARTAO_CREDITO', 'DINHEIRO', 'CARTAO_DEBITO'][i % 4], valor: o.valor_total_final }] });
    }
    dia(0); faz('caixa.abrir', { saldo_inicial: 150 });
    ['ABERTA', 'ABERTA', 'EM_EXECUCAO', 'EM_EXECUCAO', 'AGUARDANDO_PECA', 'PRONTA'].forEach(function (s, i) { dia(-i * .4); var o = os(i + 1); if (s !== 'ABERTA') faz('os.status', { id: o.id_ordem_servico, status: s }); });
    dia(0); faz('venda.rapida', { itens: [{ tipo_item: 'PRODUTO', id_referencia: pr[0].id_produto, quantidade: 1, valor_unitario: pr[0].preco_venda }], pagamentos: [{ forma_pagamento: 'DINHEIRO', valor: pr[0].preco_venda }] });
    [2, 5].forEach(function (n) { faz('orc.salvar', { orcamento: { id_cliente: cs[n].id_cliente, id_veiculo: vs[n].id_veiculo, descricao_problema: 'Orçamento de revisão', condicoes_pagamento: 'Pix ou cartão em até 3x' }, itens: itens(n + 5) }); });
    faz('receber.salvar', { conta: { descricao: 'Aluguel do box 2', id_cliente: cs[6].id_cliente, valor: 600, data_vencimento: emDias(5) }, vezes: 3, modo: 'MENSAL' });
    faz('receber.salvar', { conta: { descricao: 'Venda de sucata', valor: 280, data_vencimento: emDias(-3) } });
    faz('pagar.salvar', { conta: { descricao: 'Aluguel do galpão', categoria: 'ALUGUEL', valor: 1500, data_vencimento: emDias(4) } });
    faz('promo.salvar', { promocao: { titulo: 'Troca de óleo com filtro grátis', texto: 'Trocando o óleo nesta semana, o filtro é por nossa conta.', valida_ate: emDias(7) } });
  }
  return {
    comecar: function () { semear(); S.demo = true; S.token = null; S.marca = null; S.f = {}; S.q = {}; S.editing = false; S.d = null; history.replaceState(null, '', linkApp() + '#/painel'); return iniciar(); },
    api: function (acao, dados) {
      return new Promise(function (ok, no) {
        setTimeout(function () {
          var antes = copia(T);
          try {
            if (acao === 'novidadesVistas') return ok(null);
            if (acao.indexOf('fiscal.') === 0) throw Core.Erro('Na demonstração não dá para emitir nota.');
            var r = copia(faz(acao, dados) || null);
            if (acao === 'bootstrap') Object.assign(r, { licenca: { situacao: 'ativa', pode: true, validade: '', limiteUsuarios: 0 }, codigo_oficina: 'DEMO00', novidades: { mostrar: false, lista: [] } });
            ok(r);
          } catch (e) { T = antes; no(e); }
        }, 60);
      });
    },
    loja: loja
  };
})();
