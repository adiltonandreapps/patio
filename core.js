/* Pátio — Gestão de oficina · Desenvolvido por Adilton Andre (adiltonandre@gmail.com) · github.com/adiltonandreapps */
/**
 * Pátio — Núcleo de regras de negócio
 * ------------------------------------------------------------------
 * Este arquivo roda IGUAL no servidor (Google Apps Script, V8) e na
 * demonstração do navegador. Ele não conhece planilhas: recebe um
 * "store" (camada de dados) e um usuário já autenticado.
 *
 * store = {
 *   all(tabela)                -> array de objetos
 *   insert(tabela, obj)        -> obj
 *   insertMany(tabela, lista)  -> lista
 *   update(tabela, id, patch)  -> obj
 *   removeWhere(tabela, fn)    -> qtd removida
 *   uuid()                     -> string
 *   now()                      -> ISO string
 *   hashPassword(senha)        -> {senha_hash, salt, hash_versao}
 *   setSecret(chave, valor) / hasSecret(chave)
 * }
 */
var Core = (function () {
  'use strict';

  /* ================================================================
   * ESQUEMA (mantém as colunas da planilha original + novas colunas)
   * ================================================================ */
  var SCHEMA = {
    CONFIGURACOES: ['id_config', 'chave', 'valor', 'categoria', 'atualizado_em', 'atualizado_por'],
    USUARIOS: ['id_usuario', 'nome', 'email', 'login', 'senha_hash', 'salt', 'perfil_id', 'status', 'ultimo_login', 'criado_em', 'hash_versao', 'trocar_senha', 'google', 'pin', 'novidades_vista'],
    PERMISSOES: ['id_permissao', 'perfil_id', 'recurso', 'acao', 'permitido'],
    CLIENTES: ['id_cliente', 'tipo_pessoa', 'nome_razao', 'cpf_cnpj', 'telefone', 'whatsapp', 'email', 'cep', 'logradouro', 'numero', 'bairro', 'cidade', 'estado', 'complemento', 'observacoes', 'status', 'criado_em', 'atualizado_em', 'inscricao_estadual', 'data_nascimento', 'aceita_mensagens'],
    VEICULOS: ['id_veiculo', 'id_cliente', 'placa', 'marca', 'modelo', 'ano_fab', 'ano_mod', 'cor', 'combustivel', 'km_atual', 'chassi', 'renavam', 'observacoes', 'status', 'criado_em', 'atualizado_em', 'proxima_revisao'],
    SERVICOS: ['id_servico', 'codigo', 'nome', 'id_categoria', 'descricao', 'valor_mao_obra', 'tempo_estimado_min', 'status', 'criado_em', 'codigo_servico_municipal', 'aliquota_iss', 'atualizado_em'],
    PRODUTOS: ['id_produto', 'codigo_interno', 'codigo_barras', 'nome', 'descricao', 'id_categoria', 'fabricante', 'id_fornecedor_padrao', 'custo_aquisicao', 'preco_venda', 'margem_lucro_pct', 'estoque_atual', 'estoque_minimo', 'localizacao', 'unidade_medida', 'status', 'criado_em', 'ncm', 'cest', 'cfop', 'origem', 'csosn', 'atualizado_em', 'codigos_fornecedor'],
    FORNECEDORES: ['id_fornecedor', 'razao_social', 'nome_fantasia', 'cnpj_cpf', 'inscricao_estadual', 'telefone', 'whatsapp', 'email', 'endereco_completo', 'contato_responsavel', 'status', 'criado_em', 'atualizado_em'],
    ESTOQUE: ['id_estoque', 'id_produto', 'saldo_anterior', 'saldo_atual', 'valor_medio_custo', 'ultima_movimentacao_em'],
    MOVIMENTACOES_ESTOQUE: ['id_movimentacao', 'id_produto', 'tipo', 'quantidade', 'custo_unitario', 'id_origem', 'id_usuario', 'motivo', 'data_hora', 'saldo_apos', 'nome_usuario'],
    ORCAMENTOS: ['id_orcamento', 'numero_sequencial', 'id_cliente', 'id_veiculo', 'km_veiculo', 'id_atendente', 'status', 'data_emissao', 'data_validade', 'descricao_problema', 'diagnostico', 'subtotal_servicos', 'subtotal_produtos', 'valor_desconto', 'valor_acrescimo', 'valor_total', 'condicoes_pagamento', 'token_aprovacao_externa', 'pdf_drive_id', 'motivo_reprovacao', 'criado_em', 'atualizado_em', 'id_ordem_servico'],
    ITENS_ORCAMENTO: ['id_item_orcamento', 'id_orcamento', 'tipo_item', 'id_referencia', 'codigo_historico', 'descricao_historica', 'quantidade', 'valor_unitario_historico', 'desconto_unitario', 'valor_total_item'],
    ORDENS_SERVICO: ['id_ordem_servico', 'numero_sequencial', 'id_orcamento_origem', 'id_cliente', 'id_veiculo', 'km_entrada', 'id_mecanico_responsavel', 'data_entrada', 'previsao_entrega', 'data_conclusao', 'status', 'obs_internas', 'obs_cliente', 'valor_total_final', 'criado_em', 'tipo', 'descricao_problema', 'diagnostico', 'subtotal_servicos', 'subtotal_produtos', 'valor_desconto', 'valor_acrescimo', 'status_pagamento', 'atualizado_em', 'id_atendente'],
    ITENS_ORDEM_SERVICO: ['id_item_os', 'id_ordem_servico', 'tipo_item', 'id_referencia', 'descricao_historica', 'quantidade', 'valor_unitario', 'valor_total', 'status_execucao', 'codigo_historico', 'desconto_unitario'],
    PAGAMENTOS: ['id_pagamento', 'id_ordem_servico', 'forma_pagamento', 'parcela_atual', 'total_parcelas', 'valor_parcela', 'data_vencimento', 'data_pagamento', 'status', 'id_usuario_recebimento', 'valor_recebido', 'valor_troco', 'criado_em', 'id_caixa', 'forma_recebimento', 'txid', 'estornado_em', 'descricao', 'id_cliente', 'documento', 'obs', 'id_grupo'],
    CAIXA: ['id_caixa', 'numero', 'status', 'aberto_em', 'aberto_por', 'saldo_inicial', 'fechado_em', 'fechado_por', 'esperado_dinheiro', 'contado_dinheiro', 'diferenca', 'resumo_json', 'observacao'],
    ARQUIVOS: ['id_arquivo', 'chave', 'parte', 'dados', 'atualizado_em'],
    CAIXA_MOVIMENTOS: ['id_movimento', 'id_caixa', 'tipo', 'valor', 'motivo', 'data_hora', 'usuario'],
    CONTAS_PAGAR: ['id_conta', 'descricao', 'id_fornecedor', 'categoria', 'valor', 'data_vencimento', 'data_pagamento', 'valor_pago', 'status', 'forma_pagamento', 'documento', 'parcela', 'total_parcelas', 'id_grupo', 'id_origem', 'obs', 'id_caixa', 'id_usuario', 'criado_em', 'atualizado_em'],
    PROMOCOES: ['id_promocao', 'titulo', 'texto', 'valida_ate', 'status', 'criado_em', 'atualizado_em', 'id_usuario'],
    MENSAGENS: ['id_mensagem', 'tipo', 'id_cliente', 'id_veiculo', 'referencia', 'data_hora', 'id_usuario'],
    CATEGORIAS: ['id_categoria', 'tipo', 'nome', 'descricao', 'status'],
    AUDITORIA: ['id_log', 'data_hora', 'id_usuario', 'nome_usuario', 'modulo', 'acao', 'ip_origem', 'detalhes_json'],
    NUMERACAO: ['tipo_documento', 'ano', 'ultimo_numero', 'prefixo'],
    ANEXOS: ['id_anexo', 'entidade_tipo', 'entidade_id', 'drive_file_id', 'nome_arquivo', 'mime_type', 'tamanho_bytes', 'url_visualizacao', 'criado_em', 'criado_por'],
    DOCUMENTOS_FISCAIS: ['id_documento', 'id_ordem_servico', 'modelo', 'provedor', 'ambiente', 'referencia', 'status', 'numero', 'serie', 'chave', 'protocolo', 'url_danfe', 'url_xml', 'mensagem', 'valor_total', 'criado_em', 'atualizado_em', 'id_usuario']
  };

  var PK = {
    CONFIGURACOES: 'id_config', USUARIOS: 'id_usuario', PERMISSOES: 'id_permissao', CLIENTES: 'id_cliente',
    VEICULOS: 'id_veiculo', SERVICOS: 'id_servico', PRODUTOS: 'id_produto', FORNECEDORES: 'id_fornecedor',
    ESTOQUE: 'id_estoque', MOVIMENTACOES_ESTOQUE: 'id_movimentacao', ORCAMENTOS: 'id_orcamento',
    ITENS_ORCAMENTO: 'id_item_orcamento', ORDENS_SERVICO: 'id_ordem_servico', ITENS_ORDEM_SERVICO: 'id_item_os',
    PAGAMENTOS: 'id_pagamento', CATEGORIAS: 'id_categoria', AUDITORIA: 'id_log', NUMERACAO: 'tipo_documento',
    ANEXOS: 'id_anexo', DOCUMENTOS_FISCAIS: 'id_documento', CAIXA: 'id_caixa', CAIXA_MOVIMENTOS: 'id_movimento', ARQUIVOS: 'id_arquivo', CONTAS_PAGAR: 'id_conta', PROMOCOES: 'id_promocao', MENSAGENS: 'id_mensagem'
  };

  var VERSAO = '2.9'; // mudou? escreva o que mudou em Novidades.gs
  var PREFIX = {
    CLIENTES: 'CLI', VEICULOS: 'VEI', SERVICOS: 'SRV', PRODUTOS: 'PRD', FORNECEDORES: 'FOR', USUARIOS: 'USR',
    MOVIMENTACOES_ESTOQUE: 'MOV', ORCAMENTOS: 'ORC', ITENS_ORCAMENTO: 'ITO', ORDENS_SERVICO: 'OS',
    ITENS_ORDEM_SERVICO: 'ITS', PAGAMENTOS: 'PAG', CATEGORIAS: 'CAT', AUDITORIA: 'LOG', CONFIGURACOES: 'CFG',
    PERMISSOES: 'PERM', DOCUMENTOS_FISCAIS: 'DOC', ANEXOS: 'ANX', CAIXA: 'CX', CAIXA_MOVIMENTOS: 'CXM', ARQUIVOS: 'ARQ', CONTAS_PAGAR: 'CP', PROMOCOES: 'PRO', MENSAGENS: 'MSG'
  };

  /* ================================================================
   * PERFIS E PERMISSÕES
   * ================================================================ */
  var RECURSOS = ['CLIENTES', 'VEICULOS', 'SERVICOS', 'PRODUTOS', 'FORNECEDORES', 'ESTOQUE', 'ORCAMENTOS',
    'ORDENS_SERVICO', 'PAGAMENTOS', 'FISCAL', 'RELATORIOS', 'CONFIGURACOES', 'USUARIOS', 'AUDITORIA', 'CONTAS_PAGAR'];
  var ACOES = ['CRIAR', 'LER', 'ATUALIZAR', 'EXCLUIR', 'APROVAR'];
  var PERFIS = {
    ADMIN: 'Administrador',
    GERENTE: 'Gerente',
    ATENDENTE: 'Atendente / Caixa',
    MECANICO: 'Mecânico / eletricista'
  };
  // Matriz padrão (usada quando a aba PERMISSOES não tem linhas para o perfil)
  var MATRIZ_PADRAO = {
    GERENTE: { '*': 'CRIAR,LER,ATUALIZAR,EXCLUIR,APROVAR', USUARIOS: 'LER', CONFIGURACOES: 'LER', AUDITORIA: 'LER' },
    ATENDENTE: {
      CLIENTES: 'CRIAR,LER,ATUALIZAR', VEICULOS: 'CRIAR,LER,ATUALIZAR', SERVICOS: 'LER', PRODUTOS: 'LER',
      FORNECEDORES: 'LER', ESTOQUE: 'LER', ORCAMENTOS: 'CRIAR,LER,ATUALIZAR,APROVAR',
      ORDENS_SERVICO: 'CRIAR,LER,ATUALIZAR', PAGAMENTOS: 'CRIAR,LER', FISCAL: 'CRIAR,LER'
    },
    MECANICO: {
      CLIENTES: 'LER', VEICULOS: 'LER,ATUALIZAR', SERVICOS: 'LER', PRODUTOS: 'LER', ESTOQUE: 'LER',
      ORCAMENTOS: 'CRIAR,LER,ATUALIZAR', ORDENS_SERVICO: 'LER,ATUALIZAR'
    }
  };

  function permissoesDoPerfil(store, perfil) {
    var out = {};
    RECURSOS.forEach(function (r) { out[r] = {}; ACOES.forEach(function (a) { out[r][a] = perfil === 'ADMIN'; }); });
    if (perfil === 'ADMIN') return out;
    var linhas = store.all('PERMISSOES').filter(function (p) { return p.perfil_id === perfil; });
    if (linhas.length) {
      linhas.forEach(function (p) {
        if (out[p.recurso]) out[p.recurso][p.acao] = (p.permitido === true || String(p.permitido).toUpperCase() === 'TRUE');
      });
      // recurso que surgiu depois de o dono mexer nas permissões: vale o padrão do perfil
      var md = MATRIZ_PADRAO[perfil] || {};
      RECURSOS.forEach(function (r) {
        if (linhas.some(function (p) { return p.recurso === r; })) return;
        (md[r] || md['*'] || '').split(',').forEach(function (a) { if (a) out[r][a] = true; });
      });
    } else {
      var m = MATRIZ_PADRAO[perfil] || {};
      RECURSOS.forEach(function (r) {
        var lista = (m[r] || m['*'] || '').split(',');
        lista.forEach(function (a) { if (a) out[r][a] = true; });
      });
    }
    return out;
  }

  /* ================================================================
   * UTILITÁRIOS
   * ================================================================ */
  function Erro(msg) { var e = new Error(msg); e.userMessage = true; return e; }
  /* Parecido com algo que já existe: a tela pergunta se é outro mesmo e, se for, manda de novo com confirmado. */
  function Parecido(msg, id) { var e = Erro(msg); e.codigo = 'PARECIDO' + (id ? ':' + id : ''); return e; }
  function nomeIgual(a, b) { return chaveNomeD(a) !== '' && chaveNomeD(a) === chaveNomeD(b); }
  function chaveNomeD(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  /* Placa antiga e Mercosul são a mesma: ABC1234 = ABC1C34 (5º caractere 0-9 vira A-J). */
  function placaChave(p) { p = String(p || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return /^[A-Z]{3}[0-9][0-9][0-9]{2}$/.test(p) ? p.slice(0, 4) + 'ABCDEFGHIJ'[Number(p[4])] + p.slice(5) : p; }
  function num(v) {
    if (v === null || v === undefined || v === '') return 0;
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    var s = String(v).trim();
    if (/,\d{1,}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); // 1.500 = mil e quinhentos
    var n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }
  function r2(n) { return Math.round((num(n) + Number.EPSILON) * 100) / 100; }
  function str(v, max) {
    if (v === null || v === undefined) return '';
    var s = String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
    return s.slice(0, max || 500);
  }
  function digits(v) { return String(v === null || v === undefined ? '' : v).replace(/\D/g, ''); }
  function hoje(store) { return store.now().slice(0, 10); }
  function addDias(iso, dias) {
    var d = new Date(iso.slice(0, 10) + 'T12:00:00Z');
    d.setUTCDate(d.getUTCDate() + dias);
    return d.toISOString().slice(0, 10);
  }
  function addMeses(iso, meses) {
    var d = new Date(iso.slice(0, 10) + 'T12:00:00Z');
    var dia = d.getUTCDate();
    d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
    var ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    d.setUTCDate(Math.min(dia, ultimo)); // 31/01 + 1 mês = último dia de fevereiro
    return d.toISOString().slice(0, 10);
  }
  function byId(store, tabela, id) {
    if (!id) return null;
    var k = PK[tabela];
    var rows = store.all(tabela);
    for (var i = 0; i < rows.length; i++) if (rows[i][k] === id) return rows[i];
    return null;
  }
  function must(store, tabela, id, nome) {
    var r = byId(store, tabela, id);
    if (!r) throw Erro((nome || 'Registro') + ' não encontrado.');
    return r;
  }
  function novoId(store, tabela) { return PREFIX[tabela] + '-' + store.uuid(); }
  function semSegredos(u) {
    var o = {}; for (var k in u) if (['senha_hash', 'salt', 'hash_versao', 'pin', 'google'].indexOf(k) < 0) o[k] = u[k];
    o.tem_pin = !!u.pin; o.dono = !!u.google;
    return o;
  }

  /* -------- Validações brasileiras -------- */
  function cpfValido(c) {
    c = digits(c);
    if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
    for (var t = 9; t < 11; t++) {
      var s = 0;
      for (var i = 0; i < t; i++) s += +c[i] * (t + 1 - i);
      var d = ((10 * s) % 11) % 10;
      if (+c[t] !== d) return false;
    }
    return true;
  }
  function cnpjValido(c) {
    c = digits(c);
    if (c.length !== 14 || /^(\d)\1+$/.test(c)) return false;
    var calc = function (base) {
      var pesos = base.length === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
      var s = 0; for (var i = 0; i < pesos.length; i++) s += +base[i] * pesos[i];
      var r = s % 11; return r < 2 ? 0 : 11 - r;
    };
    return calc(c.slice(0, 12)) === +c[12] && calc(c.slice(0, 13)) === +c[13];
  }
  function normalizaDoc(v) {
    var d = digits(v);
    if (!d) return '';
    if (d.length <= 11) d = ('00000000000' + d).slice(-11); // corrige zeros perdidos na planilha
    return d;
  }
  function placaValida(p) { return /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(p); }
  function emailValido(e) { return !e || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); }

  /* ================================================================
   * PIX — BR Code estático (padrão EMV® QRCPS / Manual do BR Code do BCB)
   * O cliente lê o QR no app do banco; o valor e o identificador (txid)
   * já vêm preenchidos. A confirmação é feita pelo operador ao ver o
   * crédito no app/extrato (o QR estático não avisa o sistema sozinho).
   * ================================================================ */
  function semAcento(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 .,\-\/@+]/g, '').trim(); }
  function crc16(s) {
    var crc = 0xFFFF;
    for (var i = 0; i < s.length; i++) {
      crc ^= s.charCodeAt(i) << 8;
      for (var j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
    }
    return ('0000' + crc.toString(16).toUpperCase()).slice(-4);
  }
  function tlv(id, v) { v = String(v); return id + ('0' + v.length).slice(-2) + v; }
  function pixChave(tipo, chave) {
    chave = String(chave || '').trim();
    if (tipo === 'CPF' || tipo === 'CNPJ') return digits(chave);
    if (tipo === 'TELEFONE') { var d = digits(chave); if (d.indexOf('55') !== 0 || d.length <= 11) d = '55' + d; return '+' + d; }
    if (tipo === 'EMAIL') return chave.toLowerCase();
    return chave.toLowerCase(); // aleatória (EVP)
  }
  function pixValidar(tipo, chave) {
    var k = pixChave(tipo, chave);
    if (tipo === 'CPF' && !cpfValido(k)) return 'CPF da chave Pix inválido.';
    if (tipo === 'CNPJ' && !cnpjValido(k)) return 'CNPJ da chave Pix inválido.';
    if (tipo === 'TELEFONE' && !/^\+55\d{10,11}$/.test(k)) return 'Telefone da chave Pix inválido (use DDD + número).';
    if (tipo === 'EMAIL' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(k)) return 'E-mail da chave Pix inválido.';
    if (tipo === 'ALEATORIA' && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(k)) return 'Chave aleatória inválida (formato 0000aaaa-0000-...).';
    return '';
  }
  /* o: {tipo, chave, nome, cidade, valor, txid, descricao} */
  function pixPayload(o) {
    var chave = pixChave(o.tipo, o.chave);
    var gui = tlv('00', 'br.gov.bcb.pix') + tlv('01', chave) + (o.descricao ? tlv('02', semAcento(o.descricao).slice(0, 40)) : '');
    var txid = String(o.txid || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 25) || '***';
    var p = tlv('00', '01') + tlv('26', gui) + tlv('52', '0000') + tlv('53', '986') +
      (num(o.valor) > 0 ? tlv('54', r2(o.valor).toFixed(2)) : '') + tlv('58', 'BR') +
      tlv('59', (semAcento(o.nome) || 'RECEBEDOR').slice(0, 25)) + tlv('60', (semAcento(o.cidade) || 'BRASIL').slice(0, 15)) +
      tlv('62', tlv('05', txid)) + '6304';
    return p + crc16(p);
  }

  /* ================================================================
   * CONTEXTO
   * ================================================================ */
  function Ctx(store, user) {
    this.store = store;
    this.user = user;
    this.perms = permissoesDoPerfil(store, user.perfil_id);
  }
  Ctx.prototype.pode = function (recurso, acao) {
    return !!(this.perms[recurso] && this.perms[recurso][acao]);
  };
  Ctx.prototype.exige = function (recurso, acao) {
    if (!this.pode(recurso, acao)) throw Erro('Você não tem permissão para esta ação (' + recurso.toLowerCase().replace('_', ' ') + ' / ' + acao.toLowerCase() + ').');
  };
  Ctx.prototype.log = function (modulo, acao, detalhes) {
    this.store.insert('AUDITORIA', {
      id_log: novoId(this.store, 'AUDITORIA'), data_hora: this.store.now(), id_usuario: this.user.id_usuario,
      nome_usuario: this.user.nome, modulo: modulo, acao: acao, ip_origem: 'WEB_APP',
      detalhes_json: typeof detalhes === 'string' ? detalhes : JSON.stringify(detalhes)
    });
  };
  Ctx.prototype.config = function () {
    var cfg = {};
    this.store.all('CONFIGURACOES').forEach(function (c) { cfg[c.chave] = c.valor; });
    return cfg;
  };

  function proximoNumero(store, tipo, prefixo) {
    var ano = Number(hoje(store).slice(0, 4));
    var linha = store.all('NUMERACAO').filter(function (n) { return n.tipo_documento === tipo; })[0];
    var ultimo = 0;
    if (linha && Number(linha.ano) === ano) ultimo = num(linha.ultimo_numero);
    var prox = ultimo + 1;
    if (linha) store.update('NUMERACAO', tipo, { ano: ano, ultimo_numero: prox, prefixo: linha.prefixo || prefixo });
    else store.insert('NUMERACAO', { tipo_documento: tipo, ano: ano, ultimo_numero: prox, prefixo: prefixo });
    return (linha && linha.prefixo || prefixo) + '-' + ano + '-' + ('0000' + prox).slice(-4);
  }

  /* ================================================================
   * CADASTROS
   * ================================================================ */
  var CAD = {
    CLIENTES: {
      recurso: 'CLIENTES', nome: 'Cliente',
      campos: ['tipo_pessoa', 'nome_razao', 'cpf_cnpj', 'telefone', 'whatsapp', 'email', 'cep', 'logradouro', 'numero', 'bairro', 'cidade', 'estado', 'complemento', 'observacoes', 'inscricao_estadual', 'data_nascimento', 'aceita_mensagens'],
      validar: function (r, ctx, atual, confirmado) {
        r.tipo_pessoa = r.tipo_pessoa === 'PJ' ? 'PJ' : 'PF';
        if (!r.nome_razao || r.nome_razao.length < 2) throw Erro('Informe o nome do cliente.');
        r.cpf_cnpj = digits(r.cpf_cnpj);
        if (r.cpf_cnpj) {
          var ok = r.tipo_pessoa === 'PJ' ? cnpjValido(r.cpf_cnpj) : cpfValido(r.cpf_cnpj);
          if (!ok) throw Erro((r.tipo_pessoa === 'PJ' ? 'CNPJ' : 'CPF') + ' inválido.');
          var dup = ctx.store.all('CLIENTES').filter(function (c) {
            return normalizaDoc(c.cpf_cnpj) === normalizaDoc(r.cpf_cnpj) && c.id_cliente !== (atual && atual.id_cliente);
          })[0];
          if (dup) throw Erro('Já existe um cliente com este documento: ' + dup.nome_razao + (dup.status === 'INATIVO' ? ' (inativo). Reative esse cadastro em vez de criar outro.' : '.'));
        }
        ['telefone', 'whatsapp', 'cep'].forEach(function (k) { r[k] = digits(r[k]); });
        if (!confirmado) {
          var outros = ctx.store.all('CLIENTES').filter(function (c) { return c.id_cliente !== (atual && atual.id_cliente) && c.status !== 'INATIVO'; });
          var fones = [r.telefone, r.whatsapp].filter(function (f) { return f && f.length >= 10; });
          var mesmoFone = fones.length && outros.filter(function (c) { return fones.indexOf(digits(c.telefone)) >= 0 || fones.indexOf(digits(c.whatsapp)) >= 0; })[0];
          if (mesmoFone) throw Parecido('Já existe um cliente com este telefone: ' + mesmoFone.nome_razao + '. É a mesma pessoa?', mesmoFone.id_cliente);
          var mesmoNome = (!atual || !nomeIgual(atual.nome_razao, r.nome_razao)) && outros.filter(function (c) { return nomeIgual(c.nome_razao, r.nome_razao); })[0];
          if (mesmoNome) throw Parecido('Já existe um cliente chamado ' + mesmoNome.nome_razao + '. É a mesma pessoa?', mesmoNome.id_cliente);
        }
        r.estado = str(r.estado, 2).toUpperCase();
        if (r.data_nascimento) r.data_nascimento = aniversarioCerto(r.data_nascimento, hoje(ctx.store));
        r.aceita_mensagens = r.aceita_mensagens === 'SIM' || r.aceita_mensagens === 'NAO' ? r.aceita_mensagens : '';
        if (!emailValido(r.email)) throw Erro('E-mail inválido.');
      },
      resumo: function (r) { return r.nome_razao; }
    },
    VEICULOS: {
      recurso: 'VEICULOS', nome: 'Veículo',
      campos: ['id_cliente', 'placa', 'marca', 'modelo', 'ano_fab', 'ano_mod', 'cor', 'combustivel', 'km_atual', 'chassi', 'renavam', 'observacoes', 'proxima_revisao'],
      validar: function (r, ctx, atual) {
        r.placa = str(r.placa, 8).toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (!placaValida(r.placa)) throw Erro('Placa inválida. Use o formato ABC1234 ou ABC1D23.');
        must(ctx.store, 'CLIENTES', r.id_cliente, 'Cliente');
        if (!r.modelo) throw Erro('Informe o modelo do veículo.');
        var dup = ctx.store.all('VEICULOS').filter(function (v) {
          return placaChave(v.placa) === placaChave(r.placa) && v.id_veiculo !== (atual && atual.id_veiculo);
        })[0];
        if (dup) {
          var dono = byId(ctx.store, 'CLIENTES', dup.id_cliente);
          throw Erro('A placa ' + dup.placa + ' já está cadastrada' + (dono ? ' no cliente ' + dono.nome_razao : '') + (dup.placa !== r.placa ? ' (mesma placa no modelo antigo/Mercosul)' : '') +
            (dup.status === 'INATIVO' ? ', mas está inativa. Reative esse veículo em vez de criar outro.' : '. Se o carro mudou de dono, edite o veículo e troque o cliente.'));
        }
        ['ano_fab', 'ano_mod', 'km_atual'].forEach(function (k) { r[k] = r[k] === '' ? '' : Math.max(0, Math.round(num(r[k]))); });
        r.chassi = str(r.chassi, 17).toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (r.chassi.length === 17) {
          var dupC = ctx.store.all('VEICULOS').filter(function (v) { return String(v.chassi).toUpperCase() === r.chassi && v.id_veiculo !== (atual && atual.id_veiculo); })[0];
          if (dupC) throw Erro('Este chassi já está cadastrado no veículo de placa ' + dupC.placa + '.');
        }
        r.renavam = digits(r.renavam);
        if (r.proxima_revisao && !dataValida(r.proxima_revisao)) throw Erro('Data da próxima revisão inválida.');
      },
      resumo: function (r) { return r.placa + ' ' + r.modelo; }
    },
    SERVICOS: {
      recurso: 'SERVICOS', nome: 'Serviço',
      campos: ['codigo', 'nome', 'id_categoria', 'descricao', 'valor_mao_obra', 'tempo_estimado_min', 'codigo_servico_municipal', 'aliquota_iss'],
      validar: function (r, ctx, atual) {
        if (!r.nome) throw Erro('Informe o nome do serviço.');
        var dupS = ctx.store.all('SERVICOS').filter(function (x) { return x.id_servico !== (atual && atual.id_servico) && x.status !== 'INATIVO' && (nomeIgual(x.nome, r.nome) || (r.codigo && String(x.codigo) === String(r.codigo))); })[0];
        if (dupS) throw Erro('Já existe o serviço "' + dupS.nome + '"' + (String(dupS.codigo) === String(r.codigo) && r.codigo ? ' com o código ' + r.codigo : '') + '.');
        r.valor_mao_obra = r2(Math.max(0, num(r.valor_mao_obra)));
        r.tempo_estimado_min = Math.max(0, Math.round(num(r.tempo_estimado_min)));
        r.aliquota_iss = r.aliquota_iss === '' ? '' : r2(num(r.aliquota_iss));
        if (!r.codigo && !atual) {
          var n = ctx.store.all('SERVICOS').length + 1;
          r.codigo = 'SRV-' + ('000' + n).slice(-4);
        }
      },
      resumo: function (r) { return r.nome; }
    },
    PRODUTOS: {
      recurso: 'PRODUTOS', nome: 'Produto',
      campos: ['codigo_interno', 'codigo_barras', 'nome', 'descricao', 'id_categoria', 'fabricante', 'id_fornecedor_padrao', 'custo_aquisicao', 'preco_venda', 'estoque_minimo', 'localizacao', 'unidade_medida', 'ncm', 'cest', 'cfop', 'origem', 'csosn'],
      validar: function (r, ctx, atual, confirmado) {
        if (!r.nome) throw Erro('Informe o nome do produto.');
        r.custo_aquisicao = r2(Math.max(0, num(r.custo_aquisicao)));
        r.preco_venda = r2(Math.max(0, num(r.preco_venda)));
        r.margem_lucro_pct = r.custo_aquisicao > 0 ? r2((r.preco_venda - r.custo_aquisicao) / r.custo_aquisicao * 100) : '';
        r.estoque_minimo = Math.max(0, num(r.estoque_minimo));
        r.unidade_medida = (r.unidade_medida || 'UN').toUpperCase().slice(0, 6);
        r.ncm = digits(r.ncm).slice(0, 8);
        r.cest = digits(r.cest).slice(0, 7);
        r.cfop = digits(r.cfop).slice(0, 4);
        r.codigo_barras = digits(r.codigo_barras).slice(0, 14);
        ['codigo_interno', 'codigo_barras'].forEach(function (k) {
          if (!r[k]) return;
          var dup = ctx.store.all('PRODUTOS').filter(function (p) {
            return String(p[k]) === String(r[k]) && p.id_produto !== (atual && atual.id_produto) && p.status !== 'INATIVO';
          })[0];
          if (dup) throw Erro('Código já usado pelo produto "' + dup.nome + '".');
        });
        if (!confirmado && (!atual || !nomeIgual(atual.nome, r.nome))) {
          var mesmo = ctx.store.all('PRODUTOS').filter(function (p) { return p.id_produto !== (atual && atual.id_produto) && p.status !== 'INATIVO' && nomeIgual(p.nome, r.nome); })[0];
          if (mesmo) throw Parecido('Já existe o produto "' + mesmo.nome + '". É outro produto mesmo?', mesmo.id_produto);
        }
      },
      resumo: function (r) { return r.nome; }
    },
    FORNECEDORES: {
      recurso: 'FORNECEDORES', nome: 'Fornecedor',
      campos: ['razao_social', 'nome_fantasia', 'cnpj_cpf', 'inscricao_estadual', 'telefone', 'whatsapp', 'email', 'endereco_completo', 'contato_responsavel'],
      validar: function (r, ctx, atual, confirmado) {
        if (!r.razao_social) throw Erro('Informe a razão social.');
        r.cnpj_cpf = digits(r.cnpj_cpf);
        if (r.cnpj_cpf && !(cnpjValido(r.cnpj_cpf) || cpfValido(r.cnpj_cpf))) throw Erro('CNPJ/CPF inválido.');
        var outrosF = ctx.store.all('FORNECEDORES').filter(function (f) { return f.id_fornecedor !== (atual && atual.id_fornecedor); });
        var dupF = r.cnpj_cpf && outrosF.filter(function (f) { return digits(f.cnpj_cpf) === r.cnpj_cpf; })[0];
        if (dupF) throw Erro('Já existe um fornecedor com este CNPJ/CPF: ' + (dupF.nome_fantasia || dupF.razao_social) + (dupF.status === 'INATIVO' ? ' (inativo). Reative esse cadastro.' : '.'));
        if (!confirmado) {
          var nomeF = outrosF.filter(function (f) { return f.status !== 'INATIVO' && (nomeIgual(f.razao_social, r.razao_social) || (r.nome_fantasia && nomeIgual(f.nome_fantasia, r.nome_fantasia))); })[0];
          if (nomeF && (!atual || !nomeIgual(atual.razao_social, r.razao_social))) throw Parecido('Já existe o fornecedor ' + (nomeF.nome_fantasia || nomeF.razao_social) + '. É outro mesmo?', nomeF.id_fornecedor);
        }
        r.telefone = digits(r.telefone); r.whatsapp = digits(r.whatsapp);
        if (!emailValido(r.email)) throw Erro('E-mail inválido.');
      },
      resumo: function (r) { return r.nome_fantasia || r.razao_social; }
    },
    CATEGORIAS: {
      recurso: 'PRODUTOS', nome: 'Categoria',
      campos: ['tipo', 'nome', 'descricao'],
      validar: function (r, ctx, atual) {
        if (!r.nome) throw Erro('Informe o nome da categoria.');
        r.tipo = r.tipo === 'SERVICO' ? 'SERVICO' : 'PRODUTO';
        var dupK = ctx.store.all('CATEGORIAS').filter(function (c) { return c.id_categoria !== (atual && atual.id_categoria) && c.tipo === r.tipo && c.status !== 'INATIVO' && nomeIgual(c.nome, r.nome); })[0];
        if (dupK) throw Erro('Já existe a categoria "' + dupK.nome + '".');
      },
      resumo: function (r) { return r.nome; }
    }
  };

  function salvarCadastro(ctx, d) {
    var def = CAD[d.entidade];
    if (!def) throw Erro('Cadastro desconhecido.');
    var store = ctx.store, k = PK[d.entidade];
    var entrada = d.registro || {};
    var atual = entrada[k] ? must(store, d.entidade, entrada[k], def.nome) : null;
    ctx.exige(def.recurso, atual ? 'ATUALIZAR' : 'CRIAR');
    var r = {};
    def.campos.forEach(function (c) { if (entrada[c] !== undefined) r[c] = typeof entrada[c] === 'number' ? entrada[c] : str(entrada[c], c === 'observacoes' || c === 'descricao' ? 2000 : 300); });
    if (atual) def.campos.forEach(function (c) { if (r[c] === undefined) r[c] = atual[c]; });
    def.validar(r, ctx, atual, !!d.confirmado);
    var agora = store.now();
    var salvo;
    if (atual) {
      if (SCHEMA[d.entidade].indexOf('atualizado_em') >= 0) r.atualizado_em = agora;
      salvo = store.update(d.entidade, atual[k], r);
      ctx.log(d.entidade, 'ATUALIZAR', def.nome + ' alterado: ' + def.resumo(salvo));
    } else {
      r[k] = novoId(store, d.entidade);
      r.status = 'ATIVO';
      if (SCHEMA[d.entidade].indexOf('criado_em') >= 0) r.criado_em = agora;
      if (SCHEMA[d.entidade].indexOf('atualizado_em') >= 0) r.atualizado_em = agora;
      if (d.entidade === 'PRODUTOS') r.estoque_atual = 0;
      salvo = store.insert(d.entidade, r);
      ctx.log(d.entidade, 'CRIAR', def.nome + ' cadastrado: ' + def.resumo(salvo));
      if (d.entidade === 'PRODUTOS' && num(entrada.estoque_inicial) > 0) {
        movimentar(ctx, { id_produto: salvo[k], tipo: 'ENTRADA', quantidade: num(entrada.estoque_inicial), custo_unitario: salvo.custo_aquisicao, motivo: 'Estoque inicial' }, true);
        salvo = byId(store, 'PRODUTOS', salvo[k]);
      }
    }
    return { entidade: d.entidade, registro: salvo };
  }

  function statusCadastro(ctx, d) {
    var def = CAD[d.entidade];
    if (!def) throw Erro('Cadastro desconhecido.');
    ctx.exige(def.recurso, 'EXCLUIR');
    var atual = must(ctx.store, d.entidade, d.id, def.nome);
    var st = d.status === 'ATIVO' ? 'ATIVO' : 'INATIVO';
    var salvo = ctx.store.update(d.entidade, d.id, { status: st });
    ctx.log(d.entidade, st === 'ATIVO' ? 'REATIVAR' : 'INATIVAR', def.nome + ' ' + (st === 'ATIVO' ? 'reativado' : 'inativado') + ': ' + def.resumo(atual));
    return { entidade: d.entidade, registro: salvo };
  }

  /* ================================================================
   * ESTOQUE
   * ================================================================ */
  function movimentar(ctx, d, interno) {
    if (!interno) ctx.exige('ESTOQUE', 'ATUALIZAR');
    var store = ctx.store;
    var p = must(store, 'PRODUTOS', d.id_produto, 'Produto');
    var tipo = d.tipo;
    if (['ENTRADA', 'SAIDA', 'AJUSTE', 'ESTORNO'].indexOf(tipo) < 0) throw Erro('Tipo de movimentação inválido.');
    var q = num(d.quantidade);
    if (tipo !== 'AJUSTE' && !(q > 0)) throw Erro('Quantidade deve ser maior que zero.');
    if (tipo === 'AJUSTE' && q < 0) throw Erro('O saldo ajustado não pode ser negativo.');
    var saldo = num(p.estoque_atual);
    var novo = tipo === 'ENTRADA' || tipo === 'ESTORNO' ? saldo + q : tipo === 'SAIDA' ? saldo - q : q;
    if (novo < 0) throw Erro('Estoque insuficiente de "' + p.nome + '" (saldo: ' + saldo + ').');
    var patch = { estoque_atual: novo, atualizado_em: store.now() };
    if (tipo === 'ENTRADA' && num(d.custo_unitario) > 0) {
      // custo médio ponderado
      var custo = saldo > 0 ? (saldo * num(p.custo_aquisicao) + q * num(d.custo_unitario)) / (saldo + q) : num(d.custo_unitario);
      patch.custo_aquisicao = r2(custo);
      if (patch.custo_aquisicao > 0) patch.margem_lucro_pct = r2((num(p.preco_venda) - patch.custo_aquisicao) / patch.custo_aquisicao * 100);
    }
    store.update('PRODUTOS', p.id_produto, patch);
    var mov = store.insert('MOVIMENTACOES_ESTOQUE', {
      id_movimentacao: novoId(store, 'MOVIMENTACOES_ESTOQUE'), id_produto: p.id_produto, tipo: tipo,
      quantidade: tipo === 'AJUSTE' ? novo - saldo : q, custo_unitario: r2(num(d.custo_unitario) || num(p.custo_aquisicao)),
      id_origem: d.id_origem || '', id_usuario: ctx.user.id_usuario, nome_usuario: ctx.user.nome,
      motivo: str(d.motivo, 300), data_hora: store.now(), saldo_apos: novo
    });
    if (!interno) ctx.log('ESTOQUE', tipo, p.nome + ': ' + saldo + ' → ' + novo + (d.motivo ? ' (' + str(d.motivo, 120) + ')' : ''));
    var final = byId(store, 'PRODUTOS', p.id_produto);
    return { movimentacao: mov, produto: interno || veCusto(ctx) ? final : semCampos([final], CUSTO)[0] };
  }

  /* ================================================================
   * ITENS (orçamento / OS)
   * ================================================================ */
  function prepararItens(ctx, itens) {
    if (!Array.isArray(itens)) itens = [];
    if (itens.length > 200) throw Erro('Limite de 200 itens por documento.');
    return itens.map(function (it) {
      var tipo = it.tipo_item === 'PRODUTO' ? 'PRODUTO' : 'SERVICO';
      var ref = it.id_referencia ? byId(ctx.store, tipo === 'PRODUTO' ? 'PRODUTOS' : 'SERVICOS', it.id_referencia) : null;
      var q = num(it.quantidade); if (!(q > 0)) q = 1;
      var vu = r2(Math.max(0, num(it.valor_unitario)));
      var desc = r2(Math.min(Math.max(0, num(it.desconto_unitario)), vu));
      var descricao = str(it.descricao, 300) || (ref ? ref.nome : '');
      if (!descricao) throw Erro('Há item sem descrição.');
      return {
        tipo_item: tipo, id_referencia: ref ? (ref.id_produto || ref.id_servico) : '',
        codigo: ref ? (ref.codigo_interno || ref.codigo || '') : '',
        descricao: descricao, quantidade: q, valor_unitario: vu, desconto_unitario: desc,
        valor_total: r2((vu - desc) * q)
      };
    });
  }
  /* Desconto total do documento em relação aos preços do cadastro (preço baixado na mão também conta). */
  function descontoPct(ctx, itens, desconto) {
    var cheio = 0, cobrado = -Math.max(0, num(desconto));
    itens.forEach(function (i) {
      var ref = i.id_referencia ? byId(ctx.store, i.tipo_item === 'PRODUTO' ? 'PRODUTOS' : 'SERVICOS', i.id_referencia) : null;
      var tabela = ref ? num(i.tipo_item === 'PRODUTO' ? ref.preco_venda : ref.valor_mao_obra) : 0;
      cheio += Math.max(tabela, num(i.valor_unitario)) * num(i.quantidade);
      cobrado += num(i.valor_total);
    });
    return cheio > 0 ? r2((cheio - cobrado) / cheio * 100) : 0;
  }
  function limitarDesconto(ctx, recurso, itens, desconto, antes) {
    var lim = ctx.config().VENDA_DESCONTO_MAX;
    if (lim === undefined || lim === '' || ctx.pode('ORDENS_SERVICO', 'EXCLUIR')) return; // sem limite, ou quem já pode cancelar uma OS
    var pct = descontoPct(ctx, itens, desconto);
    if (pct <= num(lim) || (antes && pct <= descontoPct(ctx, antes.itens, antes.desconto))) return;
    throw Erro('O desconto de ' + String(pct).replace('.', ',') + '% passa do limite de ' + String(num(lim)).replace('.', ',') + '%. Peça a um gerente ou administrador.');
  }
  /* Grava os itens novos antes de tirar os antigos: se algo falhar no meio, nada se perde. */
  function trocarItens(store, tabela, campo, id, novos) {
    var pk = PK[tabela], antigos = {};
    store.all(tabela).forEach(function (i) { if (i[campo] === id) antigos[i[pk]] = true; });
    store.insertMany(tabela, novos);
    if (Object.keys(antigos).length) store.removeWhere(tabela, function (i) { return antigos[i[pk]] === true; });
  }
  function totais(itens, desconto, acrescimo) {
    var s = 0, p = 0;
    itens.forEach(function (i) { if (i.tipo_item === 'PRODUTO') p += i.valor_total; else s += i.valor_total; });
    s = r2(s); p = r2(p);
    var d = r2(Math.max(0, num(desconto))), a = r2(Math.max(0, num(acrescimo)));
    if (d > s + p + a) throw Erro('O desconto não pode ser maior que o total.');
    return { subtotal_servicos: s, subtotal_produtos: p, valor_desconto: d, valor_acrescimo: a, valor_total: r2(s + p - d + a) };
  }

  /* ================================================================
   * ORÇAMENTOS
   * ================================================================ */
  function obterOrcamento(ctx, d) {
    ctx.exige('ORCAMENTOS', 'LER');
    var o = must(ctx.store, 'ORCAMENTOS', d.id, 'Orçamento');
    var itens = ctx.store.all('ITENS_ORCAMENTO').filter(function (i) { return i.id_orcamento === o.id_orcamento; }).map(function (i) {
      return { tipo_item: i.tipo_item, id_referencia: i.id_referencia, codigo: i.codigo_historico, descricao: i.descricao_historica, quantidade: num(i.quantidade), valor_unitario: num(i.valor_unitario_historico), desconto_unitario: num(i.desconto_unitario), valor_total: num(i.valor_total_item) };
    });
    return { orcamento: o, itens: itens };
  }

  function salvarOrcamento(ctx, d) {
    var store = ctx.store, o = d.orcamento || {};
    var atual = o.id_orcamento ? must(store, 'ORCAMENTOS', o.id_orcamento, 'Orçamento') : null;
    ctx.exige('ORCAMENTOS', atual ? 'ATUALIZAR' : 'CRIAR');
    if (atual && atual.status !== 'ORCAMENTO') throw Erro('Somente orçamentos em aberto podem ser editados.');
    var cli = must(store, 'CLIENTES', o.id_cliente, 'Cliente');
    var vei = o.id_veiculo ? must(store, 'VEICULOS', o.id_veiculo, 'Veículo') : null;
    if (vei && vei.id_cliente !== cli.id_cliente) throw Erro('O veículo não pertence a este cliente.');
    var itens = prepararItens(ctx, d.itens);
    if (!itens.length) throw Erro('Adicione ao menos um item ao orçamento.');
    var t = totais(itens, o.valor_desconto, o.valor_acrescimo);
    limitarDesconto(ctx, 'ORCAMENTOS', itens, t.valor_desconto, atual && { itens: obterOrcamento(ctx, { id: atual.id_orcamento }).itens, desconto: atual.valor_desconto });
    var cfg = ctx.config();
    var agora = store.now();
    var reg = {
      id_cliente: cli.id_cliente, id_veiculo: vei ? vei.id_veiculo : '', km_veiculo: Math.max(0, Math.round(num(o.km_veiculo))),
      descricao_problema: str(o.descricao_problema, 2000), diagnostico: str(o.diagnostico, 2000),
      condicoes_pagamento: str(o.condicoes_pagamento, 300),
      data_validade: /^\d{4}-\d{2}-\d{2}$/.test(o.data_validade || '') ? o.data_validade : addDias(hoje(store), num(cfg.ORCAMENTO_VALIDADE_DIAS) || 15),
      atualizado_em: agora
    };
    for (var k in t) reg[k] = t[k];
    var salvo;
    if (atual) {
      salvo = store.update('ORCAMENTOS', atual.id_orcamento, reg);
    } else {
      reg.id_orcamento = novoId(store, 'ORCAMENTOS');
      reg.numero_sequencial = proximoNumero(store, 'ORCAMENTO', 'ORC');
      reg.id_atendente = ctx.user.nome;
      reg.status = 'ORCAMENTO';
      reg.data_emissao = hoje(store);
      reg.token_aprovacao_externa = store.uuid();
      reg.criado_em = agora;
      salvo = store.insert('ORCAMENTOS', reg);
    }
    trocarItens(store, 'ITENS_ORCAMENTO', 'id_orcamento', salvo.id_orcamento, itens.map(function (i) {
      return {
        id_item_orcamento: novoId(store, 'ITENS_ORCAMENTO'), id_orcamento: salvo.id_orcamento, tipo_item: i.tipo_item,
        id_referencia: i.id_referencia, codigo_historico: i.codigo || '-', descricao_historica: i.descricao,
        quantidade: i.quantidade, valor_unitario_historico: i.valor_unitario, desconto_unitario: i.desconto_unitario, valor_total_item: i.valor_total
      };
    }));
    if (vei && reg.km_veiculo > num(vei.km_atual)) store.update('VEICULOS', vei.id_veiculo, { km_atual: reg.km_veiculo });
    ctx.log('ORCAMENTOS', atual ? 'ATUALIZAR' : 'CRIAR', 'Orçamento ' + salvo.numero_sequencial + ' gravado. Total: R$ ' + t.valor_total.toFixed(2));
    return { orcamento: salvo, itens: itens };
  }

  function statusOrcamento(ctx, d) {
    var store = ctx.store;
    var o = must(store, 'ORCAMENTOS', d.id, 'Orçamento');
    var novo = d.status;
    var permitidos = { ORCAMENTO: ['APROVADO', 'REPROVADO', 'CANCELADO'], APROVADO: ['ORCAMENTO', 'CANCELADO'], REPROVADO: ['ORCAMENTO'], CANCELADO: ['ORCAMENTO'] };
    if (!(permitidos[o.status] || []).some(function (s) { return s === novo; })) throw Erro('Mudança de status não permitida (' + o.status + ' → ' + novo + ').');
    ctx.exige('ORCAMENTOS', novo === 'APROVADO' || novo === 'REPROVADO' ? 'APROVAR' : 'ATUALIZAR');
    var patch = { status: novo, atualizado_em: store.now() };
    if (novo === 'REPROVADO') patch.motivo_reprovacao = str(d.motivo, 500);
    var salvo = store.update('ORCAMENTOS', o.id_orcamento, patch);
    ctx.log('ORCAMENTOS', novo, 'Orçamento ' + o.numero_sequencial + ' → ' + novo + (d.motivo ? ' (' + str(d.motivo, 120) + ')' : ''));
    return { orcamento: salvo };
  }

  function converterOrcamento(ctx, d) {
    ctx.exige('ORDENS_SERVICO', 'CRIAR');
    var store = ctx.store;
    var o = must(store, 'ORCAMENTOS', d.id, 'Orçamento');
    if (o.status === 'CONVERTIDO') throw Erro('Este orçamento já gerou a OS.');
    if (o.status !== 'ORCAMENTO' && o.status !== 'APROVADO') throw Erro('Somente orçamentos em aberto ou aprovados geram OS.');
    var det = obterOrcamento(ctx, { id: o.id_orcamento });
    var res = salvarOS(ctx, {
      os: {
        id_orcamento_origem: o.id_orcamento, id_cliente: o.id_cliente, id_veiculo: o.id_veiculo, km_entrada: o.km_veiculo,
        descricao_problema: o.descricao_problema, diagnostico: o.diagnostico, valor_desconto: o.valor_desconto,
        valor_acrescimo: o.valor_acrescimo, previsao_entrega: d.previsao_entrega || '', id_mecanico_responsavel: d.id_mecanico_responsavel || ''
      },
      itens: det.itens
    }, true); // o desconto já foi aceito no orçamento
    store.update('ORCAMENTOS', o.id_orcamento, { status: 'CONVERTIDO', id_ordem_servico: res.os.id_ordem_servico, atualizado_em: store.now() });
    ctx.log('ORCAMENTOS', 'CONVERTER', 'Orçamento ' + o.numero_sequencial + ' gerou a ' + res.os.numero_sequencial);
    return res;
  }

  /* ================================================================
   * ORDENS DE SERVIÇO
   * ================================================================ */
  var OS_STATUS = ['ABERTA', 'EM_EXECUCAO', 'AGUARDANDO_PECA', 'PRONTA', 'ENTREGUE', 'CANCELADA'];

  function obterOS(ctx, d) {
    ctx.exige('ORDENS_SERVICO', 'LER');
    var store = ctx.store;
    var os = must(store, 'ORDENS_SERVICO', d.id, 'Ordem de serviço');
    var itens = store.all('ITENS_ORDEM_SERVICO').filter(function (i) { return i.id_ordem_servico === os.id_ordem_servico; }).map(function (i) {
      return { tipo_item: i.tipo_item, id_referencia: i.id_referencia, codigo: i.codigo_historico, descricao: i.descricao_historica, quantidade: num(i.quantidade), valor_unitario: num(i.valor_unitario), desconto_unitario: num(i.desconto_unitario), valor_total: num(i.valor_total), status_execucao: i.status_execucao };
    });
    var pagamentos = store.all('PAGAMENTOS').filter(function (p) { return p.id_ordem_servico === os.id_ordem_servico; });
    var docs = store.all('DOCUMENTOS_FISCAIS').filter(function (f) { return f.id_ordem_servico === os.id_ordem_servico; });
    return { os: os, itens: itens, pagamentos: pagamentos, documentos: docs };
  }

  function salvarOS(ctx, d, semLimite) {
    var store = ctx.store, o = d.os || {};
    var atual = o.id_ordem_servico ? must(store, 'ORDENS_SERVICO', o.id_ordem_servico, 'Ordem de serviço') : null;
    ctx.exige('ORDENS_SERVICO', atual ? 'ATUALIZAR' : 'CRIAR');
    if (atual && (atual.status === 'ENTREGUE' || atual.status === 'CANCELADA')) throw Erro('OS finalizada ou cancelada não pode ser editada.');
    var tipo = (atual && atual.tipo) || (o.tipo === 'VENDA' ? 'VENDA' : 'OS');
    var cli = must(store, 'CLIENTES', o.id_cliente, 'Cliente');
    var vei = o.id_veiculo ? must(store, 'VEICULOS', o.id_veiculo, 'Veículo') : null;
    if (vei && vei.id_cliente !== cli.id_cliente) throw Erro('O veículo não pertence a este cliente.');
    if (tipo === 'OS' && !vei) throw Erro('Selecione o veículo da ordem de serviço.');
    var itens = prepararItens(ctx, d.itens);
    if (tipo === 'VENDA' && !itens.length) throw Erro('Adicione itens à venda.');
    var t = totais(itens, o.valor_desconto, o.valor_acrescimo);
    if (!semLimite) limitarDesconto(ctx, 'ORDENS_SERVICO', itens, t.valor_desconto, atual && { itens: obterOS(ctx, { id: atual.id_ordem_servico }).itens, desconto: atual.valor_desconto });
    var agora = store.now();
    var reg = {
      id_cliente: cli.id_cliente, id_veiculo: vei ? vei.id_veiculo : '', km_entrada: Math.max(0, Math.round(num(o.km_entrada))),
      id_mecanico_responsavel: str(o.id_mecanico_responsavel, 120), previsao_entrega: str(o.previsao_entrega, 20),
      obs_internas: str(o.obs_internas, 2000), obs_cliente: str(o.obs_cliente, 2000),
      descricao_problema: str(o.descricao_problema, 2000), diagnostico: str(o.diagnostico, 2000),
      subtotal_servicos: t.subtotal_servicos, subtotal_produtos: t.subtotal_produtos, valor_desconto: t.valor_desconto,
      valor_acrescimo: t.valor_acrescimo, valor_total_final: t.valor_total, atualizado_em: agora
    };
    var salvo;
    if (atual) {
      salvo = store.update('ORDENS_SERVICO', atual.id_ordem_servico, reg);
    } else {
      reg.id_ordem_servico = novoId(store, 'ORDENS_SERVICO');
      reg.numero_sequencial = proximoNumero(store, tipo === 'VENDA' ? 'VENDA' : 'OS', tipo === 'VENDA' ? 'VD' : 'OS');
      reg.id_orcamento_origem = o.id_orcamento_origem || '';
      reg.tipo = tipo;
      reg.status = 'ABERTA';
      reg.status_pagamento = 'PENDENTE';
      reg.data_entrada = agora;
      reg.id_atendente = ctx.user.nome;
      reg.criado_em = agora;
      salvo = store.insert('ORDENS_SERVICO', reg);
    }
    trocarItens(store, 'ITENS_ORDEM_SERVICO', 'id_ordem_servico', salvo.id_ordem_servico, itens.map(function (i) {
      return {
        id_item_os: novoId(store, 'ITENS_ORDEM_SERVICO'), id_ordem_servico: salvo.id_ordem_servico, tipo_item: i.tipo_item,
        id_referencia: i.id_referencia, codigo_historico: i.codigo || '-', descricao_historica: i.descricao, quantidade: i.quantidade,
        valor_unitario: i.valor_unitario, desconto_unitario: i.desconto_unitario, valor_total: i.valor_total, status_execucao: 'PENDENTE'
      };
    }));
    if (vei && reg.km_entrada > num(vei.km_atual)) store.update('VEICULOS', vei.id_veiculo, { km_atual: reg.km_entrada });
    if (tipo === 'OS') ctx.log('ORDENS_SERVICO', atual ? 'ATUALIZAR' : 'CRIAR', (salvo.numero_sequencial) + ' gravada. Total: R$ ' + t.valor_total.toFixed(2));
    return { os: salvo, itens: itens };
  }

  function statusOS(ctx, d) {
    var store = ctx.store;
    var os = must(store, 'ORDENS_SERVICO', d.id, 'Ordem de serviço');
    var novo = d.status;
    if (OS_STATUS.indexOf(novo) < 0) throw Erro('Status inválido.');
    if (novo === 'ENTREGUE') throw Erro('Use "Finalizar e receber" para entregar a OS.');
    if (os.status === 'CANCELADA') throw Erro('OS cancelada não pode mudar de status.');
    if (os.status === novo) return { os: os };
    if (novo === 'CANCELADA') {
      ctx.exige('ORDENS_SERVICO', os.status === 'ENTREGUE' ? 'APROVAR' : 'EXCLUIR');
      if (!str(d.motivo)) throw Erro('Informe o motivo do cancelamento.'); // antes de mexer em estoque e pagamento
      var docOk = store.all('DOCUMENTOS_FISCAIS').filter(function (f) { return f.id_ordem_servico === os.id_ordem_servico && (f.status === 'AUTORIZADO' || f.status === 'PROCESSANDO'); })[0];
      if (docOk) {
        var temNota = Erro(docOk.status === 'PROCESSANDO' ? 'Há uma nota em processamento. Consulte a nota antes de cancelar.' : 'Cancele primeiro a nota fiscal (' + docOk.modelo + ' nº ' + docOk.numero + ').');
        temNota.codigo = 'NOTA:' + docOk.id_documento; // a tela abre a nota
        throw temNota;
      }
      if (os.status === 'ENTREGUE') {
        // estorna estoque e pagamentos
        obterOS(ctx, { id: os.id_ordem_servico }).itens.forEach(function (i) {
          if (i.tipo_item === 'PRODUTO' && i.id_referencia && byId(store, 'PRODUTOS', i.id_referencia))
            movimentar(ctx, { id_produto: i.id_referencia, tipo: 'ESTORNO', quantidade: i.quantidade, id_origem: os.id_ordem_servico, motivo: 'Cancelamento ' + os.numero_sequencial }, true);
        });
        var cxAberto = caixaAberto(store), devolver = 0;
        store.all('PAGAMENTOS').filter(function (p) { return p.id_ordem_servico === os.id_ordem_servico && p.status !== 'ESTORNADO'; }).forEach(function (p) {
          // dinheiro recebido em outro caixa: a devolução sai da gaveta de hoje
          if (p.status === 'PAGO' && formaEfetiva(p) === 'DINHEIRO' && cxAberto && p.id_caixa !== cxAberto.id_caixa) devolver += num(p.valor_parcela);
          store.update('PAGAMENTOS', p.id_pagamento, { status: 'ESTORNADO', estornado_em: store.now() });
        });
        if (devolver > 0) store.insert('CAIXA_MOVIMENTOS', { id_movimento: novoId(store, 'CAIXA_MOVIMENTOS'), id_caixa: cxAberto.id_caixa, tipo: 'SANGRIA', valor: r2(devolver), motivo: 'Devolução ao cliente: ' + os.numero_sequencial + ' cancelada', data_hora: store.now(), usuario: ctx.user.nome });
      }
    } else {
      ctx.exige('ORDENS_SERVICO', 'ATUALIZAR');
      if (os.status === 'ENTREGUE') throw Erro('OS já entregue.');
    }
    var patch = { status: novo, atualizado_em: store.now() };
    if (novo === 'CANCELADA') { patch.status_pagamento = os.status === 'ENTREGUE' ? 'ESTORNADO' : os.status_pagamento; patch.obs_internas = (os.obs_internas ? os.obs_internas + '\n' : '') + 'Cancelada: ' + str(d.motivo, 300); }
    if (novo === 'PRONTA') patch.data_conclusao = store.now();
    var salvo = store.update('ORDENS_SERVICO', os.id_ordem_servico, patch);
    ctx.log('ORDENS_SERVICO', novo, os.numero_sequencial + ': ' + os.status + ' → ' + novo + (d.motivo ? ' (' + str(d.motivo, 120) + ')' : ''));
    return { os: salvo };
  }

  var FORMAS = { DINHEIRO: 'Dinheiro', PIX: 'PIX', CARTAO_DEBITO: 'Cartão de débito', CARTAO_CREDITO: 'Cartão de crédito', BOLETO: 'Boleto', A_PRAZO: 'A prazo (crediário)', OUTROS: 'Outros' };

  function finalizarOS(ctx, d) {
    var store = ctx.store;
    var os = must(store, 'ORDENS_SERVICO', d.id, 'Ordem de serviço');
    ctx.exige('PAGAMENTOS', 'CRIAR');
    if (os.status === 'ENTREGUE') throw Erro('Esta OS já foi finalizada.');
    if (os.status === 'CANCELADA') throw Erro('OS cancelada.');
    var det = obterOS(ctx, { id: os.id_ordem_servico });
    if (!det.itens.length) throw Erro('A OS não tem itens.');
    var total = r2(num(os.valor_total_final));
    var pags = (d.pagamentos || []).map(function (p) {
      var forma = FORMAS[p.forma_pagamento] ? p.forma_pagamento : 'OUTROS';
      return { forma: forma, valor: r2(num(p.valor)), parcelas: Math.min(24, Math.max(1, Math.round(num(p.total_parcelas) || 1))), vencimento: p.primeiro_vencimento, txid: p.txid };
    }).filter(function (p) { return p.valor > 0; });
    if (!pags.length && total > 0) throw Erro('Informe a forma de pagamento.');
    var soma = r2(pags.reduce(function (s, p) { return s + p.valor; }, 0));
    var troco = 0;
    if (soma < total) throw Erro('Valor recebido (R$ ' + soma.toFixed(2) + ') é menor que o total (R$ ' + total.toFixed(2) + ').');
    if (soma > total) {
      var din = pags.reduce(function (s, p) { return s + (p.forma === 'DINHEIRO' ? p.valor : 0); }, 0);
      if (r2(soma - total) > r2(din)) throw Erro('Troco só é permitido para pagamento em dinheiro.');
      troco = r2(soma - total);
    }
    var idCaixa = caixaParaRecebimento(ctx); // antes de mexer no estoque
    // 1) valida e baixa estoque
    var produtos = det.itens.filter(function (i) { return i.tipo_item === 'PRODUTO' && i.id_referencia; });
    var necessidade = {};
    produtos.forEach(function (i) { necessidade[i.id_referencia] = (necessidade[i.id_referencia] || 0) + i.quantidade; });
    Object.keys(necessidade).forEach(function (id) {
      var p = byId(store, 'PRODUTOS', id);
      if (p && num(p.estoque_atual) < necessidade[id]) throw Erro('Estoque insuficiente de "' + p.nome + '": necessário ' + necessidade[id] + ', disponível ' + num(p.estoque_atual) + '.');
    });
    Object.keys(necessidade).forEach(function (id) {
      if (byId(store, 'PRODUTOS', id)) movimentar(ctx, { id_produto: id, tipo: 'SAIDA', quantidade: necessidade[id], id_origem: os.id_ordem_servico, motivo: (os.tipo === 'VENDA' ? 'Venda ' : 'Baixa ') + os.numero_sequencial }, true);
    });
    // 2) pagamentos
    var agora = store.now(), dia = hoje(store), pendente = false;
    var trocoResta = troco, linhasPag = [];
    pags.forEach(function (p) {
      var trocoAqui = p.forma === 'DINHEIRO' ? Math.min(trocoResta, p.valor) : 0; // o troco sai uma vez só, mesmo com duas linhas em dinheiro
      trocoResta = r2(trocoResta - trocoAqui);
      var valorLiquido = r2(p.valor - trocoAqui);
      if (!(valorLiquido > 0)) return;
      var aPrazo = p.forma === 'A_PRAZO' || p.forma === 'BOLETO';
      var n = aPrazo ? p.parcelas : 1;
      var base = r2(Math.floor(valorLiquido / n * 100) / 100);
      for (var i = 1; i <= n; i++) {
        var v = i === n ? r2(valorLiquido - base * (n - 1)) : base;
        var venc = aPrazo ? addMeses(/^\d{4}-\d{2}-\d{2}$/.test(p.vencimento || '') ? p.vencimento : addDias(dia, 30), i - 1) : dia;
        if (aPrazo) pendente = true;
        linhasPag.push({
          id_pagamento: novoId(store, 'PAGAMENTOS'), id_ordem_servico: os.id_ordem_servico, forma_pagamento: p.forma,
          parcela_atual: i, total_parcelas: n, valor_parcela: v, data_vencimento: venc,
          data_pagamento: aPrazo ? '' : dia, status: aPrazo ? 'PENDENTE' : 'PAGO', id_usuario_recebimento: ctx.user.nome,
          valor_recebido: p.forma === 'DINHEIRO' && i === 1 ? p.valor : v, valor_troco: trocoAqui, criado_em: agora,
          id_caixa: aPrazo ? '' : idCaixa, forma_recebimento: aPrazo ? '' : p.forma, txid: p.forma === 'PIX' ? str(p.txid, 25) : ''
        });
      }
    });
    store.insertMany('PAGAMENTOS', linhasPag);
    var salvo = store.update('ORDENS_SERVICO', os.id_ordem_servico, {
      status: 'ENTREGUE', status_pagamento: pendente ? 'PARCIAL' : 'PAGO', data_conclusao: os.data_conclusao || agora, atualizado_em: agora
    });
    ctx.log(os.tipo === 'VENDA' ? 'VENDAS' : 'ORDENS_SERVICO', 'FINALIZAR', os.numero_sequencial + ' finalizada. Total R$ ' + total.toFixed(2) + (troco ? ' · troco R$ ' + troco.toFixed(2) : ''));
    return { os: salvo, troco: troco, detalhe: obterOS(ctx, { id: os.id_ordem_servico }) };
  }

  function abrirVenda(ctx, d) {
    ctx.exige('ORDENS_SERVICO', 'CRIAR');
    var store = ctx.store;
    var idCli = d.id_cliente;
    if (!idCli) {
      var cf = store.all('CLIENTES').filter(function (c) { return /consumidor final/i.test(c.nome_razao) && c.status !== 'INATIVO'; })[0];
      if (!cf) cf = store.insert('CLIENTES', { id_cliente: novoId(store, 'CLIENTES'), tipo_pessoa: 'PF', nome_razao: 'Consumidor Final', status: 'ATIVO', criado_em: store.now(), atualizado_em: store.now() });
      idCli = cf.id_cliente;
    }
    return salvarOS(ctx, { os: { tipo: 'VENDA', id_cliente: idCli, valor_desconto: d.valor_desconto, obs_cliente: d.observacao }, itens: d.itens });
  }
  function vendaRapida(ctx, d) {
    var res = abrirVenda(ctx, d);
    return finalizarOS(ctx, { id: res.os.id_ordem_servico, pagamentos: d.pagamentos }); // se falhar, a gravação inteira é descartada
  }
  /* O vendedor monta a venda e quem está no caixa recebe. O estoque só baixa no recebimento. */
  function enviarVenda(ctx, d) {
    var res = abrirVenda(ctx, d), falta = {};
    if (!(num(res.os.valor_total_final) > 0)) throw Erro('A venda está sem valor.');
    res.itens.forEach(function (i) { if (i.tipo_item === 'PRODUTO' && i.id_referencia) falta[i.id_referencia] = (falta[i.id_referencia] || 0) + num(i.quantidade); });
    Object.keys(falta).forEach(function (id) { var p = byId(ctx.store, 'PRODUTOS', id); if (p && num(p.estoque_atual) < falta[id]) throw Erro('Estoque insuficiente de "' + p.nome + '": necessário ' + falta[id] + ', disponível ' + num(p.estoque_atual) + '.'); });
    ctx.log('VENDAS', 'ENVIAR_CAIXA', res.os.numero_sequencial + ' enviada ao caixa. Total R$ ' + num(res.os.valor_total_final).toFixed(2));
    return { os: res.os };
  }

  function baixarParcela(ctx, d) {
    ctx.exige('PAGAMENTOS', 'CRIAR');
    var store = ctx.store;
    var p = must(store, 'PAGAMENTOS', d.id, 'Parcela');
    if (p.status !== 'PENDENTE') throw Erro('Esta parcela não está pendente.');
    var fr = FORMAS[d.forma_recebimento] && d.forma_recebimento !== 'A_PRAZO' && d.forma_recebimento !== 'BOLETO' ? d.forma_recebimento : (p.forma_pagamento === 'BOLETO' ? 'BOLETO' : 'DINHEIRO');
    var salvo = store.update('PAGAMENTOS', p.id_pagamento, {
      status: 'PAGO', data_pagamento: hoje(store), id_usuario_recebimento: ctx.user.nome, id_caixa: caixaParaRecebimento(ctx), forma_recebimento: fr, txid: fr === 'PIX' ? str(d.txid, 25) : '',
      valor_recebido: p.valor_parcela
    });
    if (!p.id_ordem_servico) { // lançamento avulso
      ctx.log('PAGAMENTOS', 'RECEBER', 'Conta recebida: ' + p.descricao + ', ' + num(p.valor_parcela).toFixed(2) + ' via ' + FORMAS[fr]);
      return { pagamento: salvo };
    }
    var resto = store.all('PAGAMENTOS').filter(function (x) { return x.id_ordem_servico === p.id_ordem_servico && x.status === 'PENDENTE'; });
    if (!resto.length) store.update('ORDENS_SERVICO', p.id_ordem_servico, { status_pagamento: 'PAGO' });
    var os = byId(store, 'ORDENS_SERVICO', p.id_ordem_servico);
    ctx.log('PAGAMENTOS', 'RECEBER', 'Parcela ' + p.parcela_atual + '/' + p.total_parcelas + ' de ' + (os ? os.numero_sequencial : '') + ' recebida: R$ ' + num(p.valor_parcela).toFixed(2) + (d.forma_recebimento ? ' via ' + (FORMAS[d.forma_recebimento] || d.forma_recebimento) : ''));
    return { pagamento: salvo };
  }

  /* ================================================================
   * CAIXA (abertura, suprimento, sangria, fechamento)
   * ================================================================ */
  function caixaAberto(store) { return store.all('CAIXA').filter(function (c) { return c.status === 'ABERTO'; })[0] || null; }
  function formaEfetiva(p) { return p.forma_recebimento || p.forma_pagamento; }
  /* vincula o recebimento ao caixa aberto; exige caixa se configurado */
  function caixaParaRecebimento(ctx) {
    var cx = caixaAberto(ctx.store);
    if (!cx && String(ctx.config().CAIXA_OBRIGATORIO).toUpperCase() === 'SIM') throw Erro('Abra o caixa antes de receber pagamentos (menu Caixa).');
    return cx ? cx.id_caixa : '';
  }
  function resumoCaixa(store, cx) {
    var pags = store.all('PAGAMENTOS').filter(function (p) { return p.id_caixa === cx.id_caixa && (p.status === 'PAGO' || (p.status === 'ESTORNADO' && cx.fechado_em && String(p.estornado_em || '') > String(cx.fechado_em))); }); // caixa fechado não muda com estorno de depois
    var movs = store.all('CAIXA_MOVIMENTOS').filter(function (m) { return m.id_caixa === cx.id_caixa; });
    var porForma = {};
    pags.forEach(function (p) { var f = formaEfetiva(p); porForma[f] = r2((porForma[f] || 0) + num(p.valor_parcela)); });
    var sup = r2(movs.filter(function (m) { return m.tipo === 'SUPRIMENTO'; }).reduce(function (s, m) { return s + num(m.valor); }, 0));
    var san = r2(movs.filter(function (m) { return m.tipo === 'SANGRIA'; }).reduce(function (s, m) { return s + num(m.valor); }, 0));
    var total = r2(pags.reduce(function (s, p) { return s + num(p.valor_parcela); }, 0));
    return {
      por_forma: porForma, total_recebido: total, suprimentos: sup, sangrias: san, qtd_recebimentos: pags.length,
      esperado_dinheiro: r2(num(cx.saldo_inicial) + (porForma.DINHEIRO || 0) + sup - san), movimentos: movs, pagamentos: pags
    };
  }
  function abrirCaixa(ctx, d) {
    ctx.exige('PAGAMENTOS', 'CRIAR');
    var store = ctx.store;
    var ab = caixaAberto(store);
    if (ab) throw Erro('Já existe um caixa aberto (nº ' + ab.numero + ', por ' + ab.aberto_por + ').');
    var saldo = r2(Math.max(0, num(d.saldo_inicial)));
    var cx = store.insert('CAIXA', { id_caixa: novoId(store, 'CAIXA'), numero: proximoNumero(store, 'CAIXA', 'CX'), status: 'ABERTO', aberto_em: store.now(), aberto_por: ctx.user.nome, saldo_inicial: saldo, observacao: str(d.observacao, 300) });
    ctx.log('CAIXA', 'ABRIR', 'Caixa ' + cx.numero + ' aberto com R$ ' + saldo.toFixed(2));
    return { caixa: cx, resumo: resumoCaixa(store, cx) };
  }
  function movimentarCaixa(ctx, d) {
    ctx.exige('PAGAMENTOS', 'CRIAR');
    var store = ctx.store, cx = caixaAberto(store);
    if (!cx) throw Erro('Não há caixa aberto.');
    var tipo = d.tipo === 'SUPRIMENTO' ? 'SUPRIMENTO' : 'SANGRIA', v = r2(num(d.valor));
    if (!(v > 0)) throw Erro('Informe um valor maior que zero.');
    if (tipo === 'SANGRIA') {
      var disp = resumoCaixa(store, cx).esperado_dinheiro;
      if (v > disp) throw Erro('Sangria maior que o dinheiro em caixa (' + disp.toFixed(2).replace('.', ',') + ').');
      if (!str(d.motivo)) throw Erro('Informe o motivo da sangria.');
    }
    store.insert('CAIXA_MOVIMENTOS', { id_movimento: novoId(store, 'CAIXA_MOVIMENTOS'), id_caixa: cx.id_caixa, tipo: tipo, valor: v, motivo: str(d.motivo, 300), data_hora: store.now(), usuario: ctx.user.nome });
    ctx.log('CAIXA', tipo, 'Caixa ' + cx.numero + ': ' + tipo.toLowerCase() + ' de R$ ' + v.toFixed(2) + (d.motivo ? ' (' + str(d.motivo, 120) + ')' : ''));
    return { caixa: cx, resumo: resumoCaixa(store, cx) };
  }
  function fecharCaixa(ctx, d) {
    ctx.exige('PAGAMENTOS', 'CRIAR');
    var store = ctx.store, cx = caixaAberto(store);
    if (!cx) throw Erro('Não há caixa aberto.');
    var res = resumoCaixa(store, cx), contado = r2(Math.max(0, num(d.contado_dinheiro)));
    var dif = r2(contado - res.esperado_dinheiro);
    if (dif !== 0 && !str(d.observacao)) throw Erro('Há diferença de R$ ' + dif.toFixed(2).replace('.', ',') + '. Explique na observação para fechar.');
    var salvo = store.update('CAIXA', cx.id_caixa, {
      status: 'FECHADO', fechado_em: store.now(), fechado_por: ctx.user.nome, esperado_dinheiro: res.esperado_dinheiro, contado_dinheiro: contado, diferenca: dif,
      resumo_json: JSON.stringify({ por_forma: res.por_forma, total_recebido: res.total_recebido, suprimentos: res.suprimentos, sangrias: res.sangrias, qtd: res.qtd_recebimentos }),
      observacao: [cx.observacao, str(d.observacao, 500)].filter(Boolean).join(' | ')
    });
    ctx.log('CAIXA', 'FECHAR', 'Caixa ' + cx.numero + ' fechado. Recebido R$ ' + res.total_recebido.toFixed(2) + ' · dinheiro esperado R$ ' + res.esperado_dinheiro.toFixed(2) + ' · contado R$ ' + contado.toFixed(2) + (dif ? ' · diferença R$ ' + dif.toFixed(2) : ''));
    return { caixa: salvo, resumo: res };
  }
  function obterCaixa(ctx, d) {
    ctx.exige('PAGAMENTOS', 'LER');
    var store = ctx.store, cx = d.id ? must(store, 'CAIXA', d.id, 'Caixa') : caixaAberto(store);
    return { caixa: cx, resumo: cx ? resumoCaixa(store, cx) : null };
  }

  /* ================================================================
   * PAINEL
   * ================================================================ */
  function resumo(ctx) {
    var store = ctx.store, dia = hoje(store), mes = dia.slice(0, 7);
    var verFat = ctx.pode('RELATORIOS', 'LER'), pags = ctx.pode('PAGAMENTOS', 'LER') ? store.all('PAGAMENTOS') : [];
    var oss = store.all('ORDENS_SERVICO');
    var fat = function (prefixo) { return r2(pags.filter(function (p) { return p.status === 'PAGO' && String(p.data_pagamento).slice(0, prefixo.length) === prefixo; }).reduce(function (s, p) { return s + num(p.valor_parcela); }, 0)); };
    var meses = [];
    for (var i = 5; i >= 0; i--) {
      var dt = new Date(mes + '-15T12:00:00Z'); dt.setUTCMonth(dt.getUTCMonth() - i);
      var m = dt.toISOString().slice(0, 7);
      meses.push({ mes: m, valor: fat(m) });
    }
    var entreguesMes = oss.filter(function (o) { return o.status === 'ENTREGUE' && String(o.data_conclusao).slice(0, 7) === mes; });
    var receber = pags.filter(function (p) { return p.status === 'PENDENTE'; });
    return {
      ve_faturamento: verFat, faturamento_hoje: verFat ? fat(dia) : 0, faturamento_mes: verFat ? fat(mes) : 0, meses: verFat ? meses : [],
      ticket_medio: verFat && entreguesMes.length ? r2(entreguesMes.reduce(function (s, o) { return s + num(o.valor_total_final); }, 0) / entreguesMes.length) : 0,
      os_por_status: OS_STATUS.reduce(function (acc, s) { acc[s] = oss.filter(function (o) { return o.status === s && o.tipo !== 'VENDA'; }).length; return acc; }, {}),
      a_receber: r2(receber.reduce(function (s, p) { return s + num(p.valor_parcela); }, 0)),
      vencidas: receber.filter(function (p) { return String(p.data_vencimento) < dia; }).length,
      orcamentos_abertos: store.all('ORCAMENTOS').filter(function (o) { return o.status === 'ORCAMENTO'; }).length,
      estoque_baixo: store.all('PRODUTOS').filter(function (p) { return p.status !== 'INATIVO' && num(p.estoque_minimo) > 0 && num(p.estoque_atual) <= num(p.estoque_minimo); }).length,
      pagar: ctx.pode('CONTAS_PAGAR', 'LER') ? (function () {
        var ab = store.all('CONTAS_PAGAR').filter(function (c) { return c.status === 'ABERTA'; }), semana = maisMeses(dia, 0);
        var ate7 = new Date(dia + 'T12:00:00Z'); ate7.setUTCDate(ate7.getUTCDate() + 7); semana = ate7.toISOString().slice(0, 10);
        var vencidas = ab.filter(function (c) { return String(c.data_vencimento) < dia; }), hojeL = ab.filter(function (c) { return String(c.data_vencimento) === dia; }), prox = ab.filter(function (c) { return String(c.data_vencimento) > dia && String(c.data_vencimento) <= semana; });
        var soma = function (l) { return r2(l.reduce(function (s, c) { return s + num(c.valor); }, 0)); };
        return { vencidas: vencidas.length, valor_vencidas: soma(vencidas), hoje: hojeL.length, valor_hoje: soma(hojeL), semana: prox.length, valor_semana: soma(prox), total: soma(ab) };
      })() : null
    };
  }

  /* ================================================================
   * CONFIGURAÇÕES E USUÁRIOS
   * ================================================================ */
  var CHAVES_SECRETAS = ['FISCAL_TOKEN'];
  function salvarConfig(ctx, d) {
    ctx.exige('CONFIGURACOES', 'ATUALIZAR');
    var store = ctx.store, valores = d.valores || {}, agora = store.now(), alteradas = [];
    if (valores.PIX_CHAVE) { var ep = pixValidar(valores.PIX_TIPO_CHAVE || 'ALEATORIA', valores.PIX_CHAVE); if (ep) throw Erro(ep); }
    Object.keys(valores).forEach(function (chave) { // valida tudo antes de gravar qualquer coisa
      if (/^TEMA_COR/.test(chave) && valores[chave] && !/^#[0-9a-fA-F]{6}$/.test(String(valores[chave]).trim())) throw Erro('Cor inválida em ' + chave + '.');
    });
    Object.keys(valores).forEach(function (chave) {
      if (!/^(EMPRESA|TEMA|ORCAMENTO|PDF|IMPRESSAO|FISCAL|PIX|CAIXA|VENDA|MSG)_[A-Z0-9_]+$/.test(chave)) return;
      var valor = str(valores[chave], 1000);
      if (CHAVES_SECRETAS.indexOf(chave) >= 0) {
        if (valor) { store.setSecret(chave, valor); alteradas.push(chave + ' (secreto)'); }
        return;
      }
      var linha = store.all('CONFIGURACOES').filter(function (c) { return c.chave === chave; })[0];
      if (linha) {
        if (String(linha.valor) === valor) return;
        store.update('CONFIGURACOES', linha.id_config, { valor: valor, atualizado_em: agora, atualizado_por: ctx.user.nome });
      } else {
        store.insert('CONFIGURACOES', { id_config: novoId(store, 'CONFIGURACOES'), chave: chave, valor: valor, categoria: chave.split('_')[0], atualizado_em: agora, atualizado_por: ctx.user.nome });
      }
      alteradas.push(chave);
    });
    if (alteradas.length) ctx.log('CONFIGURACOES', 'ATUALIZAR', 'Alteradas: ' + alteradas.join(', '));
    return { config: configPublica(ctx) };
  }
  function configPublica(ctx) {
    var c = ctx.config();
    c.FISCAL_TOKEN_DEFINIDO = ctx.store.hasSecret('FISCAL_TOKEN');
    return c;
  }

  function salvarUsuario(ctx, d) {
    var store = ctx.store, u = d.usuario || {};
    var atual = u.id_usuario ? must(store, 'USUARIOS', u.id_usuario, 'Usuário') : null;
    ctx.exige('USUARIOS', atual ? 'ATUALIZAR' : 'CRIAR');
    var reg = {
      nome: str(u.nome, 120), email: str(u.email, 160).toLowerCase(), login: str(u.login, 60).toLowerCase(),
      perfil_id: PERFIS[u.perfil_id] ? u.perfil_id : 'ATENDENTE', status: u.status === 'INATIVO' ? 'INATIVO' : 'ATIVO'
    };
    if (atual && atual.google) { // o dono entra pela conta Google
      if (reg.perfil_id !== 'ADMIN' || reg.status !== 'ATIVO' || u.senha) throw Erro('O dono entra pela conta Google e é sempre administrador.');
      reg.login = atual.login; reg.email = atual.email;
    }
    if (atual) exigeAlcance(ctx, atual.perfil_id);
    exigeAlcance(ctx, reg.perfil_id);
    if (atual && atual.id_usuario === ctx.user.id_usuario) {
      if (reg.perfil_id !== atual.perfil_id || reg.status !== 'ATIVO') throw Erro('Você não pode mudar o seu próprio perfil nem se desativar.');
      if (u.senha) throw Erro('Para mudar a sua senha, use Minha conta.');
    }
    if (reg.nome.length < 2) throw Erro('Informe o nome.');
    if (!(atual && atual.google) && !/^[a-z0-9._-]{3,60}$/.test(reg.login)) throw Erro('Login deve ter 3+ caracteres (letras, números, ponto, traço).');
    if (!emailValido(reg.email)) throw Erro('E-mail inválido.');
    var dup = store.all('USUARIOS').filter(function (x) { return String(x.login).toLowerCase() === reg.login && x.id_usuario !== (atual && atual.id_usuario); })[0];
    if (dup) throw Erro('Login já está em uso.');
    if (u.senha) {
      validarSenha(u.senha);
      var h = store.hashPassword(u.senha);
      reg.senha_hash = h.senha_hash; reg.salt = h.salt; reg.hash_versao = h.hash_versao; reg.trocar_senha = 'SIM'; reg.pin = '';
    } else if (!atual) throw Erro('Defina uma senha inicial.');
    var salvo;
    if (atual) salvo = store.update('USUARIOS', atual.id_usuario, reg);
    else { reg.id_usuario = novoId(store, 'USUARIOS'); reg.criado_em = store.now(); reg.novidades_vista = VERSAO; salvo = store.insert('USUARIOS', reg); }
    ctx.log('USUARIOS', atual ? 'ATUALIZAR' : 'CRIAR', 'Usuário ' + reg.login + ' (' + reg.perfil_id + ')' + (u.senha ? ' — senha redefinida' : ''));
    return { usuario: semSegredos(salvo) };
  }
  /* Ninguém cria, promove ou mexe em alguém que pode mais do que ele mesmo. */
  function exigeAlcance(ctx, perfil) {
    if (ctx.user.perfil_id === 'ADMIN') return;
    var alvo = permissoesDoPerfil(ctx.store, perfil);
    RECURSOS.forEach(function (r) { ACOES.forEach(function (a) {
      if (alvo[r][a] && !ctx.pode(r, a)) throw Erro('Só um administrador pode mexer em usuários com o perfil ' + PERFIS[perfil] + '.');
    }); });
  }
  function validarSenha(s) {
    s = String(s || '');
    if (s.length < 8 || !/[A-Za-z]/.test(s) || !/\d/.test(s)) throw Erro('A senha precisa ter 8+ caracteres, com letras e números.');
  }

  function salvarPermissoes(ctx, d) {
    ctx.exige('USUARIOS', 'APROVAR');
    var store = ctx.store, perfil = d.perfil_id;
    if (!PERFIS[perfil] || perfil === 'ADMIN') throw Erro('Perfil inválido.');
    exigeAlcance(ctx, perfil);
    var novas = [];
    RECURSOS.forEach(function (r) {
      ACOES.forEach(function (a) {
        if (d.matriz && d.matriz[r] && d.matriz[r][a] && !ctx.pode(r, a)) throw Erro('Você não pode dar uma permissão que não tem.');
        novas.push({ id_permissao: novoId(store, 'PERMISSOES'), perfil_id: perfil, recurso: r, acao: a, permitido: !!(d.matriz && d.matriz[r] && d.matriz[r][a]) });
      });
    });
    trocarItens(store, 'PERMISSOES', 'perfil_id', perfil, novas);
    ctx.log('USUARIOS', 'PERMISSOES', 'Permissões do perfil ' + perfil + ' atualizadas');
    return { perfil_id: perfil, matriz: permissoesDoPerfil(store, perfil) };
  }

  /* ================================================================
   * MARCA: logo e imagem de fundo (guardadas em partes na aba ARQUIVOS,
   * sem precisar de permissão do Google Drive)
   * ================================================================ */
  var PARTE = 45000; // limite de ~50 mil caracteres por célula
  function lerArquivo(store, chave) {
    return store.all('ARQUIVOS').filter(function (a) { return a.chave === chave; })
      .sort(function (a, b) { return num(a.parte) - num(b.parte); }).map(function (a) { return String(a.dados); }).join('');
  }
  function gravarConfig(store, chave, valor, quem) {
    var l = store.all('CONFIGURACOES').filter(function (c) { return c.chave === chave; })[0];
    if (l) store.update('CONFIGURACOES', l.id_config, { valor: valor, atualizado_em: store.now(), atualizado_por: quem });
    else store.insert('CONFIGURACOES', { id_config: novoId(store, 'CONFIGURACOES'), chave: chave, valor: valor, categoria: chave.split('_')[0], atualizado_em: store.now(), atualizado_por: quem });
  }
  function salvarMarca(ctx, d) {
    ctx.exige('CONFIGURACOES', 'ATUALIZAR');
    var store = ctx.store, tipo = d.tipo === 'FUNDO' ? 'FUNDO' : 'LOGO', dados = String(d.dados || '');
    if (dados) {
      if (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(dados)) throw Erro('Imagem inválida. Use PNG, JPG ou WebP.');
      if (dados.length > 1400000) throw Erro('Imagem muito grande mesmo depois de reduzida. Tente outra imagem.');
    }
    var agora = store.now(), partes = [];
    for (var i = 0, n = 0; i < dados.length; i += PARTE, n++) {
      partes.push({ id_arquivo: novoId(store, 'ARQUIVOS'), chave: tipo, parte: n, dados: dados.substr(i, PARTE), atualizado_em: agora });
    }
    trocarItens(store, 'ARQUIVOS', 'chave', tipo, partes);
    var versao = store.uuid().replace(/-/g, '').slice(0, 10);
    gravarConfig(store, 'MARCA_VERSAO', versao, ctx.user.nome);
    ctx.log('CONFIGURACOES', dados ? 'MARCA' : 'MARCA_REMOVER', (tipo === 'LOGO' ? 'Logo' : 'Imagem de fundo') + (dados ? ' atualizada (' + Math.round(dados.length / 1024) + ' KB)' : ' removida'));
    return { versao: versao };
  }
  /* nome, cores, logo e fundo; só manda as imagens se mudaram */
  function marca(store, d) {
    var cfg = {};
    store.all('CONFIGURACOES').forEach(function (c) { if (/^(EMPRESA_NOME_FANTASIA|TEMA_COR_PRIMARIA|TEMA_COR_SECUNDARIA|MARCA_VERSAO)$/.test(c.chave)) cfg[c.chave] = c.valor; });
    var out = { versao: String(cfg.MARCA_VERSAO || ''), nome: cfg.EMPRESA_NOME_FANTASIA || '', cor: cfg.TEMA_COR_SECUNDARIA || '', ink: cfg.TEMA_COR_PRIMARIA || '' };
    if (d && d.versao && String(d.versao) === out.versao) { out.igual = true; return out; }
    out.logo = lerArquivo(store, 'LOGO'); out.fundo = lerArquivo(store, 'FUNDO');
    return out;
  }

  /* ================================================================
   * BOOTSTRAP / LISTAS
   * ================================================================ */
  /* Cada um recebe só o que precisa: custo e margem para quem edita produtos; documento e endereço para quem edita clientes. */
  function semCampos(l, campos) { return l.map(function (o) { var c = {}; for (var k in o) if (campos.indexOf(k) < 0) c[k] = o[k]; return c; }); }
  var CUSTO = ['custo_aquisicao', 'margem_lucro_pct', 'custo_unitario'];
  function veCusto(ctx) { return ctx.pode('PRODUTOS', 'ATUALIZAR') || ctx.pode('PRODUTOS', 'CRIAR'); }
  var MESES_ATIVOS = 24; // o que terminou há mais tempo fica guardado na planilha e abre pelo número
  function recentes(ctx, linhas, terminado, data) {
    var corte = addMeses(hoje(ctx.store), -MESES_ATIVOS);
    return linhas.filter(function (o) { return !terminado(o) || String(o[data] || o.criado_em) >= corte; });
  }
  function bootstrap(ctx) {
    var s = ctx.store, p = function (r) { return ctx.pode(r, 'LER'); };
    var out = {
      usuario: semSegredos(ctx.user), permissoes: ctx.perms, config: configPublica(ctx),
      perfis: PERFIS, formas: FORMAS, recursos: RECURSOS, acoes: ACOES,
      clientes: p('CLIENTES') ? (ctx.pode('CLIENTES', 'ATUALIZAR') ? s.all('CLIENTES') : semCampos(s.all('CLIENTES'), ['cpf_cnpj', 'email', 'cep', 'logradouro', 'numero', 'bairro', 'complemento', 'inscricao_estadual', 'data_nascimento'])) : [],
      veiculos: p('VEICULOS') ? s.all('VEICULOS') : [],
      servicos: p('SERVICOS') ? s.all('SERVICOS') : [],
      produtos: p('PRODUTOS') ? (veCusto(ctx) ? s.all('PRODUTOS') : semCampos(s.all('PRODUTOS'), CUSTO)) : [],
      ve_custo: veCusto(ctx),
      fornecedores: p('FORNECEDORES') ? s.all('FORNECEDORES') : [],
      categorias: s.all('CATEGORIAS'),
      orcamentos: p('ORCAMENTOS') ? semCampos(recentes(ctx, s.all('ORCAMENTOS'), function (o) { return o.status !== 'ORCAMENTO' && o.status !== 'APROVADO'; }, 'data_emissao'), ['token_aprovacao_externa', 'pdf_drive_id']) : [],
      ordens: p('ORDENS_SERVICO') ? recentes(ctx, s.all('ORDENS_SERVICO'), function (o) { return (o.status === 'ENTREGUE' && o.status_pagamento === 'PAGO') || o.status === 'CANCELADA'; }, 'data_conclusao') : [],
      pagamentos: p('PAGAMENTOS') ? recentes(ctx, s.all('PAGAMENTOS'), function (x) { return x.status !== 'PENDENTE'; }, 'data_pagamento') : [],
      documentos: p('FISCAL') ? s.all('DOCUMENTOS_FISCAIS') : [],
      caixas: p('PAGAMENTOS') ? s.all('CAIXA').slice(-40) : [],
      contas_pagar: p('CONTAS_PAGAR') ? listarPagar(ctx).contas : [],
      caixa_aberto: p('PAGAMENTOS') ? (function () { var cx = caixaAberto(s); return cx ? { caixa: cx, resumo: resumoCaixa(s, cx) } : null; })() : null,
      usuarios: (p('USUARIOS') ? s.all('USUARIOS') : []).map(semSegredos),
      mecanicos: s.all('USUARIOS').filter(function (u) { return u.status === 'ATIVO'; }).map(function (u) { return { id_usuario: u.id_usuario, nome: u.nome, perfil_id: u.perfil_id }; }),
      promocoes: ctx.pode('CLIENTES', 'ATUALIZAR') ? s.all('PROMOCOES') : [],
      mensagens: ctx.pode('CLIENTES', 'ATUALIZAR') ? mensagensRecentes(s) : [],
      resumo: resumo(ctx)
    };
    if (ctx.pode('USUARIOS', 'APROVAR')) {
      out.matrizes = {};
      Object.keys(PERFIS).forEach(function (pf) { out.matrizes[pf] = permissoesDoPerfil(s, pf); });
    }
    return out;
  }

  function listar(ctx, d) {
    var tabelas = { MOVIMENTACOES_ESTOQUE: 'ESTOQUE', AUDITORIA: 'AUDITORIA' };
    var rec = tabelas[d.tabela];
    if (!rec) throw Erro('Lista indisponível.');
    ctx.exige(rec, 'LER');
    var rows = ctx.store.all(d.tabela).slice();
    if (d.id_produto) rows = rows.filter(function (r) { return r.id_produto === d.id_produto; });
    rows.sort(function (a, b) { return String(b.data_hora).localeCompare(String(a.data_hora)); });
    var lim = Math.min(Math.max(num(d.limite) || 300, 1), 2000);
    var saida = rows.slice(0, lim);
    return { linhas: veCusto(ctx) ? saida : semCampos(saida, CUSTO), total: rows.length };
  }

  /* ================================================================
   * MODELO FISCAL NEUTRO (o provedor converte para o formato da API)
   * ================================================================ */
  function documentoFiscal(ctx, idOS, modelo) {
    var store = ctx.store;
    var det = obterOS(ctx, { id: idOS });
    var os = det.os;
    if (os.status !== 'ENTREGUE') throw Erro('Finalize a OS antes de emitir o documento fiscal.');
    var cfg = ctx.config();
    var cli = byId(store, 'CLIENTES', os.id_cliente) || {};
    var itens = det.itens.filter(function (i) { return modelo === 'NFSE' ? i.tipo_item === 'SERVICO' : i.tipo_item === 'PRODUTO'; });
    if (!itens.length) throw Erro(modelo === 'NFSE' ? 'Não há serviços nesta OS para NFS-e.' : 'Não há produtos nesta OS para ' + modelo + '.');
    var faltando = [];
    var itensFiscais = itens.map(function (i, idx) {
      var ref = i.id_referencia ? byId(store, i.tipo_item === 'PRODUTO' ? 'PRODUTOS' : 'SERVICOS', i.id_referencia) : null;
      if (modelo !== 'NFSE' && (!ref || !ref.ncm)) faltando.push('NCM de "' + i.descricao + '"');
      return {
        numero: idx + 1, codigo: i.codigo || (ref && (ref.codigo_interno || ref.codigo)) || String(idx + 1), descricao: i.descricao,
        quantidade: i.quantidade, unidade: (ref && ref.unidade_medida) || 'UN', valor_unitario: r2(i.valor_unitario - i.desconto_unitario), valor_total: i.valor_total,
        ncm: ref && ref.ncm, cest: ref && ref.cest, cfop: String((ref && ref.cfop) || cfg.FISCAL_CFOP_PADRAO || '5102'), origem: (ref && ref.origem) || '0',
        csosn: (ref && ref.csosn) || cfg.FISCAL_CSOSN_PADRAO || '102', gtin: ref && ref.codigo_barras,
        codigo_servico: ref && ref.codigo_servico_municipal || cfg.FISCAL_COD_SERVICO_PADRAO, aliquota_iss: ref && ref.aliquota_iss || cfg.FISCAL_ALIQUOTA_ISS
      };
    });
    if (!digits(cfg.EMPRESA_CNPJ) || !cnpjValido(cfg.EMPRESA_CNPJ)) faltando.push('CNPJ válido da empresa');
    if (modelo === 'NFSE' && !cfg.EMPRESA_IM) faltando.push('Inscrição municipal');
    if (modelo !== 'NFSE' && !cfg.EMPRESA_IE) faltando.push('Inscrição estadual');
    if (modelo === 'NFSE' && !/^\d{7}$/.test(String(cfg.EMPRESA_CODIGO_IBGE || ''))) faltando.push('Código IBGE do município');
    if (modelo === 'NFE' && !(cli.logradouro && cli.bairro && cli.cidade && cli.estado && cli.cep)) faltando.push('Endereço completo do cliente (obrigatório na NF-e)');
    if (modelo === 'NFE' && !digits(cli.cpf_cnpj)) faltando.push('CPF/CNPJ do cliente (obrigatório na NF-e)');
    if (faltando.length) throw Erro('Dados fiscais incompletos: ' + faltando.join('; ') + '.');
    var bruto = r2(itensFiscais.reduce(function (s, i) { return s + i.valor_total; }, 0));
    var proporcao = num(os.valor_total_final) > 0 ? bruto / (num(os.subtotal_servicos) + num(os.subtotal_produtos) || 1) : 0;
    var desconto = r2(num(os.valor_desconto) * proporcao);
    var acrescimo = r2(num(os.valor_acrescimo) * proporcao), totalDoc = r2(bruto - desconto + acrescimo);
    // a nota cobre só uma parte da OS (peças ou serviços): cada pagamento entra na mesma proporção e a soma fecha com o total
    var pags = det.pagamentos.filter(function (p) { return p.status !== 'ESTORNADO'; }), pago = pags.reduce(function (s, p) { return s + num(p.valor_parcela); }, 0), falta = totalDoc;
    pags = pags.map(function (p, i) {
      var v = i === pags.length - 1 ? falta : r2(pago > 0 ? totalDoc * num(p.valor_parcela) / pago : 0);
      falta = r2(falta - v);
      return { forma: formaEfetiva(p), valor: v };
    }).filter(function (p) { return p.valor > 0; });
    return {
      modelo: modelo, referencia: (modelo + '-' + os.numero_sequencial).replace(/[^A-Z0-9-]/gi, ''), os: os,
      emitente: { cnpj: digits(cfg.EMPRESA_CNPJ), ie: digits(cfg.EMPRESA_IE), im: digits(cfg.EMPRESA_IM), razao: cfg.EMPRESA_RAZAO_SOCIAL, regime: cfg.FISCAL_REGIME || '1', municipio_ibge: cfg.EMPRESA_CODIGO_IBGE },
      destinatario: { nome: cli.nome_razao, documento: digits(cli.cpf_cnpj), tipo: cli.tipo_pessoa, email: cli.email, telefone: cli.telefone, cep: cli.cep, logradouro: cli.logradouro, numero: cli.numero, bairro: cli.bairro, cidade: cli.cidade, uf: cli.estado },
      itens: itensFiscais, desconto: desconto, acrescimo: acrescimo, total: totalDoc, pagamentos: pags,
      mesma_cidade: chaveNome(cli.cidade) === chaveNome(String(cfg.EMPRESA_CIDADE_UF || '').split(/[\/-]/)[0])
    };
  }

  function registrarDocumento(ctx, doc, resp) {
    var store = ctx.store, agora = store.now();
    var existente = store.all('DOCUMENTOS_FISCAIS').filter(function (f) { return f.referencia === doc.referencia; })[0];
    var reg = {
      id_ordem_servico: doc.os.id_ordem_servico, modelo: doc.modelo, provedor: resp.provedor, ambiente: resp.ambiente,
      referencia: doc.referencia, status: resp.status, numero: resp.numero || '', serie: resp.serie || '', chave: resp.chave || '',
      protocolo: resp.protocolo || '', url_danfe: resp.url_danfe || '', url_xml: resp.url_xml || '', mensagem: str(resp.mensagem, 1000),
      valor_total: doc.total, atualizado_em: agora, id_usuario: ctx.user.nome
    };
    var salvo = existente ? store.update('DOCUMENTOS_FISCAIS', existente.id_documento, reg)
      : store.insert('DOCUMENTOS_FISCAIS', (reg.id_documento = novoId(store, 'DOCUMENTOS_FISCAIS'), reg.criado_em = agora, reg));
    ctx.log('FISCAL', 'EMITIR', doc.modelo + ' ' + doc.referencia + ' → ' + resp.status + (resp.mensagem ? ' (' + str(resp.mensagem, 160) + ')' : ''));
    return salvo;
  }


  /* ================================================================
   * CATÁLOGO PADRÃO (preços sugeridos — ajuste à realidade da oficina)
   * NCM: conferir com o contador/fornecedor antes de emitir nota.
   * ================================================================ */
  var CATALOGO_PADRAO = {
    // [código, nome, valor mão de obra, minutos, categoria]
    servicos: [
      ['SRV-0001', 'Troca de óleo e filtro', 60, 30, 'REVISAO'],
      ['SRV-0002', 'Alinhamento de direção', 80, 40, 'SUSPENSAO'],
      ['SRV-0003', 'Balanceamento (4 rodas)', 60, 40, 'SUSPENSAO'],
      ['SRV-0004', 'Alinhamento e balanceamento', 120, 60, 'SUSPENSAO'],
      ['SRV-0005', 'Revisão do sistema de freios', 120, 60, 'FREIOS'],
      ['SRV-0006', 'Troca de pastilhas de freio (eixo)', 80, 45, 'FREIOS'],
      ['SRV-0007', 'Troca de discos de freio (par)', 120, 60, 'FREIOS'],
      ['SRV-0008', 'Sangria / troca do fluido de freio', 70, 40, 'FREIOS'],
      ['SRV-0009', 'Diagnóstico eletrônico (scanner)', 100, 30, 'ELETRICA'],
      ['SRV-0010', 'Limpeza de bicos injetores', 150, 90, 'MOTOR'],
      ['SRV-0011', 'Troca de velas de ignição', 60, 30, 'MOTOR'],
      ['SRV-0012', 'Troca de correia dentada', 350, 180, 'MOTOR'],
      ['SRV-0013', 'Troca de correia do alternador', 80, 40, 'MOTOR'],
      ['SRV-0014', 'Troca do líquido de arrefecimento', 80, 40, 'MOTOR'],
      ['SRV-0015', 'Higienização do ar-condicionado', 140, 60, 'AR'],
      ['SRV-0016', 'Carga de gás do ar-condicionado', 200, 60, 'AR'],
      ['SRV-0017', 'Troca de amortecedores (par)', 220, 120, 'SUSPENSAO'],
      ['SRV-0018', 'Troca de embreagem', 450, 300, 'MOTOR'],
      ['SRV-0019', 'Troca de bateria', 30, 15, 'ELETRICA'],
      ['SRV-0020', 'Troca de lâmpada', 20, 10, 'ELETRICA'],
      ['SRV-0021', 'Revisão completa (check-up)', 250, 150, 'REVISAO'],
      ['SRV-0022', 'Hora técnica de mão de obra', 100, 60, 'GERAL']
    ],
    // [código, nome, unidade, custo, preço, estoque mínimo, NCM, categoria, fabricante]
    produtos: [
      ['OLE-5W30', 'Óleo de motor 5W30 sintético 1L', 'L', 32, 58, 12, '27101932', 'LUBRIFICANTES', ''],
      ['OLE-15W40', 'Óleo de motor 15W40 semissintético 1L', 'L', 24, 42, 12, '27101932', 'LUBRIFICANTES', ''],
      ['OLE-20W50', 'Óleo de motor 20W50 mineral 1L', 'L', 19, 34, 12, '27101932', 'LUBRIFICANTES', ''],
      ['FIL-OLEO', 'Filtro de óleo', 'UN', 14, 32, 5, '84212300', 'PECAS', ''],
      ['FIL-AR', 'Filtro de ar do motor', 'UN', 22, 49, 4, '84213100', 'PECAS', ''],
      ['FIL-COMB', 'Filtro de combustível', 'UN', 18, 42, 4, '84212300', 'PECAS', ''],
      ['FIL-CABINE', 'Filtro de cabine (ar-condicionado)', 'UN', 20, 45, 4, '84213100', 'PECAS', ''],
      ['PAS-DIANT', 'Pastilha de freio dianteira (jogo)', 'JG', 75, 150, 3, '87083090', 'PECAS', ''],
      ['DIS-DIANT', 'Disco de freio dianteiro (par)', 'PC', 180, 320, 2, '87083090', 'PECAS', ''],
      ['FLU-DOT4', 'Fluido de freio DOT 4 500ml', 'UN', 21, 42, 3, '38190000', 'LUBRIFICANTES', ''],
      ['ADI-RAD', 'Aditivo para radiador 1L', 'UN', 15, 32, 4, '38200000', 'LUBRIFICANTES', ''],
      ['VEL-IGN', 'Vela de ignição', 'UN', 18, 38, 8, '85111000', 'PECAS', ''],
      ['KIT-CORR', 'Kit correia dentada + tensor', 'KIT', 210, 389, 1, '40103900', 'PECAS', ''],
      ['COR-ALT', 'Correia do alternador (poly-V)', 'UN', 35, 75, 2, '40103900', 'PECAS', ''],
      ['BAT-60', 'Bateria 60Ah', 'UN', 380, 590, 1, '85071000', 'ACESSORIOS', ''],
      ['LAM-H4', 'Lâmpada H4 12V 60/55W', 'UN', 18, 39, 6, '85392110', 'ACESSORIOS', ''],
      ['LAM-H7', 'Lâmpada H7 12V 55W', 'UN', 18, 39, 6, '85392110', 'ACESSORIOS', ''],
      ['PAL-LIMP', 'Palheta do limpador (par)', 'JG', 35, 70, 2, '85129000', 'ACESSORIOS', ''],
      ['AMO-DIANT', 'Amortecedor dianteiro', 'UN', 190, 340, 2, '87088000', 'PECAS', ''],
      ['GAS-R134', 'Gás refrigerante R134a (carga)', 'UN', 60, 120, 2, '29034500', 'OUTROS', '']
    ]
  };
  /* Auto elétrica: serviços e peças comuns (preços sugeridos; NCM a conferir com o contador). */
  var CATALOGO_ELETRICA = {
    servicos: [
      ['ELE-0001', 'Diagnóstico elétrico completo', 120, 60, 'ELETRICA'],
      ['ELE-0002', 'Teste de bateria e do sistema de carga', 40, 20, 'ELETRICA'],
      ['ELE-0003', 'Revisão de alternador', 180, 120, 'ELETRICA'],
      ['ELE-0004', 'Revisão de motor de arranque', 180, 120, 'ELETRICA'],
      ['ELE-0005', 'Troca de escovas do alternador', 90, 60, 'ELETRICA'],
      ['ELE-0006', 'Troca de regulador de voltagem', 80, 45, 'ELETRICA'],
      ['ELE-0007', 'Troca do automático do motor de partida', 90, 60, 'ELETRICA'],
      ['ELE-0008', 'Troca de bateria (com teste)', 30, 15, 'ELETRICA'],
      ['ELE-0009', 'Reparo em chicote elétrico (hora)', 100, 60, 'ELETRICA'],
      ['ELE-0010', 'Instalação de farol auxiliar ou de milha', 120, 60, 'ELETRICA'],
      ['ELE-0011', 'Instalação de lâmpadas de LED', 60, 30, 'ELETRICA'],
      ['ELE-0012', 'Regulagem de faróis', 40, 20, 'ELETRICA'],
      ['ELE-0013', 'Reparo de vidro elétrico', 150, 90, 'ELETRICA'],
      ['ELE-0014', 'Reparo de trava elétrica', 120, 60, 'ELETRICA'],
      ['ELE-0015', 'Reparo de ventoinha do radiador', 120, 60, 'ELETRICA'],
      ['ELE-0016', 'Reparo no painel de instrumentos', 200, 120, 'ELETRICA'],
      ['ELE-0017', 'Diagnóstico de injeção eletrônica (scanner)', 100, 30, 'INJECAO'],
      ['ELE-0018', 'Limpeza de bicos injetores', 150, 90, 'INJECAO'],
      ['ELE-0019', 'Instalação de alarme', 180, 120, 'SOM'],
      ['ELE-0020', 'Instalação de som ou central multimídia', 150, 90, 'SOM'],
      ['ELE-0021', 'Instalação de câmera de ré', 150, 90, 'SOM'],
      ['ELE-0022', 'Hora técnica de eletricista', 100, 60, 'ELETRICA']
    ],
    produtos: [
      ['BAT-45', 'Bateria 45Ah', 'UN', 320, 499, 1, '85071000', 'ELETRICA', ''],
      ['BAT-60', 'Bateria 60Ah', 'UN', 380, 590, 1, '85071000', 'ELETRICA', ''],
      ['BAT-70', 'Bateria 70Ah', 'UN', 450, 690, 1, '85071000', 'ELETRICA', ''],
      ['ESC-ALT', 'Escova do alternador (jogo)', 'JG', 18, 45, 4, '85119000', 'ELETRICA', ''],
      ['REG-VOLT', 'Regulador de voltagem 12V', 'UN', 45, 95, 2, '85119000', 'ELETRICA', ''],
      ['RET-ALT', 'Ponte retificadora do alternador', 'UN', 60, 130, 2, '85119000', 'ELETRICA', ''],
      ['ROL-ALT', 'Rolamento do alternador', 'UN', 18, 45, 4, '84821010', 'ELETRICA', ''],
      ['AUT-PART', 'Automático do motor de partida', 'UN', 65, 140, 2, '85119000', 'ELETRICA', ''],
      ['BEN-PART', 'Bendix do motor de partida', 'UN', 55, 120, 2, '85119000', 'ELETRICA', ''],
      ['BOB-IGN', 'Bobina de ignição', 'UN', 150, 290, 1, '85113020', 'ELETRICA', ''],
      ['SEN-TEMP', 'Sensor de temperatura', 'UN', 35, 80, 2, '90251990', 'ELETRICA', ''],
      ['REL-4T', 'Relé auxiliar 12V 4 terminais', 'UN', 9, 25, 10, '85364900', 'ELETRICA', ''],
      ['FUS-KIT', 'Fusíveis de lâmina (kit sortido)', 'KIT', 12, 30, 3, '85361000', 'ELETRICA', ''],
      ['LAM-H4', 'Lâmpada H4 12V 60/55W', 'UN', 18, 39, 6, '85392110', 'ELETRICA', ''],
      ['LAM-H7', 'Lâmpada H7 12V 55W', 'UN', 18, 39, 6, '85392110', 'ELETRICA', ''],
      ['LED-H4', 'Lâmpada de LED H4 (par)', 'PAR', 60, 140, 2, '85395000', 'ELETRICA', ''],
      ['FIO-15', 'Fio automotivo 1,5 mm', 'M', 1.2, 3, 50, '85444200', 'ELETRICA', ''],
      ['FIO-25', 'Fio automotivo 2,5 mm', 'M', 1.8, 4.5, 50, '85444200', 'ELETRICA', ''],
      ['TER-KIT', 'Terminais elétricos (kit)', 'KIT', 15, 35, 3, '85369090', 'ELETRICA', ''],
      ['TER-BAT', 'Terminal de bateria (par)', 'PAR', 12, 30, 4, '85369090', 'ELETRICA', ''],
      ['FIT-ISO', 'Fita isolante 20 m', 'UN', 5, 12, 10, '39199090', 'ELETRICA', ''],
      ['MAQ-VID', 'Máquina de vidro elétrico', 'UN', 130, 260, 1, '85013100', 'ELETRICA', ''],
      ['ATU-TRAVA', 'Atuador de trava elétrica', 'UN', 35, 85, 2, '85013100', 'ELETRICA', ''],
      ['ALARME', 'Alarme automotivo', 'UN', 140, 280, 1, '85311090', 'ACESSORIOS', ''],
      ['CAM-RE', 'Câmera de ré', 'UN', 70, 160, 1, '85258929', 'ACESSORIOS', '']
    ]
  };
  function chaveNome(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }

  /* d.ramo: MECANICA (padrão), ELETRICA (auto elétrica) ou AMBOS. */
  function carregarCatalogoPadrao(ctx, d) {
    ctx.exige('PRODUTOS', 'CRIAR');
    var ramo = d && d.ramo ? String(d.ramo) : 'MECANICA';
    if (['MECANICA', 'ELETRICA', 'AMBOS'].indexOf(ramo) < 0) throw Erro('Ramo inválido.');
    var listas = ramo === 'ELETRICA' ? [CATALOGO_ELETRICA] : ramo === 'AMBOS' ? [CATALOGO_PADRAO, CATALOGO_ELETRICA] : [CATALOGO_PADRAO];
    var cat = { servicos: [], produtos: [] };
    listas.forEach(function (l) { cat.servicos = cat.servicos.concat(l.servicos); cat.produtos = cat.produtos.concat(l.produtos); });
    var store = ctx.store, agora = store.now(), ns = 0, np = 0;
    var srvAtuais = store.all('SERVICOS'), prdAtuais = store.all('PRODUTOS');
    var temS = function (c, n) { return srvAtuais.some(function (s) { return String(s.codigo) === c || chaveNome(s.nome) === chaveNome(n); }); };
    var temP = function (c, n) { return prdAtuais.some(function (p) { return String(p.codigo_interno) === c || chaveNome(p.nome) === chaveNome(n); }); };
    var novosS = [], novosP = [];
    cat.servicos.forEach(function (s) {
      if (temS(s[0], s[1]) || novosS.some(function (x) { return x.codigo === s[0] || chaveNome(x.nome) === chaveNome(s[1]); })) return;
      novosS.push({ id_servico: novoId(store, 'SERVICOS'), codigo: s[0], nome: s[1], valor_mao_obra: s[2], tempo_estimado_min: s[3], id_categoria: s[4], descricao: '', status: 'ATIVO', criado_em: agora, atualizado_em: agora, codigo_servico_municipal: '1401', aliquota_iss: '' });
      ns++;
    });
    cat.produtos.forEach(function (p) {
      if (temP(p[0], p[1]) || novosP.some(function (x) { return x.codigo_interno === p[0] || chaveNome(x.nome) === chaveNome(p[1]); })) return;
      novosP.push({ id_produto: novoId(store, 'PRODUTOS'), codigo_interno: p[0], codigo_barras: '', nome: p[1], descricao: '', id_categoria: p[7], fabricante: p[8], id_fornecedor_padrao: '', custo_aquisicao: p[3], preco_venda: p[4], margem_lucro_pct: r2((p[4] - p[3]) / p[3] * 100), estoque_atual: 0, estoque_minimo: p[5], localizacao: '', unidade_medida: p[2], status: 'ATIVO', criado_em: agora, atualizado_em: agora, ncm: p[6], cest: '', cfop: '5102', origem: '0', csosn: '102' });
      np++;
    });
    store.insertMany('SERVICOS', novosS); store.insertMany('PRODUTOS', novosP);
    if (ns || np) ctx.log('PRODUTOS', 'CATALOGO_PADRAO', 'Catálogo padrão carregado: ' + ns + ' serviço(s) e ' + np + ' produto(s).');
    return { servicos: ns, produtos: np };
  }

  /* Importação em lote (colar do Excel). linhas: [{tipo, nome, preco, codigo, custo, estoque, estoque_minimo, unidade, ncm}] */
  function importarCatalogo(ctx, d) {
    ctx.exige('PRODUTOS', 'CRIAR');
    var store = ctx.store, linhas = Array.isArray(d.linhas) ? d.linhas : [];
    if (!linhas.length) throw Erro('Nenhuma linha para importar.');
    if (linhas.length > 300) throw Erro('Importe no máximo 300 linhas por vez.');
    var agora = store.now(), ok = { servicos: 0, produtos: 0 }, pulados = [], erros = [];
    linhas.forEach(function (l, i) {
      var n = i + 1;
      try {
        var nome = str(l.nome, 120), preco = r2(num(l.preco)), cod = str(l.codigo, 40);
        if (!nome) throw Erro('sem nome');
        if (String(l.preco === undefined ? '' : l.preco).trim() === '' || !(preco >= 0)) throw Erro('sem preço');
        if (l.tipo === 'SERVICO') {
          if (store.all('SERVICOS').some(function (s) { return s.status !== 'INATIVO' && ((cod && String(s.codigo) === cod) || chaveNome(s.nome) === chaveNome(nome)); })) { pulados.push(n + ': ' + nome); return; }
          if (!cod) cod = 'SRV-' + ('000' + (store.all('SERVICOS').length + 1)).slice(-4);
          store.insert('SERVICOS', { id_servico: novoId(store, 'SERVICOS'), codigo: cod, nome: nome, valor_mao_obra: preco, tempo_estimado_min: Math.max(0, Math.round(num(l.minutos))), id_categoria: 'GERAL', descricao: '', status: 'ATIVO', criado_em: agora, atualizado_em: agora, codigo_servico_municipal: '1401', aliquota_iss: '' });
          ok.servicos++;
        } else {
          if (store.all('PRODUTOS').some(function (p) { return p.status !== 'INATIVO' && ((cod && String(p.codigo_interno) === cod) || chaveNome(p.nome) === chaveNome(nome)); })) { pulados.push(n + ': ' + nome); return; }
          var custo = r2(Math.max(0, num(l.custo)));
          var reg = store.insert('PRODUTOS', { id_produto: novoId(store, 'PRODUTOS'), codigo_interno: cod, codigo_barras: digits(l.codigo_barras).slice(0, 14), nome: nome, descricao: '', id_categoria: 'PECAS', fabricante: str(l.fabricante, 80), id_fornecedor_padrao: '', custo_aquisicao: custo, preco_venda: preco, margem_lucro_pct: custo > 0 ? r2((preco - custo) / custo * 100) : '', estoque_atual: 0, estoque_minimo: Math.max(0, num(l.estoque_minimo)), localizacao: '', unidade_medida: (str(l.unidade, 6) || 'UN').toUpperCase(), status: 'ATIVO', criado_em: agora, atualizado_em: agora, ncm: digits(l.ncm).slice(0, 8), cest: '', cfop: '5102', origem: '0', csosn: '102' });
          if (num(l.estoque) > 0) movimentar(ctx, { id_produto: reg.id_produto, tipo: 'ENTRADA', quantidade: num(l.estoque), custo_unitario: custo, motivo: 'Estoque inicial (importação)' }, true);
          ok.produtos++;
        }
      } catch (e) { erros.push('Linha ' + n + ': ' + (e.message || e)); }
    });
    ctx.log('PRODUTOS', 'IMPORTAR', 'Importados ' + ok.servicos + ' serviço(s) e ' + ok.produtos + ' produto(s); ' + pulados.length + ' já existiam; ' + erros.length + ' com erro.');
    return { importados: ok, pulados: pulados, erros: erros };
  }


  /* ================================================================
   * ENTRADA DE ESTOQUE PELA NOTA FISCAL DE COMPRA (XML da NF-e)
   * O aparelho lê o XML e manda os itens já conferidos pela pessoa.
   * Aqui tudo é validado antes de gravar: se algo estiver errado,
   * nada entra. A mesma nota não entra duas vezes (id_origem NFE:chave).
   * ================================================================ */
  function origemNota(chave) { return 'NFE:' + chave; }
  function notaLancada(store, chave) {
    var o = origemNota(chave);
    return store.all('MOVIMENTACOES_ESTOQUE').filter(function (m) { return String(m.id_origem) === o; })[0] || null;
  }
  function gtinValido(c) {
    c = digits(c);
    if ([8, 12, 13, 14].indexOf(c.length) < 0 || /^0+$/.test(c)) return false;
    var soma = 0, n = c.length;
    for (var i = 0; i < n - 1; i++) soma += Number(c[n - 2 - i]) * (i % 2 === 0 ? 3 : 1);
    return (10 - soma % 10) % 10 === Number(c[n - 1]);
  }
  function verificarNota(ctx, d) {
    ctx.exige('ESTOQUE', 'LER');
    var chave = digits(d.chave);
    if (chave.length !== 44) throw Erro('A chave da nota tem 44 números.');
    var m = notaLancada(ctx.store, chave);
    return { chave: chave, lancada: !!m, quando: m ? m.data_hora : '', por: m ? m.nome_usuario : '' };
  }
  function entradaNota(ctx, d) {
    ctx.exige('ESTOQUE', 'ATUALIZAR');
    var store = ctx.store, agora = store.now();
    var chave = digits(d.chave);
    if (chave.length !== 44) throw Erro('A chave da nota tem 44 números. Confira o arquivo XML.');
    var ja = notaLancada(store, chave);
    if (ja) throw Erro('Esta nota já deu entrada no estoque em ' + String(ja.data_hora).slice(0, 10).split('-').reverse().join('/') + (ja.nome_usuario ? ', por ' + ja.nome_usuario : '') + '.');
    var f = d.fornecedor || {}, cnpj = digits(f.cnpj);
    if (cnpj.length !== 14 && cnpj.length !== 11) throw Erro('O CNPJ do fornecedor não veio na nota.');
    var itens = Array.isArray(d.itens) ? d.itens : [];
    if (!itens.length) throw Erro('A nota não tem itens.');
    if (itens.length > 300) throw Erro('A nota tem itens demais (máximo 300).');
    var numero = str(d.numero, 20);
    var produtos = store.all('PRODUTOS');
    var boletos = Array.isArray(d.contas_pagar) ? d.contas_pagar : [];
    if (boletos.length) {
      ctx.exige('CONTAS_PAGAR', 'CRIAR');
      if (boletos.length > 60) throw Erro('Parcelas demais na nota (máximo 60).');
      boletos.forEach(function (b, i) {
        if (!(r2(num(b.valor)) > 0)) throw Erro('Parcela ' + (i + 1) + ' da nota sem valor.');
        if (!dataValida(b.vencimento)) throw Erro('Parcela ' + (i + 1) + ' da nota sem data de vencimento.');
      });
    }

    // 1) confere tudo antes de gravar qualquer coisa
    var plano = itens.map(function (it, i) {
      var n = i + 1, nome = str(it.nome, 120) || 'Item ' + n;
      var qNota = num(it.qtd_nota), fator = num(it.fator) || 1;
      if (!(qNota > 0)) throw Erro('Item ' + n + ' (' + nome + '): quantidade inválida.');
      if (!(fator > 0) || fator > 10000) throw Erro('Item ' + n + ' (' + nome + '): o fator de conversão precisa ser maior que zero.');
      var qtd = Math.round(qNota * fator * 1000) / 1000, total = r2(Math.max(0, num(it.custo_total)));
      if (it.acao === 'IGNORAR') return { ignorar: true };
      var p = { n: n, nome: nome, qtd: qtd, custo: qtd > 0 ? Math.round(total / qtd * 10000) / 10000 : 0, cod: str(it.cod, 60), ean: gtinValido(it.ean) ? digits(it.ean) : '' };
      if (it.acao === 'VINCULAR') {
        p.prod = produtos.filter(function (x) { return x.id_produto === it.id_produto; })[0];
        if (!p.prod) throw Erro('Item ' + n + ' (' + nome + '): o produto escolhido não existe mais. Escolha outro.');
      } else if (it.acao === 'NOVO') {
        ctx.exige('PRODUTOS', 'CRIAR');
        var preco = r2(num(it.preco_venda));
        if (!(preco > 0)) throw Erro('Item ' + n + ' (' + nome + '): informe o preço de venda.');
        p.novo = { preco: preco, unidade: (str(it.unidade, 6) || 'UN').toUpperCase(), ncm: digits(it.ncm).slice(0, 8), cest: digits(it.cest).slice(0, 7), categoria: str(it.id_categoria, 40) || 'PECAS', minimo: Math.max(0, num(it.estoque_minimo)) };
      } else throw Erro('Item ' + n + ' (' + nome + '): escolha se é um produto novo ou qual produto do estoque.');
      return p;
    }).filter(function (p) { return !p.ignorar; });
    if (!plano.length) throw Erro('Nenhum item para dar entrada.');

    // 2) fornecedor: acha pelo CNPJ ou cadastra
    var forn = store.all('FORNECEDORES').filter(function (x) { return digits(x.cnpj_cpf) === cnpj; })[0], fornNovo = false;
    if (!forn) {
      forn = store.insert('FORNECEDORES', { id_fornecedor: novoId(store, 'FORNECEDORES'), razao_social: str(f.razao, 120) || 'Fornecedor ' + cnpj, nome_fantasia: str(f.fantasia, 120), cnpj_cpf: cnpj,
        inscricao_estadual: str(f.ie, 20), telefone: digits(f.telefone).slice(0, 13), whatsapp: '', email: str(f.email, 120), endereco_completo: str(f.endereco, 300), contato_responsavel: '', status: 'ATIVO', criado_em: agora, atualizado_em: agora });
      fornNovo = true;
    }

    // 3) produtos novos e vínculos
    var codigoLivre = function (c) { return !!c && !store.all('PRODUTOS').some(function (x) { return String(x.codigo_interno) === c; }); };
    var marca = function (lista, cod) { var k = cnpj + ':' + cod; var l = String(lista || '').split(';').filter(Boolean); if (cod && l.indexOf(k) < 0) l.push(k); return l.join(';').slice(0, 2000); };
    var criados = 0;
    plano.forEach(function (p) {
      if (p.novo) {
        var cod = codigoLivre(p.cod) ? p.cod : (p.cod ? cnpj.slice(0, 8) + '-' + p.cod : '');
        p.prod = store.insert('PRODUTOS', { id_produto: novoId(store, 'PRODUTOS'), codigo_interno: str(cod, 40), codigo_barras: p.ean, nome: p.nome, descricao: '', id_categoria: p.novo.categoria, fabricante: '', id_fornecedor_padrao: forn.id_fornecedor,
          custo_aquisicao: r2(p.custo), preco_venda: p.novo.preco, margem_lucro_pct: p.custo > 0 ? r2((p.novo.preco - p.custo) / p.custo * 100) : '', estoque_atual: 0, estoque_minimo: p.novo.minimo, localizacao: '', unidade_medida: p.novo.unidade,
          status: 'ATIVO', criado_em: agora, atualizado_em: agora, ncm: p.novo.ncm, cest: p.novo.cest, cfop: '5102', origem: '0', csosn: '102', codigos_fornecedor: marca('', p.cod) });
        criados++;
      } else {
        var patch = { codigos_fornecedor: marca(p.prod.codigos_fornecedor, p.cod), atualizado_em: agora };
        if (!p.prod.id_fornecedor_padrao) patch.id_fornecedor_padrao = forn.id_fornecedor;
        if (!digits(p.prod.codigo_barras) && p.ean) patch.codigo_barras = p.ean;
        if (p.prod.status === 'INATIVO') patch.status = 'ATIVO';
        store.update('PRODUTOS', p.prod.id_produto, patch);
      }
    });

    // 4) entrada no estoque, com o custo real de cada item
    var motivo = 'NF ' + (numero || chave.slice(25, 34).replace(/^0+/, '')) + ' · ' + (str(f.fantasia, 60) || str(f.razao, 60) || cnpj);
    var total = 0;
    plano.forEach(function (p) {
      if (!(p.qtd > 0)) return;
      movimentar(ctx, { id_produto: p.prod.id_produto, tipo: 'ENTRADA', quantidade: p.qtd, custo_unitario: p.custo, id_origem: origemNota(chave), motivo: motivo }, true);
      total += p.qtd * p.custo;
    });
    if (boletos.length) {
      var grupoNota = boletos.length > 1 ? store.uuid() : '', descNota = 'NF ' + (numero || chave.slice(25, 34).replace(/^0+/, '')) + ' · ' + (str(f.fantasia, 60) || str(f.razao, 60) || cnpj);
      store.insertMany('CONTAS_PAGAR', boletos.map(function (b, i) {
        return { id_conta: novoId(store, 'CONTAS_PAGAR'), descricao: descNota, id_fornecedor: forn.id_fornecedor, categoria: 'FORNECEDORES', valor: r2(num(b.valor)), data_vencimento: b.vencimento,
          data_pagamento: '', valor_pago: '', status: 'ABERTA', forma_pagamento: '', documento: str(b.documento, 60), parcela: boletos.length > 1 ? i + 1 : '', total_parcelas: boletos.length > 1 ? boletos.length : '',
          id_grupo: grupoNota, id_origem: origemNota(chave), obs: '', id_caixa: '', id_usuario: ctx.user.nome, criado_em: agora, atualizado_em: agora };
      }));
    }
    ctx.log('ESTOQUE', 'ENTRADA_NOTA', motivo + ': ' + plano.length + ' item(ns), ' + criados + ' produto(s) novo(s), total ' + r2(total).toFixed(2) + ' · chave ' + chave);
    var ids = plano.map(function (p) { return p.prod.id_produto; });
    var finais = store.all('PRODUTOS').filter(function (x) { return ids.indexOf(x.id_produto) >= 0; });
    return { chave: chave, itens: plano.length, criados: criados, fornecedor: byId(store, 'FORNECEDORES', forn.id_fornecedor), fornecedor_novo: fornNovo,
      total: r2(total), contas_pagar: boletos.length, produtos: veCusto(ctx) ? finais : semCampos(finais, CUSTO) };
  }


  /* ================================================================
   * CONTAS A PAGAR (fornecedores, aluguel, luz, salários, impostos...)
   * Status: ABERTA, PAGA ou CANCELADA. Vencida = aberta com vencimento antes de hoje.
   * ================================================================ */
  var CATEGORIAS_PAGAR = ['FORNECEDORES', 'ALUGUEL', 'ENERGIA_AGUA', 'TELEFONE_INTERNET', 'SALARIOS', 'IMPOSTOS', 'FERRAMENTAS', 'MANUTENCAO', 'OUTROS'];
  function dataValida(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) && !isNaN(Date.parse(s + 'T12:00:00Z')) && new Date(s + 'T12:00:00Z').toISOString().slice(0, 10) === s; } // 31/02 não existe
  function maisMeses(data, n) {
    var p = data.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1 + n, 1, 12));
    var ult = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0, 12)).getUTCDate();
    d.setUTCDate(Math.min(p[2], ult));
    return d.toISOString().slice(0, 10);
  }
  function contaRepetida(store, c, ignorarId) {
    return store.all('CONTAS_PAGAR').filter(function (x) {
      if (x.status === 'CANCELADA' || x.id_conta === ignorarId) return false;
      var mesmoDono = c.id_fornecedor ? x.id_fornecedor === c.id_fornecedor : nomeIgual(x.descricao, c.descricao);
      return mesmoDono && Math.abs(num(x.valor) - num(c.valor)) < 0.005 && String(x.data_vencimento) === String(c.data_vencimento);
    })[0] || null;
  }
  function listarPagar(ctx) {
    ctx.exige('CONTAS_PAGAR', 'LER');
    var corte = maisMeses(hoje(ctx.store), -24);
    return { contas: ctx.store.all('CONTAS_PAGAR').filter(function (c) { return c.status === 'ABERTA' || String(c.data_vencimento) >= corte; }), categorias: CATEGORIAS_PAGAR };
  }
  function salvarPagar(ctx, d) {
    var store = ctx.store, e = d.conta || {}, agora = store.now();
    var atual = e.id_conta ? must(store, 'CONTAS_PAGAR', e.id_conta, 'Conta') : null;
    ctx.exige('CONTAS_PAGAR', atual ? 'ATUALIZAR' : 'CRIAR');
    if (atual && atual.status !== 'ABERTA') throw Erro('Só dá para editar conta em aberto. Desfaça o pagamento antes.');
    var c = { descricao: str(e.descricao, 150), id_fornecedor: str(e.id_fornecedor, 60), categoria: CATEGORIAS_PAGAR.indexOf(e.categoria) >= 0 ? e.categoria : 'OUTROS',
      valor: r2(num(e.valor)), data_vencimento: str(e.data_vencimento, 10), documento: str(e.documento, 60), obs: str(e.obs, 500) };
    if (c.id_fornecedor) must(store, 'FORNECEDORES', c.id_fornecedor, 'Fornecedor');
    if (!c.descricao) { var fo = c.id_fornecedor && byId(store, 'FORNECEDORES', c.id_fornecedor); c.descricao = fo ? (fo.nome_fantasia || fo.razao_social) : ''; }
    if (!c.descricao) throw Erro('Informe a descrição da conta (ex.: Aluguel, Luz, Peças Norte).');
    if (!(c.valor > 0)) throw Erro('Informe o valor da conta.');
    if (!dataValida(c.data_vencimento)) throw Erro('Informe a data de vencimento.');
    if (atual) {
      if (!d.confirmado) { var rep1 = contaRepetida(store, c, atual.id_conta); if (rep1) throw Parecido('Já existe uma conta igual: ' + rep1.descricao + ', ' + r2(rep1.valor).toFixed(2).replace('.', ',') + ', vence ' + rep1.data_vencimento.split('-').reverse().join('/') + '. É outra mesmo?', rep1.id_conta); }
      c.atualizado_em = agora;
      var salva = store.update('CONTAS_PAGAR', atual.id_conta, c);
      ctx.log('CONTAS_PAGAR', 'ATUALIZAR', 'Conta alterada: ' + salva.descricao);
      return { contas: [salva] };
    }
    var n = Math.max(1, Math.min(60, Math.round(num(d.vezes) || 1))), modo = d.modo === 'PARCELAS' ? 'PARCELAS' : 'MENSAL';
    if (c.documento && c.id_fornecedor) {
      var docRep = store.all('CONTAS_PAGAR').filter(function (x) { return x.status !== 'CANCELADA' && x.id_fornecedor === c.id_fornecedor && String(x.documento) === c.documento; })[0];
      if (docRep) throw Erro('O documento ' + c.documento + ' deste fornecedor já foi lançado: ' + docRep.descricao + '.');
    }
    var grupo = n > 1 ? store.uuid() : '', novas = [], totalCent = Math.round(c.valor * 100);
    for (var i = 0; i < n; i++) {
      var v = modo === 'PARCELAS' ? (Math.floor(totalCent / n) + (i < totalCent % n ? 1 : 0)) / 100 : c.valor;
      var x = Object.assign({}, c, { valor: r2(v), data_vencimento: maisMeses(c.data_vencimento, i), parcela: n > 1 ? i + 1 : '', total_parcelas: n > 1 ? n : '', id_grupo: grupo });
      if (!d.confirmado) { var rep2 = contaRepetida(store, x, ''); if (rep2) throw Parecido('Já existe uma conta igual: ' + rep2.descricao + ', ' + r2(rep2.valor).toFixed(2).replace('.', ',') + ', vence ' + rep2.data_vencimento.split('-').reverse().join('/') + '. É outra mesmo?', rep2.id_conta); }
      novas.push(Object.assign(x, { id_conta: novoId(store, 'CONTAS_PAGAR'), status: 'ABERTA', data_pagamento: '', valor_pago: '', forma_pagamento: '', id_origem: '', id_caixa: '', id_usuario: ctx.user.nome, criado_em: agora, atualizado_em: agora }));
    }
    store.insertMany('CONTAS_PAGAR', novas);
    ctx.log('CONTAS_PAGAR', 'CRIAR', 'Conta a pagar: ' + c.descricao + (n > 1 ? ' (' + n + 'x)' : '') + ', ' + r2(c.valor).toFixed(2));
    return { contas: novas };
  }
  function baixarPagar(ctx, d) {
    ctx.exige('CONTAS_PAGAR', 'ATUALIZAR');
    var store = ctx.store, c = must(store, 'CONTAS_PAGAR', d.id, 'Conta');
    if (c.status === 'PAGA') throw Erro('Esta conta já foi paga.');
    if (c.status !== 'ABERTA') throw Erro('Esta conta foi cancelada.');
    var data = str(d.data_pagamento, 10) || hoje(store);
    if (!dataValida(data)) throw Erro('Data de pagamento inválida.');
    if (data > hoje(store)) throw Erro('A data do pagamento não pode ser depois de hoje.');
    var valor = d.valor_pago === undefined || d.valor_pago === '' ? num(c.valor) : r2(num(d.valor_pago));
    if (!(valor > 0)) throw Erro('Informe o valor pago.');
    var patch = { status: 'PAGA', data_pagamento: data, valor_pago: valor, forma_pagamento: str(d.forma, 20).toUpperCase() || 'PIX', atualizado_em: store.now() };
    if (d.do_caixa) {
      var cx = caixaAberto(store);
      if (!cx) throw Erro('O caixa está fechado. Abra o caixa ou desmarque "Saiu do caixa".');
      store.insert('CAIXA_MOVIMENTOS', { id_movimento: novoId(store, 'CAIXA_MOVIMENTOS'), id_caixa: cx.id_caixa, tipo: 'SANGRIA', valor: valor, motivo: 'Pagamento: ' + str(c.descricao, 120), data_hora: store.now(), usuario: ctx.user.nome });
      patch.id_caixa = cx.id_caixa; patch.forma_pagamento = 'DINHEIRO';
    }
    var salva = store.update('CONTAS_PAGAR', c.id_conta, patch);
    ctx.log('CONTAS_PAGAR', 'PAGAR', 'Conta paga: ' + c.descricao + ', ' + valor.toFixed(2) + (d.do_caixa ? ' (saiu do caixa)' : ''));
    return { contas: [salva] };
  }
  function desfazerPagar(ctx, d) {
    ctx.exige('CONTAS_PAGAR', 'EXCLUIR');
    var store = ctx.store, c = must(store, 'CONTAS_PAGAR', d.id, 'Conta');
    if (c.status !== 'PAGA') throw Erro('Esta conta não está paga.');
    var aviso = '';
    if (c.id_caixa) {
      var cx = byId(store, 'CAIXA', c.id_caixa);
      if (cx && cx.status === 'ABERTO') store.insert('CAIXA_MOVIMENTOS', { id_movimento: novoId(store, 'CAIXA_MOVIMENTOS'), id_caixa: cx.id_caixa, tipo: 'SUPRIMENTO', valor: num(c.valor_pago), motivo: 'Pagamento desfeito: ' + str(c.descricao, 120), data_hora: store.now(), usuario: ctx.user.nome });
      else aviso = 'O caixa daquele dia já fechou: o dinheiro não volta sozinho para o caixa.';
    }
    var salva = store.update('CONTAS_PAGAR', c.id_conta, { status: 'ABERTA', data_pagamento: '', valor_pago: '', forma_pagamento: '', id_caixa: '', atualizado_em: store.now() });
    ctx.log('CONTAS_PAGAR', 'DESFAZER', 'Pagamento desfeito: ' + c.descricao);
    return { contas: [salva], aviso: aviso };
  }
  function cancelarPagar(ctx, d) {
    ctx.exige('CONTAS_PAGAR', 'EXCLUIR');
    var store = ctx.store, c = must(store, 'CONTAS_PAGAR', d.id, 'Conta');
    if (c.status !== 'ABERTA') throw Erro('Só dá para cancelar conta em aberto.');
    var alvo = d.escopo === 'PROXIMAS' && c.id_grupo ? store.all('CONTAS_PAGAR').filter(function (x) { return x.id_grupo === c.id_grupo && x.status === 'ABERTA' && String(x.data_vencimento) >= String(c.data_vencimento); }) : [c];
    var agora = store.now();
    var feitas = alvo.map(function (x) { return store.update('CONTAS_PAGAR', x.id_conta, { status: 'CANCELADA', atualizado_em: agora }); });
    ctx.log('CONTAS_PAGAR', 'CANCELAR', 'Cancelada(s) ' + feitas.length + ': ' + c.descricao);
    return { contas: feitas };
  }

  /* ================================================================
   * MENSAGENS PARA OS CLIENTES: aniversário, revisão e promoção
   * O app abre o WhatsApp com a mensagem pronta; quem envia é a pessoa.
   * Aqui fica anotado para quem já foi, e a mesma mensagem não entra duas vezes.
   * ================================================================ */
  /* Aniversário: 'AAAA-MM-DD' ou, sem o ano, '--MM-DD'. */
  function aniversarioCerto(v, dia) {
    var m = String(v).slice(0, 10).match(/^(\d{4}|-)-(\d{2})-(\d{2})$/);
    if (!m || !dataValida((m[1] === '-' ? '2000' : m[1]) + '-' + m[2] + '-' + m[3])) throw Erro('Aniversário inválido. Use dia e mês, como 15/08.');
    if (m[1] !== '-' && (m[0] > dia || m[1] < '1900')) throw Erro('Confira o ano do aniversário ou deixe só o dia e o mês.');
    return m[0];
  }
  function mensagensRecentes(store) {
    var corte = maisMeses(hoje(store), -13);
    return store.all('MENSAGENS').filter(function (m) { return String(m.data_hora) >= corte; });
  }
  function registrarMensagem(ctx, d) {
    ctx.exige('CLIENTES', 'ATUALIZAR');
    var store = ctx.store, c = must(store, 'CLIENTES', d.id_cliente, 'Cliente'), tipo = String(d.tipo), ref = '', idV = '';
    if (c.aceita_mensagens === 'NAO') throw Erro(c.nome_razao + ' pediu para não receber mensagens.');
    if (tipo === 'ANIVERSARIO') {
      if (!c.data_nascimento) throw Erro('Este cliente não tem aniversário cadastrado.');
      ref = str(d.referencia, 4);
      var ano = Number(hoje(store).slice(0, 4));
      if (!/^\d{4}$/.test(ref) || Math.abs(Number(ref) - ano) > 1) throw Erro('Ano do aniversário inválido.');
    } else if (tipo === 'REVISAO') {
      var v = must(store, 'VEICULOS', d.id_veiculo, 'Veículo');
      if (v.id_cliente !== c.id_cliente) throw Erro('O veículo não pertence a este cliente.');
      if (!v.proxima_revisao) throw Erro('Este veículo não tem revisão marcada.');
      idV = v.id_veiculo; ref = String(v.proxima_revisao);
    } else if (tipo === 'PROMOCAO') {
      var p = must(store, 'PROMOCOES', d.referencia, 'Promoção');
      if (p.status !== 'ATIVA') throw Erro('Esta promoção foi encerrada.');
      if (p.valida_ate && String(p.valida_ate) < hoje(store)) throw Erro('O prazo desta promoção já passou.');
      ref = p.id_promocao;
    } else throw Erro('Tipo de mensagem inválido.');
    var ja = store.all('MENSAGENS').filter(function (m) { return m.tipo === tipo && m.id_cliente === c.id_cliente && String(m.id_veiculo) === idV && String(m.referencia) === ref; })[0];
    if (ja) return { mensagem: ja, repetida: true };
    return { mensagem: store.insert('MENSAGENS', { id_mensagem: novoId(store, 'MENSAGENS'), tipo: tipo, id_cliente: c.id_cliente, id_veiculo: idV, referencia: ref, data_hora: store.now(), id_usuario: ctx.user.nome }) };
  }
  function desfazerMensagem(ctx, d) {
    ctx.exige('CLIENTES', 'ATUALIZAR');
    var m = must(ctx.store, 'MENSAGENS', d.id, 'Mensagem');
    ctx.store.removeWhere('MENSAGENS', function (x) { return x.id_mensagem === m.id_mensagem; });
    return { id: m.id_mensagem };
  }
  function aceiteCliente(ctx, d) {
    ctx.exige('CLIENTES', 'ATUALIZAR');
    var c = must(ctx.store, 'CLIENTES', d.id, 'Cliente'), v = d.aceita === 'SIM' || d.aceita === 'NAO' ? d.aceita : '';
    var salvo = ctx.store.update('CLIENTES', c.id_cliente, { aceita_mensagens: v, atualizado_em: ctx.store.now() });
    ctx.log('CLIENTES', 'MENSAGENS', c.nome_razao + ': ' + (v === 'SIM' ? 'aceita receber mensagens' : v === 'NAO' ? 'não quer receber mensagens' : 'aceite retirado'));
    return { cliente: salvo };
  }
  function marcarRevisao(ctx, d) {
    ctx.exige('VEICULOS', 'ATUALIZAR');
    var v = must(ctx.store, 'VEICULOS', d.id, 'Veículo'), data = str(d.data, 10);
    if (data && !dataValida(data)) throw Erro('Data da próxima revisão inválida.');
    if (data && data <= hoje(ctx.store)) throw Erro('A próxima revisão precisa ser depois de hoje.');
    var salvo = ctx.store.update('VEICULOS', v.id_veiculo, { proxima_revisao: data, atualizado_em: ctx.store.now() });
    ctx.log('VEICULOS', 'REVISAO', v.placa + ': ' + (data ? 'próxima revisão em ' + data.split('-').reverse().join('/') : 'lembrete de revisão retirado'));
    return { veiculo: salvo };
  }
  function salvarPromocao(ctx, d) {
    ctx.exige('CLIENTES', 'ATUALIZAR');
    var store = ctx.store, e = d.promocao || {}, agora = store.now();
    var atual = e.id_promocao ? must(store, 'PROMOCOES', e.id_promocao, 'Promoção') : null;
    var p = { titulo: str(e.titulo, 60), texto: str(e.texto, 600), valida_ate: str(e.valida_ate, 10), atualizado_em: agora };
    if (!p.titulo) throw Erro('Escreva o nome da promoção.');
    if (!p.texto) throw Erro('Escreva o que está em promoção.');
    if (p.valida_ate && !dataValida(p.valida_ate)) throw Erro('Data de validade inválida.');
    if (p.valida_ate && p.valida_ate < hoje(store)) throw Erro('A validade da promoção já passou.');
    if (atual && atual.status !== 'ATIVA') throw Erro('Esta promoção foi encerrada.');
    if (!d.confirmado) {
      var igual = store.all('PROMOCOES').filter(function (x) { return x.status === 'ATIVA' && (!x.valida_ate || String(x.valida_ate) >= hoje(store)) && x.id_promocao !== (atual && atual.id_promocao) && nomeIgual(x.titulo, p.titulo); })[0];
      if (igual) throw Parecido('Já existe uma promoção ativa chamada "' + igual.titulo + '". É outra mesmo?', igual.id_promocao);
    }
    var salva = atual ? store.update('PROMOCOES', atual.id_promocao, p)
      : store.insert('PROMOCOES', Object.assign(p, { id_promocao: novoId(store, 'PROMOCOES'), status: 'ATIVA', criado_em: agora, id_usuario: ctx.user.nome }));
    ctx.log('CLIENTES', 'PROMOCAO', 'Promoção ' + (atual ? 'alterada' : 'criada') + ': ' + p.titulo);
    return { promocao: salva };
  }
  function encerrarPromocao(ctx, d) {
    ctx.exige('CLIENTES', 'ATUALIZAR');
    var p = must(ctx.store, 'PROMOCOES', d.id, 'Promoção');
    var salva = ctx.store.update('PROMOCOES', p.id_promocao, { status: 'ENCERRADA', atualizado_em: ctx.store.now() });
    ctx.log('CLIENTES', 'PROMOCAO', 'Promoção encerrada: ' + p.titulo);
    return { promocao: salva };
  }

  /* ================================================================
   * CONTAS A RECEBER AVULSAS: ficam em PAGAMENTOS, sem id_ordem_servico.
   * Assim o recebimento, o caixa e os relatórios são os mesmos das vendas.
   * ================================================================ */
  function avulsaAberta(ctx, id) {
    var p = must(ctx.store, 'PAGAMENTOS', id, 'Conta');
    if (p.id_ordem_servico) throw Erro('Esta parcela veio de uma OS ou venda. Mude por lá.');
    return p;
  }
  function salvarReceber(ctx, d) {
    var store = ctx.store, e = d.conta || {}, agora = store.now(), atual = e.id_pagamento ? avulsaAberta(ctx, e.id_pagamento) : null;
    ctx.exige('PAGAMENTOS', atual ? 'ATUALIZAR' : 'CRIAR');
    if (atual && atual.status !== 'PENDENTE') throw Erro('Só dá para editar conta em aberto.');
    var c = { descricao: str(e.descricao, 150), id_cliente: str(e.id_cliente, 60), documento: str(e.documento, 60), obs: str(e.obs, 500), valor_parcela: r2(num(e.valor)), data_vencimento: str(e.data_vencimento, 10) };
    if (c.id_cliente) must(store, 'CLIENTES', c.id_cliente, 'Cliente');
    if (!c.descricao) throw Erro('Escreva o que é esta conta.');
    if (!(c.valor_parcela > 0)) throw Erro('Informe o valor da conta.');
    if (!dataValida(c.data_vencimento)) throw Erro('Informe a data de vencimento.');
    var outras = store.all('PAGAMENTOS').filter(function (x) { return !x.id_ordem_servico && (x.status === 'PENDENTE' || x.status === 'PAGO') && x.id_pagamento !== (atual && atual.id_pagamento); });
    if (c.documento && !(atual && String(atual.documento) === c.documento)) {
      var doc = outras.filter(function (x) { return String(x.id_cliente) === c.id_cliente && String(x.documento) === c.documento; })[0];
      if (doc) throw Erro('O documento ' + c.documento + ' já foi lançado: ' + doc.descricao + '.');
    }
    var n = atual ? 1 : Math.max(1, Math.min(60, Math.round(num(d.vezes) || 1))), parcelado = d.modo === 'PARCELAS', cent = Math.round(c.valor_parcela * 100), grupo = n > 1 ? store.uuid() : '', novas = [];
    for (var i = 0; i < n; i++) {
      var x = Object.assign({}, c, { valor_parcela: n > 1 && parcelado ? (Math.floor(cent / n) + (i < cent % n ? 1 : 0)) / 100 : c.valor_parcela, data_vencimento: maisMeses(c.data_vencimento, i) });
      if (!(x.valor_parcela > 0)) throw Erro('Valor pequeno demais para tantas parcelas.');
      var rep = !d.confirmado && outras.filter(function (y) { return String(y.id_cliente) === x.id_cliente && nomeIgual(y.descricao, x.descricao) && Math.abs(num(y.valor_parcela) - x.valor_parcela) < 0.005 && String(y.data_vencimento) === x.data_vencimento; })[0];
      if (rep) throw Parecido('Já existe uma conta igual: ' + rep.descricao + ', ' + r2(rep.valor_parcela).toFixed(2).replace('.', ',') + ', vence ' + String(rep.data_vencimento).split('-').reverse().join('/') + '. É outra mesmo?', rep.id_pagamento);
      novas.push(Object.assign(x, { id_pagamento: novoId(store, 'PAGAMENTOS'), id_ordem_servico: '', forma_pagamento: 'A_PRAZO', parcela_atual: i + 1, total_parcelas: n, data_pagamento: '', status: 'PENDENTE', id_usuario_recebimento: '', valor_recebido: '', valor_troco: '', criado_em: agora, id_caixa: '', forma_recebimento: '', txid: '', id_grupo: grupo }));
    }
    if (atual) novas = [store.update('PAGAMENTOS', atual.id_pagamento, c)]; else store.insertMany('PAGAMENTOS', novas);
    ctx.log('PAGAMENTOS', atual ? 'ATUALIZAR' : 'CRIAR', 'Conta a receber: ' + c.descricao + (n > 1 ? ' (' + n + 'x)' : '') + ', ' + c.valor_parcela.toFixed(2));
    return { pagamentos: novas };
  }
  function cancelarReceber(ctx, d) {
    ctx.exige('PAGAMENTOS', 'EXCLUIR');
    var store = ctx.store, p = avulsaAberta(ctx, d.id), agora = store.now();
    if (p.status !== 'PENDENTE') throw Erro('Só dá para cancelar conta em aberto.');
    var alvo = d.escopo === 'PROXIMAS' && p.id_grupo ? store.all('PAGAMENTOS').filter(function (x) { return x.id_grupo === p.id_grupo && x.status === 'PENDENTE' && String(x.data_vencimento) >= String(p.data_vencimento); }) : [p];
    var feitas = alvo.map(function (x) { return store.update('PAGAMENTOS', x.id_pagamento, { status: 'CANCELADO', estornado_em: agora }); });
    ctx.log('PAGAMENTOS', 'CANCELAR', 'Conta(s) a receber cancelada(s) ' + feitas.length + ': ' + p.descricao);
    return { pagamentos: feitas };
  }
  /* O recebimento antigo vira estorno, para não mudar caixa já fechado, e a conta volta como uma nova em aberto. */
  function desfazerReceber(ctx, d) {
    ctx.exige('PAGAMENTOS', 'EXCLUIR');
    var store = ctx.store, p = avulsaAberta(ctx, d.id), agora = store.now(), cx = caixaAberto(store);
    if (p.status !== 'PAGO') throw Erro('Esta conta não foi recebida.');
    var volta = Object.assign({}, p, { id_pagamento: novoId(store, 'PAGAMENTOS'), status: 'PENDENTE', data_pagamento: '', id_usuario_recebimento: '', valor_recebido: '', id_caixa: '', forma_recebimento: '', txid: '' });
    if (formaEfetiva(p) === 'DINHEIRO' && cx && p.id_caixa !== cx.id_caixa) store.insert('CAIXA_MOVIMENTOS', { id_movimento: novoId(store, 'CAIXA_MOVIMENTOS'), id_caixa: cx.id_caixa, tipo: 'SANGRIA', valor: num(p.valor_parcela), motivo: 'Recebimento desfeito: ' + str(p.descricao, 120), data_hora: agora, usuario: ctx.user.nome });
    var velha = store.update('PAGAMENTOS', p.id_pagamento, { status: 'ESTORNADO', estornado_em: agora });
    store.insert('PAGAMENTOS', volta);
    ctx.log('PAGAMENTOS', 'DESFAZER', 'Recebimento desfeito: ' + p.descricao);
    return { pagamentos: [velha, volta] };
  }

  /* ================================================================
   * DESPACHO DE AÇÕES
   * ================================================================ */
  var ACOES_API = {
    'bootstrap': { ro: true, fn: bootstrap },
    'painel.resumo': { ro: true, fn: function (ctx) { return resumo(ctx); } },
    'lista': { ro: true, fn: listar },
    'cadastro.salvar': { fn: salvarCadastro },
    'cadastro.status': { fn: statusCadastro },
    'estoque.movimentar': { fn: function (ctx, d) { return movimentar(ctx, d, false); } },
    'estoque.nota': { fn: entradaNota },
    'estoque.nota.verificar': { ro: true, fn: verificarNota },
    'pagar.listar': { ro: true, fn: listarPagar },
    'pagar.salvar': { fn: salvarPagar },
    'pagar.baixar': { fn: baixarPagar },
    'pagar.desfazer': { fn: desfazerPagar },
    'pagar.cancelar': { fn: cancelarPagar },
    'receber.salvar': { fn: salvarReceber },
    'receber.cancelar': { fn: cancelarReceber },
    'receber.desfazer': { fn: desfazerReceber },
    'msg.registrar': { fn: registrarMensagem },
    'msg.desfazer': { fn: desfazerMensagem },
    'cliente.aceite': { fn: aceiteCliente },
    'veiculo.revisao': { fn: marcarRevisao },
    'promo.salvar': { fn: salvarPromocao },
    'promo.encerrar': { fn: encerrarPromocao },
    'orc.obter': { ro: true, fn: obterOrcamento },
    'orc.salvar': { fn: salvarOrcamento },
    'orc.status': { fn: statusOrcamento },
    'orc.converter': { fn: converterOrcamento },
    'os.obter': { ro: true, fn: obterOS },
    'os.salvar': { fn: salvarOS },
    'os.status': { fn: statusOS },
    'os.finalizar': { fn: finalizarOS },
    'venda.rapida': { fn: vendaRapida },
    'venda.enviar': { fn: enviarVenda },
    'pag.baixar': { fn: baixarParcela },
    'config.salvar': { fn: salvarConfig },
    'usuario.salvar': { fn: salvarUsuario },
    'permissoes.salvar': { fn: salvarPermissoes },
    'catalogo.padrao': { fn: carregarCatalogoPadrao },
    'caixa.obter': { ro: true, fn: obterCaixa },
    'marca.obter': { ro: true, fn: function (ctx, d) { return marca(ctx.store, d); } },
    'marca.salvar': { fn: salvarMarca },
    'caixa.abrir': { fn: abrirCaixa },
    'caixa.movimentar': { fn: movimentarCaixa },
    'caixa.fechar': { fn: fecharCaixa },
    'catalogo.importar': { fn: importarCatalogo }
  };

  function handle(store, user, action, data) {
    var a = ACOES_API[action];
    if (!a) throw Erro('Ação desconhecida: ' + action);
    var ctx = new Ctx(store, user);
    return a.fn(ctx, data || {});
  }
  function isReadOnly(action) { return !!(ACOES_API[action] && ACOES_API[action].ro); }

  return {
    VERSAO: VERSAO, marca: marca, pix: { payload: pixPayload, validar: pixValidar, chave: pixChave, crc16: crc16 }, CATALOGO_PADRAO: CATALOGO_PADRAO, CATALOGO_ELETRICA: CATALOGO_ELETRICA,
    SCHEMA: SCHEMA, PK: PK, PERFIS: PERFIS, RECURSOS: RECURSOS, ACOES: ACOES, FORMAS: FORMAS,
    handle: handle, isReadOnly: isReadOnly, existe: function (a) { return Object.prototype.hasOwnProperty.call(ACOES_API, a); },
    podeVer: function (store, user, recurso) { return new Ctx(store, user).pode(recurso, 'LER'); }, Ctx: Ctx, Erro: Erro, validarSenha: validarSenha,
    documentoFiscal: documentoFiscal, registrarDocumento: registrarDocumento, byId: byId,
    util: { num: num, r2: r2, digits: digits, cpfValido: cpfValido, cnpjValido: cnpjValido, semSegredos: semSegredos, novoId: novoId, str: str }
  };
})();

if (typeof module !== 'undefined') module.exports = Core;
