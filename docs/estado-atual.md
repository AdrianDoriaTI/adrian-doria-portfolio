# Estado atual — Adrian Doria — Portfólio

Atualizado em 2026-12-12. Resumo curto: reescrever o trecho que mudou. Detalhes e decisões antigas: `docs/historico.md`.

## Onde estamos
**v4 publicada** (última publicação em 2026-12-12: 3D só com o colete, giro lento e rotação vertical completa): https://adrian-doria-portfolio.vercel.app. Cada push na `main` publica; próximos ajustes ficam no branch `v3` e só vão ao ar quando ele pedir.

No ar: hero com a foto nova (não mexer na cor, no máximo luz), só o card de orçamento e "DORIA" em Archivo; textos revistos; texto corrido em branco (`--muted` = `--ink`, não voltar ao cinza); cards "Agenda Web Pro – SaaS" (Em produção), "Portfólio de vendas – Site", "Hamburgueria – Site" e "Imobiliária – Site". "Vamos conversar?" mantido.

Depois de instalar dependência, reiniciar o `astro dev` (senão o 3D falha com 504).

## Consolidado
- Seções e movimento: `DESIGN.md`. Textos e projetos: `src/data/perfil.ts`.
- `three` entrou como dependência (2026-12-07) para a esfera do Darwin (`src/scripts/orbe.ts`) e o visualizador 3D (`modelo.ts`). `vercel.json`: `connect-src` inclui `blob:` (texturas do modelo).
- Regras "sem cara de IA" valem: ver "Evitado" no `DESIGN.md`.
- `github/perfil/`: README do perfil + `gerar-banner.py`. Mudou texto ou print → atualizar lá e enviar ao repo `AdrianDoriaTI`.

## Regras de texto vigentes
- Financeiro e automação em pé de igualdade; nunca "saí do financeiro para a automação". Tom de portfólio (conhecimento, não "eu fazia").
- Ele não programa sozinho: "desenho a solução e uso IA para construir". Nada de linguagens/"código" nos cards; "criado com Claude Code".
- Não dizer "tempo integral"/"me dedico integralmente". Selo "Disponível para novas oportunidades".
- Empresa no singular ("numa multinacional"); não inventar dados (períodos, idiomas, transações SAP só se ele confirmar).
- Texto curto e amplo, sem detalhe interno de empresa; demos descritas como demonstrações do portfólio de vendas, nunca como site em uso.
- Não publicar a cada detalhe; só ao fechar uma parte maior.

## Próximo: interação no PC e no celular (pedido em 2026-12-08, não iniciado)
- **Celular:** rolagem move foto, nome, textos e dashboard (hoje `data-parallax` só ≥768px e o hero só reage a mouse); olho do Darwin e foto acompanham o dedo (`touchmove`, que segue durante a rolagem); 3D menor que a tela, com botão mínimo para entrar no giro e voltar à rolagem. Depois publicar.
- **Ponteiro (adiado, sem opção aprovada):** testadas A (selo por seção), B (alterna sozinho) e C (ferramentas). B foi a mais interessante, mas ainda não é o que ele quer; trazer ideias novas antes de aplicar.
- Ideias oferecidas, sem resposta: trilha lateral com símbolo que desce na rolagem; pulso no toque/clique.

## Pendente
1. Ajustes finos do Adrian. Sem resposta ainda: se o print de consumo do Darwin pode mostrar "Buscador de Vagas".
2. Botão "Baixar currículo" (precisa do PDF dele).
3. Resumo profissional: idiomas e "fechamento contábil" só com confirmação.
4. **Modelo 3D do Revela:** no ar desde 2026-12-10 só o colete (`public/modelos/colete.glb`, ~2,6 MB, simplificado no Blender a partir de `E:/Projetos/Geracoes IA/3d/colete-militar/`; a bota saiu em 2026-12-12, giro automático 0,7 e arrasto vertical liberado). Peça nova só se o Adrian pedir; capacete verde recusado.
5. Projeto que prove o lado financeiro (dashboard Capex/Opex com dados fictícios).
6. Enviar ao repo do perfil o discurso novo (Darwin, Revela 3D).
7. Ideia em espera: cubo mágico (detalhes no `docs/historico.md` / git).

## Pendências do usuário (só ele faz)
- Fixar repos no perfil; bio + Website do GitHub (ou rodar `gh auth refresh -h github.com -s user`); 2FA.
- LinkedIn com o mesmo discurso (Open to work). Domínio próprio (opcional).

## Segurança
- NÃO tornar público `meus-apps-ia` (histórico com relay real e dados de terceiros); se abrir, cópia limpa sem histórico.
- Opcional: cabeçalhos de segurança no portfólio (hoje só HSTS).

## Problemas conhecidos
- Print `src/assets/projetos/portfolio.png`: refeito na v2; refazer se o hero mudar de novo.
- `agenda-web-pro-site` é cópia: mudanças no site real não vão sozinhas.
- Repos novos não têm cópia local: `gh repo clone AdrianDoriaTI/<nome>`.
