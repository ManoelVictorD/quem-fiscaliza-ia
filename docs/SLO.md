# SLO

Demonstração pública: disponibilidade do GitHub Pages. Servidor local: saúde
em `/api/saude` respondendo 200. Sem meta comercial prometida neste
repositório.

## Orcamento de erro e taxa de queima (ESP-10, 2026-12-23)

Objetivo de disponibilidade da demonstracao: 99% das verificacoes
horarias do workflow de uptime no mes, orcamento de erro de 1%.
Queima de 6 ou mais em janela longa de 24 h com janela curta de 1 h e
incidente; 3 ou mais em 72 h com 6 h e correcao priorizada; 1 ou mais
em 30 dias com 72 h revisa o orcamento. Servidor local: `/api/saude`
respondendo 200 e limite de requisicoes respondendo 429 com
Retry-After, nunca fila sem limite. Rollback em `docs/ROLLBACK.md` e
postmortem sem culpa em `docs/RUNBOOK.md`.
