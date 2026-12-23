# Operação do quem-fiscaliza-ia

SaaS multi-tenant que mapeia, por setor e uso de IA Aplicada, o órgão
fiscalizador provável no desenho do substitutivo do PL 2.338/2023, com
a preparação derivada em cada cenário e alerta de tramitação. Ainda
não é lei: operar é manter a tramitação fiel e nunca apresentar o
desenho como norma vigente.

## Subida do servidor e da demonstração

Suba com `npm start`, aceitando `PORT` opcional. A demonstração é
estática e publicada pelo workflow de Pages. Tramitação nova ou fonte
vencida acende `npm run check:frescor`: confira a tramitação oficial do
PL 2.338/2023, atualize a semente com fonte e data e registre no
CHANGELOG antes de republicar qualquer cenário.

## Saúde e sinais

O servidor responde em `GET /api/saude`; o produto está saudável
quando o frescor da tramitação está dentro da validade e `npm run
test` passa, cobrindo fiscalizacao, servidor e isolamento entre
tenants. Votação remarcada ou parecer novo sem semente atualizada é
sintoma operacional, mesmo com a saúde verde, porque o mapa de
jurisdição passa a descrever um desenho que já mudou.

## Diagnóstico: tramitação e isolamento

Cenário contestado se confere contra a tramitação oficial citada na
semente, setor a setor, antes de mexer no mapeamento. Incidente de
isolamento segue o rito grave: purgue o tenant afetado se necessário,
preserve a exportação de prova e abra relato privado de segurança,
porque `src/server.mjs` mantém os tenants em memória e reiniciar apaga
o estado e a prova junto.

## Rollback

A demonstração volta republicando o commit anterior pelo workflow de
Pages. No servidor, exporte a prova, reverta o commit e suba com
`npm start` de novo. Depois do retorno, confira `GET /api/saude`, rode
`npm run test` e repita o fluxo do tenant afetado sem dado real. Se o
retorno foi por tramitação nova do PL 2.338/2023, a semente só volta
com a tramitação oficial reconferida, fonte e data novas, nunca com a
validade apenas esticada. Causa e correção vão para o CHANGELOG.

## Postmortem e escalação

Fechado um incidente relevante, escreva o postmortem aqui mesmo,
neste repo: o que o mapa de jurisdição mostrou de errado, por quanto
tempo, quais causas contribuíram e que ações preventivas ficam, cada
uma com dono e prazo, apontando para o commit que corrigiu. O critério
é o Postmortem Culture do Google SRE Book, capítulo 15, adotado no
catálogo em 2026-12-22, e ele proíbe culpar pessoa: a falha é do
sistema que permitiu. Defeito comum vai
para issue com o passo a passo; fato legislativo pede a fonte oficial
citada. Falha de segurança e isolamento seguem o relato privado do
SECURITY.md. O mantenedor é o dono do repositório.
