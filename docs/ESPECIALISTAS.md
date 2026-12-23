# Especialistas por disciplina do Quem Fiscaliza a IA

Verificação da passada ESP-01 a ESP-07 de 22/12/2026, amarrada à
árvore resultante desta passada e marcada pela tag v1.0.0 com
release e SBOM: cada disciplina
com veredito e evidencia na mesma linha, na cadeia referencia, decisao
e evidencia. N/A somente por superficie inexistente, com o motivo.

| Especialista | Disciplina | Veredito | Evidencia |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor datada de dezembro de 2026, persona, JTBD, North Star, métrica de guarda e aceite em `docs/PRODUTO.md`, frescor reprovando vencimento em `scripts/check-frescor.mjs` |
| ESP-02 | Arquitetura de software | PASSA | nucleo puro `src/lib/fiscalizacao.js` compartilhado entre interface e servidor, decisao em `docs/ARQUITETURA.md` |
| ESP-03 | UX, UI e design system | PASSA | identidade de cartografia de jurisdicao com tokens em `src/styles.css`, estados carregando, vazio e erro testados no QA visual |
| ESP-04 | Front-end | PASSA | `src/main.js` sem monolito e sem innerHTML, CSP no HTML, console silencioso no gate visual |
| ESP-05 | Back-end e API | PASSA | contrato em `docs/API.md` reconciliado com o codigo, isolamento e papeis provados em `tests/servidor.test.js` |
| ESP-06 | Dados e BI | PASSA | dicionario em `docs/DICIONARIO-DE-DADOS.md`, trilha encadeada por hash e exportacao de prova por tenant |
| ESP-07 | Mobile e PWA | PASSA | manifest instalável com maskable distinto, shortcuts para âncoras reais e screenshots, service worker versionado, share_target N/A justificado em `docs/MOBILE.md`, matriz de larguras no QA visual |
| ESP-08 | Desktop | N/A | sem aplicativo desktop: superficie inexistente, produto web com servidor local |
| ESP-09 | IoT e embarcados | N/A | sem firmware nem hardware: superficie inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | workflows por SHA com actions.lock, Pages publicado, uptime horario, SLO em `docs/SLO.md` e rollback em `docs/ROLLBACK.md` |
| ESP-11 | Seguranca ofensiva | PASSA | HTTP adversarial na suite, canario A49 plantado sem acesso, `docs/TESTE-ADVERSARIO.md` |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy, Socket e ZAP no CI, corrida de arquivo corrigida em `scripts/format-check.mjs` |
| ESP-13 | Privacidade, LGPD e governanca de IA Aplicada | PASSA | minimizacao por tenant, purga so admin, aviso de ainda nao e lei e de nao ser parecer juridico em `PRIVACY.md` |
| ESP-14 | QA e testes | PASSA | unidade, HTTP adversarial, fuzz, mutacao com break, injecao de falha de rede e QA visual executaveis |
| ESP-15 | Performance | PASSA | budget de bytes gzip medido e reprovando estouro em `scripts/perf-budget.mjs` |
| ESP-16 | Acessibilidade | PASSA | axe com 0 criticas ou serias na matriz de larguras, foco visivel e alvos de 44 px |
| ESP-17 | Codigo limpo e higiene | PASSA | lint, format-check, typecheck de contratos, coverage com threshold e mutacao agendada no CI |
| ESP-18 | Documentacao e DX | PASSA | README, THREAT-MODEL com catalogo A57 a A64, matriz de testes e limites honestos |
| ESP-19 | Release e supply chain | PASSA | release fechada por tag com SBOM SPDX e atestação em `.github/workflows/release.yml`, Dependabot com cooldown, dependency review e Socket |
| ESP-20 | Observabilidade e incidente | PASSA | trilha de auditoria por tenant, uptime com issue de alerta e plano em `docs/INCIDENT-RESPONSE.md` |
| ESP-21 | Dados, ML e IA Aplicada | PASSA | dados e governanca: `docs/DATASET-CARD.md` com fonte e validade, `docs/MODEL-CARD.md` registra que nao ha modelo proprio |

Nenhuma disciplina aplicavel ficou sem veredito nesta passada.

