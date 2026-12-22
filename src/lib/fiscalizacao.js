// Quem Fiscaliza a IA: regras de negócio puras, sem rede nem DOM.
// Fonte dos fatos-semente: parecer do substitutivo do PL 2.338/2023
// apresentado em 16 e 17/12/2026, com votação remarcada para 21/12/2026,
// noticiado por Convergência Digital e Teletime em 16 e 17/12/2026,
// conforme análise de mercado de 20/12/2026. O substitutivo ainda não e
// lei: tudo aqui e mapa provável e preparação, nunca obrigação vigente
// nem parecer jurídico. Autoridade que a fonte não nomeia entra como
// "a confirmar no texto final", nunca inventada.

export const FONTE = Object.freeze({
  projeto: "PL 2.338/2023 (Marco Legal da Inteligência Artificial)",
  parecerApresentadoEm: "2026-12-16",
  parecerApresentadoAte: "2026-12-17",
  votacaoRemarcadaPara: "2026-12-21",
  registradoEm: "2026-12-20",
  validadeAte: "2027-03-20",
  fontes: "Convergência Digital e Teletime, 16 e 17/12/2026",
  aindaNaoEhLei: true,
  aviso:
    "O substitutivo do PL 2.338/2023 ainda não é lei. Este mapa mostra o fiscalizador provável pelo desenho noticiado em 16 e 17/12/2026 e o que preparar em cada cenário. Confira a tramitação oficial antes de decidir; não é parecer jurídico.",
});

export const SETORES = Object.freeze([
  { id: "telecomunicacoes", rotulo: "Telecomunicações",
    autoridade: "Anatel, citada na notícia como exemplo de autoridade setorial fiscalizadora",
    autoridadeConfirmada: true },
  { id: "financeiro", rotulo: "Financeiro e pagamentos",
    autoridade: "Autoridade setorial do setor financeiro, a confirmar no texto final",
    autoridadeConfirmada: false },
  { id: "saude", rotulo: "Saúde",
    autoridade: "Autoridade setorial da saúde, a confirmar no texto final",
    autoridadeConfirmada: false },
  { id: "energia", rotulo: "Energia",
    autoridade: "Autoridade setorial de energia, a confirmar no texto final",
    autoridadeConfirmada: false },
  { id: "transporte", rotulo: "Transporte e logística",
    autoridade: "Autoridade setorial de transporte, a confirmar no texto final",
    autoridadeConfirmada: false },
  { id: "educacao", rotulo: "Educação",
    autoridade: "Autoridade setorial da educação, a confirmar no texto final",
    autoridadeConfirmada: false },
  { id: "comercio", rotulo: "Comércio e varejo",
    autoridade: "Autoridade setorial do comércio, a confirmar; sem regulador setorial claro, o desenho noticiado não define quem fiscaliza",
    autoridadeConfirmada: false },
  { id: "tecnologia", rotulo: "Tecnologia e plataformas",
    autoridade: "Autoridade setorial correspondente ao uso concreto, a confirmar; o setor sozinho não define o fiscalizador no desenho noticiado",
    autoridadeConfirmada: false },
  { id: "setor-publico", rotulo: "Setor público",
    autoridade: "Autoridade setorial da area de atuação do órgão, a confirmar no texto final",
    autoridadeConfirmada: false },
  { id: "geral", rotulo: "Outro ou ainda não sei",
    autoridade: "A confirmar: sem setor regulado identificado, o desenho noticiado não nomeia o fiscalizador",
    autoridadeConfirmada: false },
]);

export const USOS = Object.freeze([
  { id: "atendimento", rotulo: "Atendimento ao público (chat, voz, triagem)" },
  { id: "decisao", rotulo: "Decisão automatizada sobre pessoas (crédito, seleção, preço)" },
  { id: "biometria", rotulo: "Biometria e identificação" },
  { id: "conteudo", rotulo: "Geração de conteúdo para o público" },
  { id: "produto", rotulo: "IA Aplicada dentro do produto vendido ao cliente" },
  { id: "interno", rotulo: "Uso interno de apoio à equipe" },
]);

