# Runbook

Subir: `npm start` com `PORT` opcional. Saúde: `GET /api/saude`. Fonte
vencida ou tramitação nova: rodar `npm run check:frescor`, conferir a
tramitação oficial do PL 2.338/2023, atualizar a semente com fonte e data
e registrar no CHANGELOG. Incidente de isolamento: purgar o tenant
afetado se necessário, preservar a exportação de prova e abrir relato
privado de segurança.
