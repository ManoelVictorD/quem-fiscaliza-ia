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

## ESP-01 Produto: práticas vigentes (passada de 27/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros. As oito práticas desta passada: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star, Kano, CD3, pré-mortem, mapeamento de suposições, mapa de impacto e teste de porta falsa.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

| Toggle | Tipo | Dono | Remoção | Teste nos dois estados |
|---|---|---|---|---|
| token de API por ambiente para exigir autorização | permissão | mantenedor | remover se a autenticação da borda virar o caminho único documentado | com token exigido e sem token, o isolamento por empresa se mantém |
| purga de tarefas só para papel admin | ops | mantenedor | sem remoção, é trava de papel revisada a cada mudança de permissão | admin purga e operador recebe recusa, conferidos |

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): mapas desenhados com setor, uso de IA Aplicada, cenário de tramitação e prova exportada, sem autoridade inventada e sem afirmar lei vigente. Definição registrada sem telemetria coletada hoje; métrica como hipótese e instrumentação futura local, sem inventar dado.

Oportunidades a partir da dor real:
- fiscalização setorial sem mapa por setor deixa a empresa sem saber a quem responde
- preparar adequação para o órgão errado custa redesenho e prazo
- manchete de tramitação não diz o que preparar em cada cenário
- autoridade não nomeada na fonte pode ser inventada na conversa interna

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| mapa do fiscalizador provável por setor e uso, com três cenários e preparação derivada | adotada | responde quem provavelmente fiscaliza e o que preparar, sem afirmar lei |
| lista genérica de obrigações da LGPD | descartada | não responde quem fiscaliza o uso de IA Aplicada |
| esperar virar lei para preparar | descartada | preparação leva meses e o prazo de adaptação corre |

Hipótese e teste de suposição com limiar antes de construir: mapa com cenário e preparação ordenada por data de revisão faz o DPO preparar para o fiscalizador provável sem gastar com o órgão errado. Teste: setor e uso de exemplo; limiar hipotético de nomear fiscalizador provável, cenário e próxima revisão sem afirmar lei vigente. Sem amostra coletada.

### Kano (hipótese, sem amostra)

Classificação hipotética com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| autoridade sem nome na fonte entra como a confirmar | obrigatória | fiscalizador inventado é o erro central |
| aviso de que ainda não é lei sempre visível | obrigatória | preparação lida como obrigação vigente engana a empresa |
| isolamento entre empresas provado, acesso cruzado responde 404 | desempenho | dado de uma empresa na tela de outra quebra o produto |
| três cenários de tramitação lado a lado | desempenho | quanto mais cenário claro, menos aposta num texto só |
| prova exportável em CSV e JSON com trilha encadeada | atrativa | facilita mostrar a preparação para a diretoria |
| alerta de tramitação com data de conferência | atrativa | cobra a revisão quando a votação passa |
| painel de vaidade sem preparação derivada | indiferente | ajuda pouco; mantido só com custo baixo |
| tema visual da cartografia | indiferente | não decide o fiscalizador; justificativa registrada |
| afirmar fiscalizador confirmado sem fonte | reversa | certeza inventada; recusado |
| vender adequação garantida ao texto final | reversa | promessa sobre lei que não existe; recusada |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa própria deste repo, sem dado financeiro medido. Duração até resultado utilizável em semanas, também estimada. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão. Recalcular quando escopo ou prazo mudar.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas, estimativa) | CD3 |
|---|---:|---:|---:|
| conferência da tramitação com fonte oficial e cenário atualizado | 15 | 1,5 | 10 |
| setor regulado novo no mapa com autoridade a confirmar | 9 | 2 | 4,5 |
| alerta de revisão por responsável da tarefa | 7 | 2 | 3,5 |
| comparação de preparação entre dois cenários | 8 | 2,5 | 3,2 |
| resumo de prontidão para a diretoria sem dado de tarefa | 5 | 2 | 2,5 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas escritas antes da discussão, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono da mitigação:

