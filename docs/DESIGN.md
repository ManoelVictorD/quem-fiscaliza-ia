# Design

## Identidade
Cartografia de jurisdição: fundo osso pontilhado como papel de mapa,
cabeçalho vinho escuro com borda de cobre, cartões de jurisdição com
filete superior por órgão e bússola de cenários à esquerda. Tipografia
Palatino e Georgia no display, sans do sistema no corpo e mono em
coordenadas e selos. Nada de paleta Armadaine, nada da ata do
projeto irmão, nada de card genérico recolordido: a estrutura é um mapa
com cenário trocável, três jurisdições lado a lado e tabela de
preparação, diferente do trilho de linha do tempo do modelo.

## Referências consideradas (20/12/2026)
Henry Desroches, Ines Cherif, Bruno Arizio, Luis Bizarro, David Heckhoff,
ITom, Naresh Khatri e Jay Perry como repertório de identidade editorial e
de mapa; GSAP ScrollTrigger, Lenis, Three.js e OGL avaliados e rejeitados
para esta superfície: o mapa precisa de leitura densa, troca de cenário
imediata e impressão limpa, e movimento pesado atrapalharia a conferência.
Movimento adotado: transição curta de estado e rolagem suave, respeitando
movimento reduzido. Skills oil-ui, superdesign-skill, ui-craft e
designtaste consultadas como repertório; a regra interna manda. Sem
licença de código de terceiros: nenhuma biblioteca de interface foi
copiada; fontes são do sistema, sem download.

## Stack justificada
HTML, CSS e JavaScript puros com módulos, comparados a Astro e Vite: o
produto é um mapa interativo de uma página com servidor Node próprio;
build framework adicionaria dependência e peso sem ganho de leitura, e o
orçamento de performance medido fica muito abaixo do teto. A escolha é
registrada aqui como decisão, não como teto criativo: se a superfície
crescer para múltiplas rotas públicas, migrar para Astro mantendo tokens
e estrutura de mapa.

## Responsividade e alinhamento
Matriz de larguras 320, 390, 430, 768, 1024, 1280, 1440 e 1920 px, mais
paisagem de celular e tablet e zoom de 200%. Tabela rola dentro do
próprio contêiner, sem rolagem horizontal da página. Alvos de toque de
pelo menos 44 px, foco visível, contraste AA nas combinações de texto e
estados de carregamento, vazio, erro, sucesso, desabilitado, hover, foco
e ativo definidos no CSS e nos textos de estado.

## Orçamento de performance
JavaScript inicial até 200 KB gzip, CSS até 50 KB gzip, sem fonte baixada
e sem imagem principal pesada. Medição executável em
`scripts/perf-budget.mjs`. Metas de campo: LCP até 2,5 s, CLS até 0,1 e
INP até 200 ms em celular intermediário. Degrada sem JavaScript mostrando
a estrutura, o aviso de que ainda não é lei e a fonte; sem WebGL porque a
superfície não usa WebGL.

## QA visual
Gate `scripts/qa-visual.mjs` roda no CI a cada push: matriz de 320, 390,
430, 768, 1024, 1280, 1440 e 1920 px, paisagem de celular (844x390) e de
tablet (1024x768), zoom de 200%, rolagem até o fim, zero rolagem
horizontal, alvo de toque de pelo menos 44x44 px, console silencioso e
axe sem violação crítica ou séria em cada largura, com capturas
publicadas como artefato e baselines desktop, tablet e celular em
`tests/visual-baselines/`.

## Detector de semelhança (22/12/2026)
`design_semelhanca_arquetipo.py --irmaos` contra o modelo e irmãos do
lote anterior: quem-fiscaliza-ia x modelo do lote anterior 0,59 (faixa de
alerta, abaixo de 0,70, com diferenciação provada: cabeçalho vinho de
mapa contra masthead creme, bússola de cenários com rádio contra trilho
de linha do tempo, três jurisdições lado a lado contra blocos numerados,
Palatino contra Georgia, fundo pontilhado de mapa contra linhas de
caderno), x alto-risco-ou-nao 0,37 e x memoria-sem-chave 0,48.
Varredura de sinais de padrão de IA em index.html e README.md sem
reprovação. Descritor versionado em `docs/interface-descritor.json`.

## Passada ESP-01 a ESP-07 de 2026-12-23, UX e front (ESP-03 e ESP-04)

Mapa de jornada (Gibbons, Nielsen Norman Group): ator, dono de PME, juridico ou DPO de setor regulado. Fases: informar setor e uso; ver o fiscalizador provavel; trocar o cenario; gerar tarefas de preparacao; exportar a prova. Pontos de dor e oportunidade: dor maior na incerteza do cenario; alivio ao ver o que muda na preparacao em cada cenario, com fonte. Sem evidencia inventada: jornada desenhada do fluxo real do produto, a validar com quem usa.

Percurso cognitivo (Nielsen Norman Group) da tarefa principal, desenhar o mapa do proprio setor e gerar a preparacao, com as quatro perguntas em cada passo: a pessoa tenta alcancar o efeito certo; percebe que a acao esta disponivel; associa a acao ao efeito; entende o retorno e sabe que avancou. Falha em qualquer pergunta reprova o passo e corrige antes de fechar o fluxo; o fluxo atual responde as quatro com rotulo em pt-BR, alvo de toque e retorno de estado visivel, conferido contra a interface existente nesta passada.

Divulgacao progressiva em dois niveis: o mapa mostra fiscalizador, cenario e preparacao; fonte completa e trilha abrem sob demanda. Sobreposicao nao modal: nao ha menu ou dica flutuante; quando houver, Popover API nativa com popovertarget e Escape, com alternativa em fluxo. Card sorting e tree testing: N/A sem navegacao profunda a fechar, a pagina e um mapa com secoes nomeadas.

Camadas de cascata CSS (MDN): ordem de camadas declarada uma unica vez na folha de entrada e regra de projeto dentro de camada nomeada, aplicado nesta passada; estilo fora de camada so com justificativa registrada aqui, e nao ha CSS de terceiro nesta interface. View Transitions e bfcache: progressive enhancement sem quebrar o fluxo, nenhum dos dois e requisito da tarefa principal; pagina estatica ou de uma tela nao ganha transicao que esconda estado.
