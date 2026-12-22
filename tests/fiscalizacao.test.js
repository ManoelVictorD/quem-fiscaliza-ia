import test from "node:test";
import assert from "node:assert/strict";
import {
  CENARIOS, FONTE, FRENTES_SEMENTE, SETORES, alertas, alertasTramitacao,
  deduplicarTarefas, derivarObrigacoes, diasEntre, exportarCsv, formatarData,
  hashTexto, mapaFiscalizacao, prontidao, registrarEvento, urgencia,
  validarItem, validarPerfil, validarTarefa, verificarTrilha,
} from "../src/lib/fiscalizacao.js";

const perfilBase = { setor: "geral", uso: "interno", cenario: "substitutivo-avanca",
  dadosSensiveis: false, decideSobrePessoas: false, atendePublico: false, fornecedorExterno: false };

test("fonte registra substitutivo ainda nao lei, com datas e fontes", () => {
  assert.equal(FONTE.aindaNaoEhLei, true);
  assert.equal(FONTE.parecerApresentadoEm, "2026-12-16");
  assert.equal(FONTE.votacaoRemarcadaPara, "2026-12-21");
  assert.match(FONTE.fontes, /Convergência Digital e Teletime/);
  assert.equal(FRENTES_SEMENTE.length, 6);
  assert.equal(CENARIOS.length, 3);
  // So telecomunicacoes tem autoridade nomeada na fonte (Anatel como exemplo)
  assert.deepEqual(SETORES.filter((s) => s.autoridadeConfirmada).map((s) => s.id), ["telecomunicacoes"]);
});

test("mapa: telecomunicacoes aponta Anatel; setor sem nome nao inventa fiscalizador", () => {
  const telecom = mapaFiscalizacao({ ...perfilBase, setor: "telecomunicacoes", uso: "decisao",
    decideSobrePessoas: true, dadosSensiveis: true, atendePublico: true });
  assert.match(telecom.fiscalizadorProvavel, /Anatel/);
  assert.equal(telecom.autoridadeConfirmadaNaFonte, true);
  assert.equal(telecom.exposicao, "alta");
  assert.match(telecom.sancaoNoticiada, /2% do faturamento bruto global/);
  assert.equal(telecom.aindaNaoEhLei, true);
  const saude = mapaFiscalizacao({ ...perfilBase, setor: "saude" });
  assert.match(saude.fiscalizadorProvavel, /a confirmar/);
  assert.equal(saude.autoridadeConfirmadaNaFonte, false);
  const parado = mapaFiscalizacao({ ...perfilBase, setor: "telecomunicacoes", cenario: "nao-avanca" });
  assert.match(parado.fiscalizadorProvavel, /LGPD/);
  assert.match(parado.oQueMudaSeTextoMudar, /conformidade atual/);
});

test("diasEntre e urgencia nas fronteiras", () => {
  assert.equal(diasEntre("2026-12-21", "2027-01-20"), 30);
  assert.equal(urgencia("2027-01-20", "2027-01-20").nivel, "critica");
  assert.equal(urgencia("2027-01-19", "2027-01-20").nivel, "encerrado");
  assert.equal(urgencia("2027-02-05", "2027-01-20").nivel, "alta");
  assert.equal(urgencia("2027-03-01", "2027-01-20").nivel, "normal");
  assert.throws(() => diasEntre("21/12/2026", "2027-01-20"), /data_invalida/);
});

test("preparacao derivada ordena por revisao e marca natureza", () => {
  const obs = derivarObrigacoes({ ...perfilBase, setor: "telecomunicacoes",
    decideSobrePessoas: true, atendePublico: true, dadosSensiveis: true },
    FRENTES_SEMENTE, "2026-12-22");
  assert.equal(obs[0].itemId, "tramitacao");
  assert.equal(obs[0].prazoConfirmado, true);
  const fiscalizacao = obs.find((o) => o.itemId === "fiscalizacao-setorial");
  assert.equal(fiscalizacao.relevancia, "alta");
  assert.ok(obs.every((o) => o.natureza.includes("nao obrigacao vigente") || o.natureza.includes("não obrigação vigente")));
  assert.ok(obs.every((o) => o.responsavelSugerido.length > 0));
});