- Causa: substitutivo muda e o mapa prepara para o desenho velho. Resposta: sinal precoce: validade de revisão e script de frescor reprovando; dono: mantenedor.
- Causa: empresa lê preparação como obrigação vigente. Resposta: mitigação: aviso de que ainda não é lei em tela e na prova exportada; dono: mantenedor.
- Causa: tenant enxerga tarefa de outra empresa. Resposta: mitigação: isolamento no servidor com teste HTTP adversarial; dono: mantenedor.
- Causa: tarefa sem responsável vence em silêncio. Resposta: sinal precoce: alerta de vencida, vencendo em 7 dias e sem responsável; dono: mantenedor.
- Causa: CSV exportado vira fórmula executável na planilha. Resposta: mitigação: neutralização de fórmula na exportação; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro pelo teste mais barato registrado; opinião sem observação conta como ausência de evidência. Decisão de perseverar, pivotar ou encerrar registrada com o resultado do teste.

| Suposição | Tipo | Importância | Evidência | Teste mais barato do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| DPO quer o fiscalizador provável antes do texto final | desejabilidade | alta | baixa | mapa de setor de exemplo desenhado sem ajuda | perseverar se nomear o próximo passo; pivotar a entrada se travar |
| cenário lado a lado evita apostar num desfecho só | desejabilidade | alta | baixa | observar a preparação escolhida entre os cenários | perseverar; reescrever o cenário que confundir |
| recorte datado acompanha a tramitação com revisão curta | factibilidade | alta | média | conferir um marco contra a fonte e medir o esforço | perseverar se o ciclo for curto; simplificar o recorte se travar |
| prova exportada basta para a diretoria | viabilidade | média | baixa | exportar mapa de exemplo e ler como diretor | perseverar; ajustar campo que faltar |
| papéis admin, operador e leitor cobrem o uso da empresa | viabilidade | média | média | tarefa criada e purgada por papel em teste | perseverar com papel; corrigir permissão que vazar |
| a confirmar é entendido como ausência de nome na fonte | desejabilidade | média | baixa | perguntar o significado após desenhar o mapa | perseverar no texto; reescrever se for lido como confirmado |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: mapas desenhados com setor, uso de IA Aplicada, cenário de tramitação e prova exportada, sem autoridade inventada e sem afirmar lei vigente.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| DPO e jurídico | preparam a empresa para o fiscalizador provável do setor | conferência da tramitação com fonte | o mapa basta para decidir a próxima revisão |
| dono de PME regulada | não gasta adequação com o órgão errado | três cenários com preparação derivada | o cenário muda a preparação de forma visível |
| responsável pela tarefa | recebe alerta de vencida e de sem responsável | alerta de revisão por responsável | o alerta é percebido a tempo |
| mantenedor | atualiza o recorte antes da validade de revisão | script de frescor com validade declarada | a validade visível dispara a conferência |

### Teste de porta falsa

Candidata ainda sem demanda provada: entrada para alerta de tramitação por e-mail do responsável. Ponto de entrada real no lugar onde a necessidade aparece, sugerindo disponibilidade sem cobrar por algo inexistente. Fonte: Testing Business Ideas, seção 2.5 Fake Door.

- Hipótese declarada antes da exposição: quem desenha o mapa quer ser avisado quando a tramitação mudar.
- Limiar de decisão definido antes da exposição: limiar definido antes da exposição: construir só se os pedidos de aviso forem a maioria dos cliques na janela registrada, com expostos, cliques e pedidos anotados antes da decisão.
- Registro do resultado e retirada do artefato: registro: hipótese, limiar e contagens anotados nesta seção ao fim da janela; sem exposição feita até 27/12/2026, nenhum número é afirmado. Clique leva a aviso honesto de que ainda não existe, sem coletar e-mail de verdade nesta janela. Retirada: a porta sai ao fim da janela, construído ou não o alerta.
