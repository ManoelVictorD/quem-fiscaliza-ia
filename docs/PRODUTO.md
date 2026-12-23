# Produto

Quem paga: dono de PME, jurídico e DPO de empresa que usa IA Aplicada em
setor regulado e precisa saber a quem responder. Dor: o substitutivo do
PL 2.338/2023 cria conselho, move a ANPD e deixa a fiscalização com
autoridades setoriais, sem mapa por setor (Convergência Digital e
Teletime, 16 e 17/12/2026). Diferenciação: mapa do fiscalizador provável
por setor e uso, com cenário de tramitação e preparação derivada,
diferente da agenda da ANPD e da classificação de risco do uso. Preço e
canal não são promessa deste repositório público.

## Persona

Dono de PME, jurídico ou DPO que precisa preparar a empresa para o
fiscalizador certo sem acompanhar manchete e opinião toda semana, e sem
gastar com adequação a texto que ainda não é lei.

## Produto, persona e métricas (ESP-01)

Jobs-to-be-done (JTBD): Quando o Marco da IA muda quem fiscaliza, quero
ver quem provavelmente fiscaliza o meu setor, o que preparar em cada
cenário e quando conferir a tramitação, para não preparar a adequação
para o órgão errado.

Métrica North Star: Mapas desenhados com setor, uso, cenário e prova
exportada, contados por tenant sem dado pessoal desnecessário.

Métrica de guarda: Nenhuma autoridade sem nome na fonte vira fiscalizador
confirmado, o aviso de que ainda não é lei nunca some da tela e nenhum
tenant enxerga dado de outro tenant.

## Critérios de aceite

- Setor e uso de IA Aplicada produzem fiscalizador provável, conselho e
  papel da ANPD, sanção noticiada e exposição, com fonte e data.
- Os três cenários dizem o que muda na preparação, e o alerta de
  tramitação cobra a conferência da votação remarcada para 21/12/2026.
- Preparação derivada com data de revisão, responsável sugerido e prova
  exportável em CSV e JSON com trilha encadeada.
- Isolamento multi-tenant e papéis provados por teste HTTP adversarial
  no CI, com empresa fictícia na demonstração e sem dado real.
- Acessível por teclado, com foco visível e movimento reduzido.

## Passada ESP-01 a ESP-07 de 2026-12-23, produto (ESP-01)

Arvore de oportunidade e solucao (OST, Teresa Torres): resultado ligado a North Star, mapa desenhado com setor, uso, cenario e prova exportada. Oportunidades derivadas da dor: a fiscalizacao fica com autoridades setoriais sem mapa por setor; preparar para o orgao errado gasta o orcamento; manchete nao diz o que preparar. Solucoes comparadas: mapa do fiscalizador provavel por setor e uso com cenario e preparacao derivada (adotada); lista generica de obrigacoes da LGPD (descartada, nao responde quem fiscaliza); espera ate virar lei (descartada, preparacao leva meses). Teste de suposicao: desenhar o mapa de um setor e exportar a prova; hipotese de aceite: o mapa nomeia fiscalizador provavel, cenario e preparacao sem afirmar lei vigente, a medir com quem usa.

Classificacao de Kano (Kano e outros, 1984), hipotese sem amostra coletada e sem coeficiente inventado, a validar com quem usa. Obrigatoria incompleta reprova o lancamento; indiferente e reversa nao entram sem justificativa registrada.

| Funcionalidade | Classe de Kano |
|---|---|
| Fiscalizador provavel com fonte e data | Obrigatória |
| Aviso de que ainda nao e lei sempre visivel | Obrigatória |
| Isolamento entre tenants provado | Obrigatória |
| Tres cenarios de tramitacao com preparacao derivada | Desempenho |
| Exportacao CSV e JSON com trilha encadeada | Desempenho |
| Alerta de tramitacao com data de conferencia | Atrativa |
| Prontidao derivada das tarefas | Atrativa |
| Painel de vaidade sem preparacao | Indiferente |
| Afirmar fiscalizador confirmado sem fonte | Reversa |

Priorizacao por custo de atraso dividido pela duracao (CD3, Reinertsen): fila ordenada pela razao entre custo de atrasar e duracao ate resultado utilizavel. Sem medicao de custo por semana neste repositorio, nenhum numero e inventado; a ordem abaixo declara o motivo do custo e a classe de duracao, e vira numero quando houver base medida.

| Ordem | Item | Custo de atrasar | Duracao |
|---|---|---|---|
| 1 | Frescor da tramitacao e da fonte | cenario velho prepara para o orgao errado | curta |
| 2 | Novos setores no mapa | cada setor destrava um segmento regulado | media |
| 3 | Integracao de alerta por e-mail | amplia o aviso sem mudar o mapa | media |
