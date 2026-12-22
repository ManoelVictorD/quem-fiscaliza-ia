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
