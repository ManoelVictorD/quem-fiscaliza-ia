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

## Passada ESP-08 a ESP-14 de 2026-12-23 (13:30, frente lote)

Conferencia sobre o HEAD remoto `c4008b474f1c64d040ea6c9e512918fb3d39d3fd` lido ao vivo antes de
editar, com snapshot local identico e diff vazio. Catalogo de boas
praticas, secoes ESP-08 a ESP-14, cruzado pratica a pratica contra a
superficie real: servidor local multi-tenant e demonstracao estatica. Veredito sem prova nao conta; N/A so
por superficie inexistente, com o motivo na linha.

| Codigo | Catalogo para decisao | Veredito e evidencia |
|---|---|---|
| ESP-08 Desktop | Electron endurecido e particao de sessao por contexto (inserido em 2026-12-22, documentacao do Electron, session e clearStorageData) | N/A justificado: sem aplicativo desktop empacotado, superficie inexistente |
| ESP-09 IoT/embarcados | Validacao de todo dado de entrada do dispositivo por tamanho, estrutura e conteudo (inserido em 2026-12-22, ETSI EN 303 645, provisao 5.13) | N/A justificado: sem firmware, sensor ou hardware proprio, superficie inexistente |
| ESP-10 Cloud/DevOps/SRE | SLO com orcamento de erro, rollback exercitado e postmortem sem culpa (inserido em 2026-12-22, Google SRE Book, capitulo 15) | PASSA: `docs/SLO.md`, `docs/ROLLBACK.md` e `docs/RUNBOOK.md` conferidos, com postmortem sem culpa registrado onde faltava nesta passada |
| ESP-11 Seguranca ofensiva | Engano de cache web e confusao de caminho pelo caminho real (inserido em 2026-12-22, OWASP Cheat Sheet Series, Web Cache Security) | PASSA aplicado nesta passada: teste em `tests/servidor.test.js` prova que rota autenticada pedida com sufixo estatico (`/api/tarefas.css`, `/api/exportar.css`) responde 404 com Cache-Control no-store, sem dado do tenant, e que a lista autenticada responde no-store |
| ESP-12 Seguranca defensiva/AppSec | DAST ZAP com fail_action e instalacao Python com verificacao de hash onde houver requirements (inserido em 2026-12-22, documentacao oficial do pip, Secure installs) | PASSA: ZAP com fail_action true conferido em `.github/workflows/zap.yml`; sem requirements Python, hash de pip e N/A por superficie inexistente |
| ESP-13 Privacidade/LGPD/governanca de IA Aplicada | Plano de comunicacao de incidente com dado pessoal (inserido em 2026-12-22, LGPD artigo 48 e Resolucao CD/ANPD 15/2024) | PASSA aplicado nesta passada em `docs/INCIDENT-RESPONSE.md`: avaliacao de risco, comunicacao em ate tres dias uteis quando o criterio legal se aplicar e registro de todo incidente por no minimo cinco anos; `PRIVACY.md` conferido |
| ESP-14 QA todas as camadas | Teste de confirmacao e de regressao apos correcao de defeito (inserido em 2026-12-22, ISTQB CTFL v4.0, secao 2.2.3) | PASSA aplicado nesta passada em `docs/MATRIZ-TESTES.md`, com conferencia de zero GAP aberto real na matriz |

## Passada ESP-15 a ESP-21 de 2026-12-23 (16:30, frente lote)

Base conferida ao vivo no HEAD remoto `94910d087c8aca3f4c0b15386d56da10194c3e13` antes desta passada,
snapshot local idêntico ao remoto pelo dry-run do api_push.py e
check-runs do HEAD lidos pela API. Vereditos valem para a árvore
resultante desta passada; o SHA final está no relatório da passada
no goal do programa.

- ESP-15 Performance: PASSA: orçamento de performance executável no
  CI e `lighthouserc.json` conferidos. Dicas antecipadas 103 Early
  Hints da fila A167 são N/A por superfície inexistente: sem
  servidor HTTP/2 próprio com espera e recurso crítico previsível
  sob controle deste repositório, a demonstração é estática e o
  serviço, quando existe, é local.
- ESP-16 Acessibilidade: CORRIGIDO nesta passada (fila A167, WCAG 3.3.3): a sugestão de correção existia, mas sem marcar o campo; agora título e prazo ganham aria-invalid, aria-describedby para a mensagem e foco no campo inválido, com exemplo de correção por campo, em `src/main.js` e `index.html`. Axe segue no CI.
- ESP-17 Código limpo e higiene: PASSA: lint e tipos reais no CI
  conferidos. Relatório de superfície pública da fila A167 é N/A
  por superfície inexistente: sem biblioteca ou pacote TypeScript
  publicado para consumidores externos.
- ESP-18 Documentação e DX: PASSA: README com uso executável,
  SECURITY, CHANGELOG, CONTRIBUTING e `llms.txt` conferidos, com
  todos os links do `llms.txt` resolvendo para arquivo existente.
  Lint de prosa Vale da fila A167 segue na fila de aplicação da
  frota, sem `.vale.ini` ainda neste repositório, registrado sem
  declarar aplicação que não existe.