export const CENARIOS = Object.freeze([
  { id: "substitutivo-avanca", rotulo: "Substitutivo avança como noticiado",
    descricao: "Conselho Brasileiro de Inteligência Artificial criado, ANPD como secretaria-executiva e unidade setorial, fiscalização com autoridades setoriais e multa de até 2% do faturamento bruto global, sem o teto de R$ 50 milhões (notícia de 16 e 17/12/2026).",
    oQueMuda: "Prepare o dossiê para a autoridade do seu setor, não só para a ANPD: inventário de usos, responsável nomeado e prova de governança prontos para o fiscalizador setorial." },
  { id: "texto-muda", rotulo: "Texto muda na tramitação",
    descricao: "Qualquer mudanca no substitutivo pode trocar quem fiscaliza, o papel da ANPD ou o desenho da multa. Nada disso esta fechado enquanto não virar lei.",
    oQueMuda: "Mantenha o mapa por cenário e revise a cada novo parecer: a preparação que serve nos dois desenhos (inventário, registro de decisão, canal de contestação) vem primeiro." },
  { id: "nao-avanca", rotulo: "Não avança ou demora",
    descricao: "Sem lei nova, valem as regras ja vigentes de cada setor e a LGPD com a ANPD no papel atual. O mapa vira vigilancia de tramitação, não adequação a regra futura.",
    oQueMuda: "Não gaste com adequação ao desenho futuro: mantenha a conformidade atual, acompanhe a tramitação com alerta e guarde o inventário de usos, que serve em qualquer cenário." },
]);

const TODOS_SETORES = SETORES.map((s) => s.id);

// Frentes do desenho noticiado. Prazo aqui e data de revisão do mapa,
// não prazo legal: a única data da fonte e a votação remarcada para
// 21/12/2026; as demais sao revisão programada e vao marcadas assim.
export const FRENTES_SEMENTE = Object.freeze([
  { id: "tramitacao", titulo: "Tramitação: votação remarcada para 21/12/2026",
    tipo: "tramitacao", encerraEm: "2026-12-21", encerramentoConfirmado: true,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Conferir o resultado da votação e o texto que seguiu; atualizar o cenário escolhido e registrar fonte e data da conferência.",
    responsavelSugerido: "Jurídico ou DPO" },
  { id: "conselho", titulo: "Conselho Brasileiro de Inteligência Artificial (criação proposta)",
    tipo: "orgao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Acompanhar composição e competências do conselho proposto e registrar quem decide o quê no seu setor.",
    responsavelSugerido: "Jurídico ou DPO" },
  { id: "anpd-secretaria", titulo: "ANPD como secretaria-executiva e unidade setorial (proposto)",
    tipo: "orgao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Separar o que continua com a ANPD (dados pessoais, LGPD) do que passaria a autoridade setorial, sem abandonar a conformidade atual.",
    responsavelSugerido: "DPO ou encarregado" },
  { id: "fiscalizacao-setorial", titulo: "Fiscalização com autoridades setoriais, como a Anatel (proposto)",
    tipo: "fiscalizacao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Montar o dossiê de IA Aplicada pensando no fiscalizador do seu setor: inventário de usos, finalidade, dados, responsável e canal de contestação.",
    responsavelSugerido: "DPO com apoio de engenharia" },
  { id: "multa", titulo: "Multa proposta de até 2% do faturamento bruto global, sem teto de R$ 50 milhões",
    tipo: "sancao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Estimar a exposição pelo faturamento global da empresa e priorizar os usos de maior impacto sobre pessoas; número é do desenho noticiado, não de lei vigente.",
    responsavelSugerido: "Financeiro com jurídico" },
  { id: "inventario", titulo: "Inventário de usos de IA Aplicada (preparação que serve em todo cenário)",
    tipo: "preparacao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Listar cada uso, fornecedor, dados tratados, quem decide e quem responde; sem inventário não ha mapa de fiscalizador confiavel.",
    responsavelSugerido: "DPO com as áreas de negócio" },
]);