## Revalidacao ESP-15 a ESP-21 (22/12/2026, passada das 16:30)

Conferencia ao vivo sobre o HEAD f303b655c9 (arvore remota, workflows e
check-runs verdes), frente E do lote de 22/12. Correcao aplicada nesta
passada onde faltava, um commit por repo. Veredito sem prova nao conta:
cada linha cita o arquivo ou job conferido.

- ESP-15 Performance: PASSA. `scripts/perf-budget.mjs` via npm run perf-budget no CI, budget gzip reprovando estouro.
- ESP-16 Acessibilidade: PASSA. axe no job QA visual (axe + matriz de larguras) verde no HEAD.
- ESP-17 Codigo limpo e higiene: PASSA. job lint + testes + build verde, npm run lint, design-lint e typecheck de contratos.
- ESP-18 Documentacao e DX: PASSA. README com exemplo executavel em
  bloco de codigo, SECURITY.md, CHANGELOG.md e CONTRIBUTING.md na raiz
  e `llms.txt` criado nesta passada na raiz do repositorio, com links
  para as paginas em Markdown (baseline A159).
- ESP-19 Release e supply chain: PASSA. `.github/workflows/release.yml` com SBOM SPDX e attestations write, job SBOM (CycloneDX) verde; drill de rollback N/A itemizado sem servico operado.
- ESP-20 Observabilidade e incidente: PASSA. `.github/workflows/uptime.yml`, `docs/SLO.md`, `docs/RUNBOOK.md`, `docs/INCIDENT-RESPONSE.md` e security.txt publicado.
- ESP-21 Dados, ML e IA Aplicada: PASSA em dados e governanca: `docs/DATASET-CARD.md` com fonte e validade de revisao e `docs/MODEL-CARD.md` registrando que nao ha modelo proprio, regra deterministica auditavel.

## Passada ESP-01 a ESP-07 de 2026-12-23

Base conferida ao vivo no HEAD remoto `83724b0bf5ba7e95f0d657d88aa5a5e6c289bd30` antes desta passada, snapshot local identico ao remoto pelo dry-run do api_push.py. Vereditos abaixo valem para a arvore resultante desta passada; o SHA final esta no relatorio da passada no goal do programa.

| Codigo | Disciplina | Veredito | Evidencia |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | JTBD, North Star, guarda, OST com tres solucoes e teste de suposicao, Kano como hipotese sem amostra e CD3 sem numero inventado em docs/PRODUTO.md |
| ESP-02 | Arquitetura de software | PASSA | mapa de contextos, topologia de times e N/A justificados de CQRS, toggles e saga em docs/architecture.md, ADR existente conferido onde ha |
| ESP-03 | UX/UI/design system | PASSA | identidade propria e referencias em docs/DESIGN.md, mapa de jornada, percurso cognitivo com quatro perguntas e divulgacao progressiva registrados |
| ESP-04 | Front-end | PASSA | schema.org, Open Graph, sitemap e robots conferidos na pagina servida, console sem log no HTML, camadas de cascata CSS aplicadas na folha de entrada |
| ESP-05 | Back-end/API | PASSA | PASSA aplicado nesta passada: contrato OpenAPI versionado em docs/openapi.json cobrindo as rotas de docs/API.md e concorrencia otimista com ETag forte da tarefa e If-Match em PATCH e DELETE de /api/tarefas/:id, divergencia responde 412 sem aplicar a escrita, com teste em tests/servidor.test.js. Sem If-Match o comportamento anterior se mantem para cliente simples. Deteccao de quebra de contrato: rota nova ou removida reprova no inventario de rede testado e exige atualizar o OpenAPI na mesma passada; oasdiff nao instalado nesta passada, registrado sem afirmar gate inexistente. |
| ESP-06 | Dados/BI | PASSA | dicionario com grao, camada semantica de definicao unica e decisao de variacao lenta tipo 2 em docs/DICIONARIO-DE-DADOS.md |
| ESP-07 | Mobile/PWA | PASSA | manifest completo ou N/A explicito de instalavel e share_target, armazenamento persistente e sincronizacao periodica decididos em docs/MOBILE.md |
