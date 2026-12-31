import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { mapaFiscalizacao } from "../src/lib/fiscalizacao.js";
import { criarServidor } from "../src/server.mjs";

// MC/DC: autoridadeConfirmadaNaFonte = setor confirmado E cenario
// diferente de nao-avanca. Pares provam cada condicao sozinha.
const perfil = (setor, cenario) => ({
  setor, uso: "interno", cenario, dadosSensiveis: false,
  decideSobrePessoas: false, atendePublico: false,
  fornecedorExterno: false,
});
test("MC/DC da autoridade confirmada no mapa", () => {
  assert.equal(mapaFiscalizacao(perfil("telecomunicacoes", "substitutivo-avanca")).autoridadeConfirmadaNaFonte, true);
  assert.equal(mapaFiscalizacao(perfil("financeiro", "substitutivo-avanca")).autoridadeConfirmadaNaFonte, false);
  assert.equal(mapaFiscalizacao(perfil("telecomunicacoes", "nao-avanca")).autoridadeConfirmadaNaFonte, false);
});
test("enumeracao de tenant nao revela existencia", async (t) => {
  process.env.FISCALIZA_API_TOKEN = "token-de-teste-a200";
  const servidor = criarServidor();
  await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
  t.after(() => servidor.close());
  const base = `http://127.0.0.1:${servidor.address().port}/api/tarefas`;
  const casos = [
    { "x-tenant": "empresa-real", authorization: "Bearer errado" },
    { "x-tenant": "empresa-que-nao-existe", authorization: "Bearer errado" },
    { "x-tenant": "MALFORMADO!!", authorization: "Bearer errado" },
    { "x-tenant": "administrador", authorization: "Bearer errado" },
    { "x-tenant": "empresa-real" },
    { "x-tenant": "empresa-real", authorization: "Bearer " },
  ];
  const respostas = [];
  for (const headers of casos) {
    const res = await fetch(base, { headers });
    respostas.push({ status: res.status, corpo: await res.text() });
  }
  for (const r of respostas) assert.deepEqual(r, respostas[0]);
  assert.equal(respostas[0].status, 401);
  delete process.env.FISCALIZA_API_TOKEN;
});
test("padrao de codificacao, operador e SLO presentes", () => {
  assert.ok(readFileSync("docs/CODIFICACAO-SEGURA.md", "utf8").includes("PW.5.1"));
  assert.ok(readFileSync("docs/INSTRUCOES-CONTROLADOR.md", "utf8").includes("artigo 39"));
  assert.ok(readFileSync("docs/SLO.md", "utf8").includes("Caixa-preta"));
});