const DATA_RE = /^\d{4}-\d{2}-\d{2}$/;

export function diasEntre(deISO, ateISO) {
  if (!DATA_RE.test(deISO) || !DATA_RE.test(ateISO)) throw new TypeError("data_invalida");
  const de = Date.parse(`${deISO}T00:00:00Z`);
  const ate = Date.parse(`${ateISO}T00:00:00Z`);
  if (Number.isNaN(de) || Number.isNaN(ate)) throw new TypeError("data_invalida");
  return Math.round((ate - de) / 86400000);
}

export function urgencia(encerraEm, hojeISO) {
  const dias = diasEntre(hojeISO, encerraEm);
  if (dias < 0) return { nivel: "encerrado", dias };
  if (dias <= 7) return { nivel: "critica", dias };
  if (dias <= 21) return { nivel: "alta", dias };
  return { nivel: "normal", dias };
}

export function validarPerfil(perfil) {
  if (!perfil || typeof perfil !== "object") throw new TypeError("perfil_invalido");
  if (!TODOS_SETORES.includes(perfil.setor)) throw new TypeError("setor_invalido");
  if (!USOS.some((u) => u.id === perfil.uso)) throw new TypeError("uso_invalido");
  if (!CENARIOS.some((c) => c.id === perfil.cenario)) throw new TypeError("cenario_invalido");
  for (const campo of ["dadosSensiveis", "decideSobrePessoas", "atendePublico", "fornecedorExterno"]) {
    if (typeof perfil[campo] !== "boolean") throw new TypeError(`perfil_${campo}`);
  }
  return perfil;
}

export function mapaFiscalizacao(perfil) {
  validarPerfil(perfil);
  const setor = SETORES.find((s) => s.id === perfil.setor);
  const cenario = CENARIOS.find((c) => c.id === perfil.cenario);
  const impacto = (perfil.decideSobrePessoas ? 2 : 0) + (perfil.dadosSensiveis ? 2 : 0)
    + (perfil.atendePublico ? 1 : 0) + (perfil.fornecedorExterno ? 1 : 0)
    + (["decisao", "biometria"].includes(perfil.uso) ? 2 : 0);
  return {
    setor: setor.rotulo,
    uso: USOS.find((u) => u.id === perfil.uso).rotulo,
    cenario: cenario.rotulo,
    fiscalizadorProvavel: perfil.cenario === "nao-avanca"
      ? "Sem lei nova: regras vigentes do setor e LGPD com a ANPD no papel atual"
      : setor.autoridade,
    autoridadeConfirmadaNaFonte: setor.autoridadeConfirmada && perfil.cenario !== "nao-avanca",
    conselho: perfil.cenario === "nao-avanca"
      ? "Conselho proposto não existe sem a lei; acompanhar a tramitação"
      : "Conselho Brasileiro de Inteligência Artificial (criação proposta no substitutivo)",
    papelAnpd: perfil.cenario === "nao-avanca"
      ? "ANPD no papel atual de autoridade de dados pessoais"
      : "ANPD como secretaria-executiva e unidade setorial (desenho proposto)",
    sancaoNoticiada: "Multa de até 2% do faturamento bruto global, sem o teto de R$ 50 milhões (desenho noticiado em 16 e 17/12/2026, ainda não é lei)",
    exposicao: impacto >= 5 ? "alta" : impacto >= 3 ? "media" : "baixa",
    oQueMudaSeTextoMudar: cenario.oQueMuda,
    aindaNaoEhLei: true,
    fonte: `${FONTE.fontes}; parecer apresentado em 16 e 17/12/2026, votação remarcada para 21/12/2026`,
  };
}

