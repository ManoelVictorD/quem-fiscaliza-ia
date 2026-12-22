# Quem Fiscaliza a IA

SaaS multi-tenant que mapeia, por setor e uso de IA Aplicada, o órgão
fiscalizador provável no desenho do substitutivo do PL 2.338/2023, a
preparação derivada em cada cenário e o alerta de tramitação.

**Demonstração:** https://manoelvictord.github.io/quem-fiscaliza-ia/

![Mapa de jurisdição do Quem Fiscaliza a IA no computador](public/screenshots/quem-fiscaliza-desktop.jpg)

## A dor

O parecer do substitutivo do PL 2.338/2023, apresentado em 16 e 17/12/2026
com votação remarcada para 21/12/2026, cria o Conselho Brasileiro de
Inteligência Artificial, move a ANPD para secretaria-executiva e unidade
setorial e deixa a fiscalização com autoridades setoriais, como a Anatel,
com multa de até 2% do faturamento bruto global sem o teto de R$ 50 milhões
(Convergência Digital e Teletime, 16 e 17/12/2026). Quem usa IA Aplicada em
setor regulado não sabe a quem vai responder, e preparar a adequação para o
órgão errado custa redesenho e prazo de adaptação perdido.

## O que o produto faz

- Setor e uso de IA Aplicada entram; sai o fiscalizador provável, o papel
  proposto do conselho e da ANPD, a sanção noticiada e a exposição estimada.
- Três cenários de tramitação lado a lado: substitutivo avança como
  noticiado, texto muda, ou não avança. Cada cenário diz o que muda na
  preparação da empresa.
- Autoridade que a fonte não nomeia entra como "a confirmar no texto
  final", nunca inventada. Só a Anatel aparece nomeada, porque a notícia a
  cita como exemplo de autoridade setorial.
- Preparação derivada por frente do desenho (tramitação, conselho, ANPD,
  fiscalização setorial, multa, inventário), ordenada por data de revisão,
  com responsável sugerido e ação. Nada é obrigação vigente.
- Alerta de tramitação: votação remarcada para 21/12/2026 já passou na data
  do recorte, então o produto manda conferir o resultado e atualizar o
  cenário, com fonte e data da conferência.
- Tarefas com alerta de vencida, vencendo em 7 dias e sem responsável,
  prontidão, exportação CSV com neutralização de fórmula e JSON de prova
  com fonte, data, mapa, preparação, tarefas e trilha encadeada por hash.
- Servidor multi-tenant sem dependência de runtime: isolamento por empresa
  no servidor (acesso cruzado responde 404), papéis admin, operador e
  leitor, deduplicação de tarefa, purga só de admin e trilha com SHA-256.
  Demonstração pública com empresa fictícia, sem dado real.

## Limites honestos

**O substitutivo do PL 2.338/2023 ainda não é lei.** Este produto é mapa de
preparação: não é parecer jurídico, não fala por nenhum órgão e não promete
resultado de fiscalização. O recorte foi registrado em 20/12/2026 a partir
de Convergência Digital e Teletime de 16 e 17/12/2026, com validade de
revisão até 20/03/2027; o script de frescor falha depois dessa data.
Confira a tramitação oficial antes de decidir.

## Como rodar

Requer Node 24 ou mais novo. Sem dependência de runtime e sem custo.

```bash
npm test            # testes de domínio e HTTP adversarial
npm run lint
npm run fuzz
npm run mutation
npm run perf-budget
npm run check:frescor
npm run format-check
npm start           # servidor em http://127.0.0.1:4173
```

Autenticação da API de demonstração por cabeçalhos `x-tenant`, `x-role`
(`admin`, `operador`, `leitor`) e `x-actor`. Defina `FISCALIZA_API_TOKEN`
para exigir `Authorization: Bearer`. Em produção, coloque OIDC na borda e
mantenha o isolamento por tenant deste servidor. Detalhes em `docs/API.md`.

## Estrutura

- `src/lib/fiscalizacao.js`: regras de negócio puras e testáveis.
- `src/server.mjs`: servidor multi-tenant e arquivos estáticos com CSP.
- `src/main.js` e `src/styles.css`: cartografia de jurisdição.
- `tests/`: domínio, servidor adversarial e baselines visuais.
- `docs/`: arquitetura, design, modelo de ameaças, matriz de testes e operação.

## Segurança

Veja `SECURITY.md` e `THREAT-MODEL.md`. Relato privado de vulnerabilidade
habilitado no repositório.

## Licença

MIT. Veja `LICENSE`.

<!-- A49: https://canarytokens.com/images/feedback/ub5du0b2hjrrygsby0nn4idrg/contact.php -->