- ESP-19 Release e supply chain: PASSA: `.github/workflows/release.yml`
  com SBOM SPDX e atestação conferidos. Nível SLSA Build L3 da fila
  A167 não é declarado neste repositório, então não há nível sem
  prova; a proveniência existente é a atestação do GitHub.
- ESP-20 Observabilidade e incidente: PASSA: `docs/RUNBOOK.md` específico, `docs/SLO.md`, workflow de uptime e plano de incidente conferidos. Profiling contínuo da fila A167 é N/A por superfície inexistente: sem serviço de longa duração operado continuamente.
- ESP-21 Dados, ML e IA Aplicada: PASSA em dados e governança: `docs/DATASET-CARD.md` e `docs/MODEL-CARD.md` conferidos; sem modelo treinado. Divisão treino e teste da fila A167 é N/A por superfície inexistente.

## ESP-20, runbook no detector endurecido (2026-12-23)

Veredito: aprovado após correção. O `docs/RUNBOOK.md` foi completado
na passada especialistas ESP-15 a ESP-21 de 2026-12-23 com os cinco
temas de operação, subida, saúde, diagnóstico, rollback e escalação,
com comandos e caminhos reais desta stack, preservando o conteúdo
válido anterior. Verificação local pela função `runbook_operacao_ok`
do detector endurecido antes do push, sem tema faltante.

## ESP-01 Produto: passada de 27/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `2582928278a4` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo H da passada de 27/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, as oito práticas: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados pela razão com valores estimados próprios do repo, pré-mortem com 5 causas com mitigação e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com teste mais barato, mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição, e teste de porta falsa com hipótese, limiar prévio, registro do resultado e retirada do artefato. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## A200 aplicada ao mapa de fiscalização em 31/12/2026

HEAD base 095811ad4a32c579a699b57ef9a0db1f3efac0bc, lido do remoto antes da edição. O ponto sensível aqui é o tenant: ele separa empresas e não pode virar oráculo de existência.

| Disciplina | Veredito | Prova neste SaaS |
| --- | --- | --- |
| ESP-08 | N/A | Sem aplicativo desktop; interface web e servidor Node, buscados Electron e Tauri sem resultado. |
| ESP-09 | N/A | Sem aparelho ou firmware; nenhum canal de dispositivo no código. |
| ESP-10 | PASSA | /api/saude e o mapa carregando são o sintoma; trilha por tenant e limite de requisições são a causa interna em docs/SLO.md. |
| ESP-11 | PASSA | Matriz WSTG-IDNT-04 executável: tenant válido com token errado, inexistente, malformado, reservado e sem token recebem código e corpo idênticos. |
| ESP-12 | PASSA | Padrão JavaScript versionado em docs/CODIFICACAO-SEGURA.md com lint próprio reprovando violação. |
| ESP-13 | PASSA | Empresa controladora e operação operadora só sob instrução, em docs/INSTRUCOES-CONTROLADOR.md, LGPD artigo 39. |
| ESP-14 | PASSA | MC/DC de mapaFiscalizacao: setor confirmado e cenário decidem a autoridade exibida, pares em tests/a200-especialistas.test.js. |

## ESP-15 a ESP-21 (2027-01-01)

| Disciplina | Veredito |
|---|---|
| ESP-15 performance | N/A |
| ESP-16 acessibilidade | PASSA |
| ESP-17 código limpo | PASSA |
| ESP-18 documentação e DX | PASSA |
| ESP-19 release e supply chain | PASSA |
| ESP-20 observabilidade | PASSA |
| ESP-21 dados, ML e IA | N/A |

ESP-15, N/A por superfície inexistente: a busca por img, picture, fundo raster e criação dinâmica de imagem só encontrou captura de vitrine no README e ícones; o mapa em si é desenho da interface, sem imagem de conteúdo para srcset.

ESP-16, PASSA conferida: página única com título descritivo do mapa do fiscalizador provável por setor; cenário, obrigações, tarefas e trilha são painéis da mesma vista, sem troca de página que peça título novo e sem dado de empresa no título.

ESP-17, PASSA aplicada: a promessa vazia do service worker virou justificativa escrita no lugar, cache opcional sem esconder o mapa, e o check-links declara o arquivo ilegível pulado.

ESP-18, PASSA aplicada: .env.example novo documenta FISCALIZA_API_TOKEN como segredo obrigatório da API, PORT com padrão 4173, CHROMIUM_EXECUTABLE e CI; o .gitignore, que só tinha .env, passou a cobrir variantes mantendo o exemplo versionável.

ESP-19, PASSA conferida no conteúdo: dependency review restrita a pull request, severidade high reprovando e SHA completo da action, sem afrouxar nada.

ESP-20, PASSA aplicada: o SLO agora diz quando chamar uma pessoa neste produto, fiscalizador errado com conserto possível e decisão em risco juntos; tramitação aguardando revisão fica em registro.

ESP-21, N/A nomeado com prova: apesar do nome, não há modelo aqui, o cartão de modelo declara regra determinística auditável em src/lib/fiscalizacao.js e nenhum dado sai para serviço de IA; sem treino nem inferência, não existe esquema a validar.
