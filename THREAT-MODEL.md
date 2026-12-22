# Modelo de ameaças

## Ativos
Mapa de fiscalizador, frentes de preparação, tarefas, responsáveis e
trilha de prova de cada tenant. O ativo mais sensível é a confiança no
mapa: apresentar desenho de substitutivo como lei vigente induz a empresa
a preparar a adequação errada.

## Fronteiras de confiança
Navegador para servidor; tenant para tenant; entrada do usuário para CSV e
para a interface; notícia de tramitação externa para a semente de dados.

## Ameaças e controles
- Acesso cruzado entre tenants: todo registro vive dentro do tenant e a
  busca é feita só nele; tarefa de outro tenant responde 404 (teste
  adversarial). Demonstração pública usa empresa fictícia, sem dado real.
- Escrita sem papel: leitor recebe 403 em qualquer escrita; purga só admin.
- Injeção na interface: sem `innerHTML`; texto entra por `textContent`.
- Fórmula em CSV: célula começando com `=`, `+`, `-` ou `@` ganha apóstrofo.
- Abuso de recurso: corpo limitado a 64 KB e 240 requisições por minuto por
  tenant; JSON inválido responde 400 sem vazar pilha.
- Travessia de caminho: caminho normalizado precisa ficar dentro da raiz.
- Adulteração da trilha: encadeamento por SHA-256 no servidor e verificação
  de integridade no domínio; alteração quebra a cadeia.
- Fiscalizador inventado: autoridade que a fonte não nomeia fica marcada
  como a confirmar e nunca vira confirmada; teste de domínio e fuzz cobrem
  a invariante, e o aviso de que o substitutivo ainda não é lei aparece na
  interface, no mapa exportado e neste documento.
- Fonte vencida: validade de revisão até 20/03/2027 com script de frescor
  que falha ao vencer; alerta de tramitação cobra a conferência do
  resultado da votação remarcada para 21/12/2026.
- Segredo em código: nenhum segredo no repositório; token opcional só por
  variável de ambiente, comparado em tempo constante.

## Cobertura por catalogo (A57-A64)

- A57 catalogo autoritativo vivo: ameacas mapeadas por ativo e fronteira
  neste documento, revisadas quando a tramitacao muda de recorte.
- A58 ASVS por risco: validacao campo a campo no servidor, papeis
  admin, operador e leitor, isolamento provado por HTTP adversarial.
- A59 IA e agente: sem modelo nem agente no produto; o tema e a
  fiscalizacao de IA Aplicada de terceiros, nunca instrucao executada.
- A60 KEV e inventario: Dependabot npm e github-actions com cooldown,
  Trivy, Socket e auditoria npm no CI a cada push.
- A61 SLSA e proveniencia: SBOM CycloneDX como artefato, Actions
  pinadas por SHA e conferidas em actions.lock.
- A62 superficies: web e servidor Node proprios; desktop, IoT e mobile
  nativo nao existem neste produto, PWA cobre o celular.
- A63 humano: CODEOWNERS nos workflows e pastas de agente, pre-commit
  de segredo e revisao do dono em mudanca de superficie de seguranca.
- A64 deteccao e resposta: canario A49 plantado, trilha encadeada por
  hash, uptime horario do Pages e plano em docs/INCIDENT-RESPONSE.md.

## Fora de escopo declarado
Autenticação de produção (OIDC na borda), persistência durável e envio de
alertas por e-mail são integrações do ambiente de implantação, documentadas
em `docs/ARQUITETURA.md`, não promessas desta demonstração.

Canário A49 de detecção plantado neste documento: https://canarytokens.com/images/feedback/ub5du0b2hjrrygsby0nn4idrg/contact.php
