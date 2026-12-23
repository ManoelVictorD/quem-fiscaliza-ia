# Matriz de testes

- Unidade de domínio: fonte ainda não lei, Anatel só onde a fonte nomeia,
  setor sem nome sem fiscalizador inventado, cenários, urgência nas
  fronteiras, preparação derivada, alerta de tramitação, validações,
  alertas, prontidão, deduplicação, trilha adulterada, CSV com fórmula.
- HTTP adversarial: isolamento cruzado 404, leitor 403, duplicada 409,
  JSON inválido e corpo grande 400, travessia de caminho 404, CSP e frame.
- Fuzz determinístico: 2000 perfis com invariantes de honestidade do mapa.
- Mutação dirigida: 7 mutantes de domínio com quebra em 100%.
- Cobertura: `npm run test:coverage` com threshold medido no comando.
- Visual: matriz de larguras, axe e console silencioso em
  `scripts/qa-visual.mjs`, baselines em `tests/visual-baselines/`.

## Confirmacao e regressao apos correcao (ESP-14, 2026-12-23)

Criterio do catalogo inserido em 2026-12-22. Fonte: ISTQB Certified
Tester Foundation Level Syllabus v4.0, secao 2.2.3. Toda correcao de
defeito reexecuta o caso que falhou nas mesmas condicoes, provando a
correcao, e roda a regressao por analise de impacto do entorno
afetado, provando que a mudanca nao quebrou o resto. O caso que
provou a correcao fica guardado na suite, nunca so no relatorio.
Conferencia desta passada: nenhum GAP aberto real nesta matriz; cada
camada tem teste com comando ou N/A por superficie inexistente.