function relevancia(item, perfil) {
  let pontos = item.setores.includes(perfil.setor) ? 2 : 0;
  if (item.id === "fiscalizacao-setorial") {
    if (perfil.decideSobrePessoas) pontos += 2;
    if (perfil.atendePublico) pontos += 1;
  }
  if (item.id === "multa" && perfil.decideSobrePessoas) pontos += 2;
  if (item.id === "inventário" && perfil.fornecedorExterno) pontos += 2;
  if (item.id === "anpd-secretaria" && perfil.dadosSensiveis) pontos += 2;
  if (!item.temaConfirmado) pontos = Math.min(pontos, 2);
  if (pontos >= 4) return "alta";
  if (pontos >= 2) return "media";
  return "baixa";
}

export function derivarObrigacoes(perfil, itens, hojeISO) {
  validarPerfil(perfil);
  if (!Array.isArray(itens)) throw new TypeError("itens_invalidos");
  return itens.map((item) => {
    const u = urgencia(item.encerraEm, hojeISO);
    return {
      itemId: item.id, titulo: item.titulo,
      relevancia: relevancia(item, perfil),
      prazo: item.encerraEm, prazoConfirmado: Boolean(item.encerramentoConfirmado),
      urgencia: u.nivel, diasRestantes: u.dias,
      responsavelSugerido: item.responsavelSugerido, acao: item.acaoSugerida,
      temaConfirmado: Boolean(item.temaConfirmado),
      natureza: "preparação, não obrigação vigente",
    };
  }).sort((a, b) => a.diasRestantes - b.diasRestantes || a.titulo.localeCompare(b.titulo));
}

export function alertasTramitacao(hojeISO) {
  const dias = diasEntre(hojeISO, FONTE.votacaoRemarcadaPara);
  const lista = [];
  if (dias < 0) lista.push({ tipo: "votacao-passou-conferir-resultado", dias,
    texto: `A votação estava remarcada para 21/12/2026 (${-dias} ${-dias === 1 ? 'dia' : 'dias'} atrás). Confira o resultado e atualize o cenário.` });
  else if (dias <= 7) lista.push({ tipo: "votacao-proxima", dias,
    texto: `Votação remarcada para 21/12/2026, em ${dias} dias. Prepare a revisão do mapa.` });
  const validade = diasEntre(hojeISO, FONTE.validadeAte);
  if (validade <= 30) lista.push({ tipo: "fonte-vencendo", dias: validade,
    texto: `O recorte da fonte vence em ${validade} dias; revise a tramitação antes de usar o mapa.` });
  return lista;
}

export function validarItem(item) {
  if (!item || typeof item !== "object") throw new TypeError("item_invalido");
  const titulo = String(item.titulo ?? "").trim();
  if (titulo.length < 4 || titulo.length > 180) throw new TypeError("titulo_invalido");
  if (!DATA_RE.test(item.encerraEm ?? "")) throw new TypeError("prazo_invalido");
  diasEntre("2026-01-01", item.encerraEm);
  const setores = Array.isArray(item.setores)
    ? item.setores.filter((s) => TODOS_SETORES.includes(s)) : [];
  return {
    titulo,
    tipo: ["tramitacao", "orgao", "fiscalizacao", "sancao", "preparacao", "outro"].includes(item.tipo)
      ? item.tipo : "outro",
    encerraEm: item.encerraEm,
    encerramentoConfirmado: Boolean(item.encerramentoConfirmado),
    temaConfirmado: Boolean(item.temaConfirmado),
    setores: setores.length ? setores : TODOS_SETORES,
    acaoSugerida: String(item.acaoSugerida ?? "").trim().slice(0, 400)
      || "Avaliar o impacto no mapa da empresa e registrar a decisão.",
    responsavelSugerido: String(item.responsavelSugerido ?? "").trim().slice(0, 80)
      || "Jurídico ou DPO",
    fonte: String(item.fonte ?? "").trim().slice(0, 200) || null,
  };
}

