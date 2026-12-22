# Arquitetura

Domínio puro em `src/lib/fiscalizacao.js` (fonte, setores, usos, cenários,
frentes-semente, mapa do fiscalizador, preparação derivada, alertas de
tramitação e de tarefa, prontidão, trilha, CSV), servidor Node sem
dependência em `src/server.mjs` e interface estática que importa o mesmo
domínio. A demonstração pública roda só a interface com empresa fictícia;
o SaaS roda o servidor, que isola cada tenant em memória do processo.

Decisões: sem dependência de runtime para custo zero e superfície pequena;
estado em memória declarado, com exportação como prova; persistência
durável e OIDC são pontos de implantação documentados, não escondidos.
Troca futura de armazenamento não muda o domínio nem a API. A semente de
tramitação é dado com fonte e data, nunca instrução executada.
