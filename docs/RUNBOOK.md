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

## Rollback do servidor e da demonstração

A demonstração é estática: voltar é republicar o commit anterior pelo
workflow de Pages. O servidor de `src/server.mjs` não guarda estado
durável e reiniciar limpa os tenants em memória, por isso exporte a
prova antes de qualquer rollback operacional. Depois do retorno,
subir com `npm start`, conferir `GET /api/saude`, rodar `npm run test`
e registrar causa e correção no CHANGELOG. Se o retorno foi por
tramitação nova do PL 2.338/2023, a semente só volta com a tramitação
oficial reconferida, com fonte e data novas, nunca com a validade
apenas esticada.

## Escalação e papéis

Quem mantém é o dono do repositório. Defeito comum vai para issue com
o passo a passo; fato legislativo pede a fonte oficial citada; falha
de segurança e incidente de isolamento seguem o relato privado do
SECURITY.md, com a exportação de prova preservada. Incidente relevante
fechado ganha postmortem sem culpa com dono e prazo.