test("alerta de tramitacao depois da votacao remarcada", () => {
  const depois = alertasTramitacao("2026-12-22");
  assert.equal(depois[0].tipo, "votacao-passou-conferir-resultado");
  assert.match(depois[0].texto, /1 dia atrás/);
  const antes = alertasTramitacao("2026-12-18");
  assert.equal(antes[0].tipo, "votacao-proxima");
});

test("validacoes rejeitam entrada hostil ou incompleta", () => {
  assert.throws(() => validarPerfil({ setor: "x" }), /setor_invalido/);
  assert.throws(() => validarPerfil({ ...perfilBase, uso: "x" }), /uso_invalido/);
  assert.throws(() => validarPerfil({ ...perfilBase, cenario: "x" }), /cenario_invalido/);
  assert.throws(() => validarPerfil(null), /perfil_invalido/);
  assert.throws(() => validarItem({ titulo: "ab", encerraEm: "2027-01-20" }), /titulo_invalido/);
  assert.throws(() => validarItem({ titulo: "Frente valida", encerraEm: "amanhã" }), /prazo_invalido/);
  assert.throws(() => validarTarefa({ titulo: "Tarefa válida", prazo: "20/01/2027" }), /prazo_invalido/);
  const item = validarItem({ titulo: "Frente confirmada", encerraEm: "2027-01-20", setores: ["saude", "invalido"] });
  assert.deepEqual(item.setores, ["saude"]);
});

test("alertas, prontidao e deduplicacao", () => {
  const tarefas = [
    { id: "1", titulo: "A", prazo: "2026-12-20", responsavel: null, status: "aberta", itemId: "tramitacao" },
    { id: "2", titulo: "B", prazo: "2026-12-25", responsavel: "DPO", status: "aberta", itemId: null },
    { id: "3", titulo: "C", prazo: "2026-12-20", responsavel: "DPO", status: "concluida", itemId: "multa" },
  ];
  const tipos = alertas(tarefas, "2026-12-21").map((a) => a.tipo);
  assert.ok(tipos.includes("vencida"));
  assert.ok(tipos.includes("vence-em-7-dias"));
  assert.ok(tipos.includes("sem-responsavel"));
  const p = prontidao(tarefas, [{ itemId: "tramitacao", relevancia: "alta" }]);
  assert.equal(p.percentual, 33);
  assert.equal(p.altasCobertas, 1);
  assert.equal(deduplicarTarefas([tarefas[0], { ...tarefas[0], id: "9" }]).length, 1);
});

test("trilha encadeada detecta adulteracao", () => {
  let trilha = registrarEvento([], { em: "2026-12-22T00:00:00Z", ator: "dpo", acao: "criou", detalhe: "tarefa" });
  trilha = registrarEvento(trilha, { em: "2026-12-22T01:00:00Z", ator: "dpo", acao: "concluiu", detalhe: "tarefa" });
  assert.equal(verificarTrilha(trilha), true);
  const adulterada = trilha.map((r, i) => (i === 0 ? { ...r, detalhe: "outro" } : r));
  assert.equal(verificarTrilha(adulterada), false);
  assert.notEqual(hashTexto("a"), hashTexto("b"));
});

test("CSV neutraliza formula e formata data", () => {
  const csv = exportarCsv([{ itemId: "x", titulo: "=2+2", relevancia: "alta", prazo: "2027-01-20",
    prazoConfirmado: false, urgencia: "alta", responsavelSugerido: "DPO", acao: 'dizer "oi"', natureza: "preparacao" }]);
  assert.ok(csv.includes("'=2+2"));
  assert.ok(csv.includes('""oi""'));
  assert.equal(formatarData("2027-01-20"), "20/01/2027");
  assert.equal(formatarData(""), "data a confirmar");
});
