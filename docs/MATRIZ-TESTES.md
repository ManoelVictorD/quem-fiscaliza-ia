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
