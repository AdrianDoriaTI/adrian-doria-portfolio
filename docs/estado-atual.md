# Estado atual — Adrian Doria — Portfólio

Atualizado em 2026-12-08. Resumo curto: reescrever o trecho que mudou. Detalhes e decisões antigas: `docs/historico.md`.

## Onde estamos
**v4 publicada em 2026-12-08** (merge `v3` → `main`, com ok do Adrian): https://adrian-doria-portfolio.vercel.app. Cada push na `main` publica; próximos ajustes ficam no branch `v3` e só vão ao ar quando ele pedir.

**Em avaliação (só local, sem commit):** (1) foto nova no hero (`src/assets/adrian-hero.png`), gerada pelo Adrian em IA, usada como veio; não mexer na cor, no máximo luz. (2) Painel de exemplo do hero refeito (`Hero.astro`): "Orçamento de TI 2026", Jan–Jun em R$ mil, orçado 600 x realizado 582 (−3%), março +12, Opex 402 · Capex 180; orientação da sessão Buscador de Vagas. Publicar só com o ok dele, depois de conferir no celular.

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
- Não publicar a cada detalhe; só ao fechar uma parte maior.

## Pendente
1. Ajustes finos do Adrian. Sem resposta ainda: se "o ciclo que acompanhei de ponta a ponta" é fiel; se o print de consumo do Darwin pode mostrar "Buscador de Vagas".
2. Botão "Baixar currículo" (precisa do PDF dele).
3. Resumo profissional: idiomas e "fechamento contábil" só com confirmação.
4. **Modelo 3D do Revela:** o Adrian vai escolher um melhor (o atual saiu de `E:/Projetos/Geracoes IA/3d/terno/terno-pixal3d.glb`; a cabeça não ficou correta). Print da tela inicial: capturado em modo demonstração com dados vazios.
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
