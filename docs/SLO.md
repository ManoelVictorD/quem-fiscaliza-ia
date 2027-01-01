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

## Caixa-preta e caixa-branca em 31/12/2026

Referência: Google SRE Book, capítulo Monitoring Distributed
Systems. Sintoma caixa-preta deste produto: a rota /api/saude responder e o mapa por setor carregar para quem usa. Sinal
caixa-branca correspondente: a trilha de auditoria por tenant, o limite de requisições e os erros nomeados do servidor. Chamado imediato só quando o
sintoma atinge quem usa ou quando a causa iminente está nomeada e
bem definida; detalhe interno sem sintoma vai para painel e
registro de investigação, sem chamado por cada variação interna.
Falha escondida por repetição automática conta como causa a
investigar no sinal interno, mesmo com a tela ainda respondendo.

## Quando chamar uma pessoa (ESP-20, 2027-01-01)

Neste mapa de fiscalização, chamado humano exige urgência, alavanca
e prejuízo aparente ao mesmo tempo: o mapa deixa de desenhar ou passa
a apontar fiscalizador errado para um setor, há conserto executável
na hora (corrigir a regra determinística, restaurar a semente de
tramitação ou tirar a API do ar) e quem decide pode agir errado com
base no que viu. Tramitação nova aguardando revisão, tarefa vencida
na trilha e erro de console sem sintoma ficam em registro e painel,
com revisão programada, sem interromper ninguém.
