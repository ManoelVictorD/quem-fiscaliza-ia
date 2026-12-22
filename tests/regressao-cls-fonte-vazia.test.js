// Regressao CLS: fonte e aviso nascem pre-renderizados no HTML com o
// mesmo conteudo que o main.js gera, para nao deslocar o mapa apos a
// primeira pintura (mesma classe de erro do trilho vazio corrigido no
// lote anterior, aqui aplicada a bussola de cenarios).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("aviso de ainda nao e lei pre-renderizado", () => {
  assert.ok(html.includes("<strong>Ainda não é lei.</strong>"));
  assert.ok(html.includes("votação remarcada para 21/12/2026"));
});

test("texto da fonte pre-renderizado com fonte e data", () => {
  assert.ok(html.includes('<p id="fonte-texto">PL 2.338/2023'));
  assert.ok(html.includes("Convergência Digital e Teletime, 16 e 17/12/2026"));
  assert.ok(html.includes("o mapa não inventa fiscalizador.</p>"));
});

// Regressao CLS AUD-04 2026-12-22 (mobile-390 CLS 0,135 SECTION.fonte;
// 1024 CLS 0,144): a bussola de cenarios, os alertas, as opcoes dos
// selects, o mapa, a tabela e a trilha nasciam vazios e so o JS os
// preenchia, empurrando a secao da fonte apos a primeira pintura.
// Estado inicial pre-renderizado no HTML, identico ao que o JS gera.
import { CENARIOS, SETORES, USOS } from "../src/lib/fiscalizacao.js";

const main = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");

test("cls-fonte-deslocada: cenarios pre-renderizados acima da fonte", () => {
  for (const c of CENARIOS) {
    assert.ok(html.includes(`value="${c.id}"`), c.id);
    assert.ok(html.includes(c.rotulo), c.rotulo);
  }
  assert.ok(html.indexOf('id="cenarios"') < html.indexOf('class="fonte"'));
  assert.ok(!html.includes('id="cenarios" class="cenarios" role="radiogroup" aria-label="Cenário da tramitação"></div>'));
});

test("cls-fonte-deslocada: opcoes, mapa, tabela e trilha pre-renderizados", () => {
  for (const s of SETORES) assert.ok(html.includes(`<option value="${s.id}">`), s.id);
  for (const u of USOS) assert.ok(html.includes(`<option value="${u.id}">`), u.id);
  assert.ok(html.includes("Fiscalizador provável"));
  assert.ok(html.includes('id="carregando-obrigacoes" role="status" hidden'));
  assert.ok((html.match(/<tr><td><strong>/g) || []).length >= 6);
  assert.ok(html.includes("frentes de preparação"));
  assert.ok(html.includes('id="vazio-trilha" hidden'));
});

test("cls-fonte-deslocada: JS limpa selects pre-renderizados sem duplicar", () => {
  assert.ok(main.includes('$("setor").replaceChildren();'));
  assert.ok(main.includes('$("uso").replaceChildren();'));
});
