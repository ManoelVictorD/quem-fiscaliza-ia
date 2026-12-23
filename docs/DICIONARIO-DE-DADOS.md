# Dicionário de dados

- Setor: id, rótulo, autoridade provável e se a autoridade foi nomeada na
  fonte.
- Uso de IA Aplicada: id e rótulo do uso principal.
- Cenário: id, rótulo, descrição e o que muda na preparação.
- Mapa: setor, uso, cenário, fiscalizador provável, conselho, papel da
  ANPD, sanção noticiada, exposição, ainda não é lei, fonte com data.
- Frente: id, título, tipo, data de revisão, confirmações, setores, ação
  sugerida, responsável sugerido, fonte.
- Preparação derivada: frente, relevância, data de revisão, urgência, dias
  restantes, responsável sugerido, ação e natureza (preparação, não
  obrigação vigente).
- Tarefa: id, título, prazo, responsável, frente de origem, relevância,
  status em aberta, em-andamento ou concluida.
- Trilha: sequência, instante, ator, ação, detalhe, hash anterior e hash.

## Passada ESP-01 a ESP-07 de 2026-12-23, dados (ESP-06)

Grao declarado: uma linha por frente da fonte, uma por tarefa do tenant e uma por registro da trilha encadeada. Camada semantica: fiscalizador provavel, prontidao e alerta tem definicao unica neste dicionario; tela, API e exportacao leem a mesma definicao sem recalculo divergente. Variacao lenta tipo 2: a fonte do substitutivo muda por tramitacao e cada registro carrega fonte e data; versao nova nao apaga a anterior na trilha, e chave substituta dimensional e N/A sem armazem analitico.

Contrato de dados: campo novo ou renomeado atualiza este dicionario e o teste de contrato na mesma passada; divergencia entre dado e definicao reprova no CI onde ha suite de contrato.