export function validarTarefa(tarefa) {
  if (!tarefa || typeof tarefa !== "object") throw new TypeError("tarefa_invalida");
  const titulo = String(tarefa.titulo ?? "").trim();
  if (titulo.length < 4 || titulo.length > 180) throw new TypeError("titulo_invalido");
  if (!DATA_RE.test(tarefa.prazo ?? "")) throw new TypeError("prazo_invalido");
  diasEntre("2026-01-01", tarefa.prazo);
  return {
    titulo, prazo: tarefa.prazo,
    responsavel: String(tarefa.responsavel ?? "").trim().slice(0, 80) || null,
    itemId: String(tarefa.itemId ?? "").trim().slice(0, 80) || null,
    relevancia: ["alta", "media", "baixa"].includes(tarefa.relevancia)
      ? tarefa.relevancia : "media",
  };
}

export function alertas(tarefas, hojeISO) {
  const lista = [];
  for (const t of tarefas) {
    if (t.status === "concluida") continue;
    const u = urgencia(t.prazo, hojeISO);
    if (u.nivel === "encerrado") lista.push({ tarefaId: t.id, tipo: "vencida", dias: u.dias });
    else if (u.nivel === "critica") lista.push({ tarefaId: t.id, tipo: "vence-em-7-dias", dias: u.dias });
    if (!t.responsavel) lista.push({ tarefaId: t.id, tipo: "sem-responsavel", dias: u.dias });
  }
  return lista.sort((a, b) => a.dias - b.dias);
}

export function prontidao(tarefas, obrigacoes) {
  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.status === "concluida").length;
  const altas = obrigacoes.filter((o) => o.relevancia === "alta").length;
  const cobertas = new Set(tarefas.filter((t) => t.itemId).map((t) => t.itemId));
  const altasCobertas = obrigacoes.filter(
    (o) => o.relevancia === "alta" && cobertas.has(o.itemId)).length;
  const percentual = total === 0 ? 0 : Math.round((concluidas / total) * 100);
  return { total, concluidas, percentual, altas, altasCobertas };
}

export function deduplicarTarefas(tarefas) {
  const vistos = new Set();
  return tarefas.filter((t) => {
    const chave = `${t.itemId ?? ""}|${t.titulo.trim().toLowerCase()}|${t.prazo}`;
    if (vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });
}

export function hashTexto(texto) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < texto.length; i += 1) {
    const ch = texto.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}

export function registrarEvento(trilha, evento) {
  const anterior = trilha.length ? trilha[trilha.length - 1].hash : "inicio";
  const registro = {
    seq: trilha.length + 1, em: evento.em,
    ator: String(evento.ator ?? "sistema").slice(0, 80),
    acao: String(evento.acao ?? "").slice(0, 120),
    detalhe: String(evento.detalhe ?? "").slice(0, 300), anterior,
  };
  registro.hash = hashTexto(JSON.stringify(registro));
  return [...trilha, registro];
}

export function verificarTrilha(trilha) {
  let anterior = "inicio";
  for (const registro of trilha) {
    if (registro.anterior !== anterior) return false;
    const { hash, ...resto } = registro;
    if (hashTexto(JSON.stringify(resto)) !== hash) return false;
    anterior = hash;
  }
  return true;
}

function celulaCsv(valor) {
  const texto = String(valor ?? "");
  const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  return `"${seguro.replaceAll('"', '""')}"`;
}

export function exportarCsv(obrigacoes) {
  const cabecalho = ["item", "titulo", "relevancia", "prazo_revisao", "prazo_confirmado",
    "urgencia", "responsavel_sugerido", "acao", "natureza"];
  const linhas = obrigacoes.map((o) => [o.itemId, o.titulo, o.relevancia, o.prazo,
    o.prazoConfirmado ? "sim" : "não", o.urgencia, o.responsavelSugerido, o.acao, o.natureza]
    .map(celulaCsv).join(";"));
  return [cabecalho.join(";"), ...linhas].join("\n") + "\n";
}

export function formatarData(iso) {
  if (!DATA_RE.test(iso ?? "")) return "data a confirmar";
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}
