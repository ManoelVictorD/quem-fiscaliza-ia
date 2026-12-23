# Runbook

Subir: `npm start` com `PORT` opcional. Saúde: `GET /api/saude`. Fonte
vencida ou tramitação nova: rodar `npm run check:frescor`, conferir a
tramitação oficial do PL 2.338/2023, atualizar a semente com fonte e data
e registrar no CHANGELOG. Incidente de isolamento: purgar o tenant
afetado se necessário, preservar a exportação de prova e abrir relato
privado de segurança.

## Postmortem sem culpa (ESP-10, 2026-12-23)

Incidente relevante fechado ganha registro escrito neste repositorio:
impacto, linha do tempo, causas contribuintes e acoes preventivas com
dono e prazo, revisado antes de fechar. Sem apontar pessoa como causa:
o sistema e que falhou. Fonte do criterio: Google SRE Book, capitulo
15, Postmortem Culture, inserido no catalogo em 2026-12-22. Superficie
operada aqui: servidor local multi-tenant e demonstracao estatica. A licao vira criterio, teste ou trava
quando couber, e o registro fica ligado ao commit da correcao.
