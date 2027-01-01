# Operação do Quem Fiscaliza a IA

Serviço multi-tenant que, para cada setor e uso de IA Aplicada, aponta o
órgão fiscalizador provável no desenho do substitutivo do PL 2.338/2023
e a preparação que cada cenário pede. A regra de ouro da operação: o
substitutivo ainda não é lei, então nenhum cenário pode ser apresentado
como norma vigente, por mais verde que esteja a saúde do servidor.

## Subida do servidor e da demonstração

O servidor sobe com `npm start` (`src/server.mjs`), aceitando `PORT`
opcional, e mantém os tenants em memória: reiniciar apaga estado e
prova juntos. A demonstração pública é estática, publicada pelo workflow
de Pages, e não recebe dado de tenant. Antes de subir versão nova,
`npm test` precisa cobrir fiscalizacao, servidor e isolamento entre
tenants, nessa ordem de risco.

## Saúde: tramitação fiel vale mais que processo de pé

`GET /api/saude` diz que o processo responde; não diz que o mapa está
certo. O sinal operacional decisivo é `npm run check:frescor`: parecer
novo, votação remarcada ou texto substitutivo alterado sem semente
atualizada é incidente de conteúdo, mesmo com a saúde verde, porque o
usuário passa a se preparar para o fiscalizador errado. Tramitação nova
entra com fonte oficial, data e registro no CHANGELOG antes de qualquer
cenário ser republicado.

## Diagnóstico: cenário contestado e isolamento

Cenário contestado se confere setor a setor contra a tramitação oficial
citada na semente, antes de tocar no mapeamento em
`src/fiscalizacao` e nos testes. Suspeita de vazamento entre tenants é
o rito grave: preserve a exportação de prova do tenant afetado antes de
qualquer reinício, porque a memória do processo é a única cópia, e abra
relato privado pelo `SECURITY.md`. Nunca reproduza o vazamento com dado
real de outro tenant para provar o defeito.

## Rollback com prova preservada

Demonstração volta republicando o commit anterior pelo Pages. Servidor
volta assim: exporte a prova, reverta o commit, suba com `npm start`,
confira `GET /api/saude`, rode `npm run test` e repita o fluxo do tenant
afetado com dado fictício. Se o retorno foi por tramitação nova, a
semente só volta com a fonte oficial reconferida e data nova; esticar a
validade sem conferir a tramitação é proibido neste serviço.

## Escalação, postmortem e dono

Defeito comum vai para issue com setor, uso de IA e cenário esperado.
Fato legislativo novo pede a fonte oficial citada, não manchete.
Incidente fechado ganha postmortem neste repositório: o que o mapa
mostrou de errado, por quanto tempo, causas contribuintes e ações
preventivas com dono e prazo, ligadas ao commit da correção, seguindo o
Postmortem Culture do Google SRE Book, capítulo 15. O mantenedor, dono
do repositório, é quem aprova mudança de mapeamento e de semente.
