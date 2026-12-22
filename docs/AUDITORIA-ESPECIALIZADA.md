# Auditoria especializada do Quem Fiscaliza a IA

Conferencia de 22/12/2026, item a item, no nascimento do repositorio:
cada veredito abaixo traz a evidencia executavel ou o artefato
conferivel deste repositorio. A cadeia referencia, decisao e evidencia
e a matriz de cobertura fecham o documento: nenhum item contemplado
ficou de fora.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 design e personalidade | PASSA | identidade de cartografia de jurisdicao com tokens em `src/styles.css` (osso `#f4ece2`, vinho `#2b1220`, cobre `#a65a2e`, musgo `#3f6b4f`), estrutura de mapa com bussola de cenarios e tres jurisdicoes, diferenciacao registrada em `docs/DESIGN.md` e descritor em `docs/interface-descritor.json` |
| AUD-02 layout visual | PASSA | gate de matriz de 10 larguras em `scripts/qa-visual.mjs` com capturas olhadas no nascimento, rubrica de overflow zero, sobreposicao zero e corte zero largura a largura |
| AUD-03 UX e navegacao | PASSA | percurso exercido no QA visual: desenhar mapa, trocar cenario, criar tarefa, estados carregando, vazio e erro com recuperacao, foco visivel e alvos de toque de 44 px medidos |
| AUD-04 acessibilidade e performance | PASSA | axe com 0 violacoes criticas ou serias em cada largura da matriz, contraste AA nos tokens e budget medido em `scripts/perf-budget.mjs` |
| AUD-05 front-end e codigo | PASSA | console silencioso com escuta de console e pageerror no QA visual, `src/main.js` sem innerHTML dinamico, lint e typecheck de contratos executaveis no CI |
| AUD-06 back-end e seguranca | PASSA | servidor Node em `src/server.mjs` com isolamento multi-tenant provado (cruzado 404, leitor 403, duplicada 409), validacao no servidor, corpo limitado a 64 KB, token comparado em tempo constante e suite adversaria em `tests/servidor.test.js` |
| AUD-07 full-stack e contratos | PASSA | mesmo nucleo puro `src/lib/fiscalizacao.js` na interface e no servidor, contrato em `docs/API.md` reconciliado com o codigo em `tests/rede-inventario.test.js` |
| AUD-08 arsenal aplicado | PASSA | cadeia referencia, decisao e evidencia abaixo com OWASP ASVS, WCAG 2.2 AA, hardening de GitHub Actions e catalogo A57 a A64 aplicados em codigo, workflow e teste |
| AUD-09 revisao cetica | PASSA | refutacao tentada item a item: autoridade sem nome na fonte nunca confirmada (teste e fuzz), aviso de ainda nao e lei na tela e no mapa exportado, limites honestos no README |

## Matriz de cobertura do estudo aplicado

Referencia, decisao e evidencia, com o estado de cada item contemplado
no nascimento.

| Referencia | Decisao | Evidencia | Estado |
|---|---|---|---|
| OWASP ASVS, validacao e isolamento | validar no servidor e isolar por tenant | `src/server.mjs`, `tests/servidor.test.js` | contemplado |
| WCAG 2.2 AA e axe | gate visual com axe em 10 larguras | `scripts/qa-visual.mjs` | contemplado |
| Hardening de GitHub Actions | SHA pinning, actions.lock, permissoes minimas | `.github/workflows/actions.lock` | contemplado |
| TruffleHog A42 e Socket A47 | segundo motor de segredo e firewall de instalacao | `secret-scan.yml`, job socket no `ci.yml` | contemplado |
| Dependency review A16 e uptime A28 | PR bloqueado em HIGH e health-check horario | job no `ci.yml`, `uptime.yml` | contemplado |
| Pre-commit A45 e CODEOWNERS A70 | segredo barrado no teclado, dono nos workflows | `.pre-commit-config.yaml`, `.github/CODEOWNERS` | contemplado |
| Coverage com threshold e mutacao com break | ratchet medido e break 100% agendado | `package.json`, `mutacao.yml` | contemplado |
| Falha de rede e API sombra A132 | injecao repetivel e inventario reconciliado | `tests/rede-inventario.test.js` | contemplado |
| Catalogo A57 a A64 | matriz viva no modelo de ameacas | `THREAT-MODEL.md` | contemplado |
| Honestidade de fonte | ainda nao e lei e autoridade a confirmar como invariante | `tests/fiscalizacao.test.js`, `scripts/fuzz.mjs` | contemplado |

## 2026-12-22: AUD-04 CLS corrigido (auditoria especializada 05:30)

Reprovacao: CLS acima de 0,1 servindo o snapshot local sem
interceptacao: mobile 390 CLS 0,135 (SECTION.fonte) e, na remedicao
da correcao, 1024 CLS 0,144 e 1920 CLS 0,025. Causa: bussola de
cenarios, alertas de tramitacao, opcoes dos selects, mapa, tabela de
preparacao, resumo e trilha nasciam vazios no HTML e so o JavaScript
os preenchia, empurrando a secao da fonte apos a primeira pintura.

Correcao: estado inicial pre-renderizado no `index.html` identico ao
que o `src/main.js` gera para o perfil padrao (cenarios, alertas,
opcoes, cartoes do mapa, linhas da tabela, resumo, estado e trilha;
carregando nasce oculto) e o JS limpa os selects antes de repovoar,
sem duplicar opcoes. Funcionalidade, conteudo e acessibilidade
mantidos; sem JS o conteudo inicial ja e legivel.

Evidencia: CLS local servido (Chromium headless, sem interceptacao)
antes 320/390/768/1024/1440/1920 = 0 / 0,135 / 0 / 0,144 / 0 / 0,025;
depois = 0 em todas as seis larguras, overflowX 0, console sem erro
e axe sem violacao critica ou seria em todas. Regressao nomeada
`cls-fonte-deslocada` em `tests/regressao-cls-fonte-vazia.test.js`;
suite verde (21 testes), lint, design-lint, perf-budget,
format-check e typecheck verdes.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-04 acessibilidade e performance | PASSA apos correcao | CLS 0 nas larguras 320, 390, 768, 1024, 1440 e 1920 medido local servido em 2026-12-22, axe sem critica ou seria, regressao `cls-fonte-deslocada` na suite |
