# API

Base local: `http://127.0.0.1:4173`. Cabeçalhos: `x-tenant` obrigatório
(kebab-case), `x-role` em `admin`, `operador` ou `leitor`, `x-actor` para a
trilha. Com `FISCALIZA_API_TOKEN` definido, exige `Authorization: Bearer`.

- `GET /api/saude`: saúde pública.
- `GET /api/mapa`: fonte e frentes do tenant.
- `GET /api/obrigacoes?setor=telecomunicacoes&uso=decisao&cenario=substitutivo-avanca&dadosSensiveis=1&decideSobrePessoas=1&atendePublico=1&fornecedorExterno=1`
  devolve mapa do fiscalizador provável, alertas de tramitação, preparação
  derivada, prontidão e alertas; `&formato=csv` para CSV.
- `POST /api/itens`: cadastra frente confirmada com fonte (escrita).
- `GET /api/tarefas`, `POST /api/tarefas` (409 se duplicada aberta),
  `PATCH /api/tarefas/:id`, `DELETE /api/tarefas/:id`.
- `GET /api/trilha`: trilha encadeada por SHA-256 do tenant.
- `GET /api/exportar`: fonte, frentes, tarefas e trilha do tenant.
- `DELETE /api/tenant`: purga do tenant, só admin.

Erros: 400 entrada inválida, 401 sem tenant válido, 403 papel sem escrita,
404 fora do tenant ou rota inexistente, 409 duplicada, 429 limite de
requisições. O mapa sempre carrega `aindaNaoEhLei: true` enquanto o
substitutivo não virar lei.

Concorrencia otimista (RFC 9110): criar e atualizar tarefa devolve ETag
forte da tarefa. PATCH e DELETE de /api/tarefas/:id aceitam If-Match;
etiqueta divergente responde 412 sem aplicar a escrita. Sem If-Match o
comportamento anterior se mantem. Contrato versionado em
docs/openapi.json; rota nova ou removida atualiza o contrato e o
inventario de rede testado na mesma passada.
