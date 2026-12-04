# Estado atual — Adrian Doria — Portfólio

Atualizado em 2026-12-04. Resumo curto: reescrever o trecho que mudou. Detalhes e decisões antigas: `docs/historico.md`.

## Onde estamos
**Versão 2 em teste no branch `v2`** (não publicada): prévia na Vercel em https://adrian-doria-portfolio-git-v2-adrian-6db7.vercel.app (exige login na Vercel) ou local com `astro dev`. Mudanças: os 3 textos do Sobre distribuídos (Sobre → faixa Princípio depois dos conhecimentos → abertura dos Projetos), sem faixa de ferramentas e sem a seção Experiência (o painel já mostra), selo do hero virou linha discreta, sem emoji, print do portfólio refeito (D13). **Aprovada pelo Adrian → merge de `v2` na `main` publica.**

Site publicado (versão 1, `main`) em https://adrian-doria-portfolio.vercel.app (cada push na `main` publica). Última rodada (11-10): painel em formato de dashboard, "Estudando atualmente" e ícones nos conhecimentos. GitHub é vitrine: README de perfil com banner e repositórios públicos `AdrianDoriaTI`, `revela`, `agenda-web-pro`, `agenda-web-pro-site`, `adrian-doria-portfolio`.

## Consolidado
- Seções (v1, no ar): header, hero, ferramentas, Sobre, fluxo n8n, painel, experiência, projetos, contato. Na v2: header, hero, Sobre, conhecimentos, Princípio, painel (menu "Experiência e formação"), projetos, contato (ver `docs/arquitetura.md`).
- Regras "sem cara de IA" valem (sem gradiente roxo, emoji, selo acima do título, conteúdo repetido): ver "Evitado" no `DESIGN.md`.
- Movimento: `src/scripts/motion.ts` (`data-reveal`, `data-count`, `data-parallax`, `data-tilt`). Textos: `src/data/perfil.ts`.
- `github/perfil/`: README do perfil + `gerar-banner.py`. Mudou texto ou print → atualizar lá e enviar ao repo `AdrianDoriaTI`.

## Regras de texto vigentes
- Financeiro e automação em pé de igualdade; nunca "saí do financeiro para a automação". Tom de portfólio (conhecimento, não "eu fazia").
- Ele não programa sozinho: "desenho a solução e uso IA para construir". Nada de linguagens/"código" nos cards; "criado com Claude Code".
- Não dizer "tempo integral"/"me dedico integralmente". Selo "Disponível para novas oportunidades".
- Empresa no singular ("numa multinacional"); não inventar dados (períodos, idiomas, transações SAP só se ele confirmar).
- Não publicar a cada detalhe; só ao fechar uma parte maior.

## Pendente (decisões do Adrian)
1. Seção "Administrativo e financeiro" (dashboards/Excel, dados fictícios) e reordenar a página. Precisa saber se há material real.
2. Resumo profissional: períodos, idiomas, "fechamento contábil" (só com confirmação).
3. Botão "Baixar currículo" (precisa do PDF) e og:image.
4. Faixa de ferramentas: removida na v2 (confirmar ao aprovar).
5. Enviar ao repo do perfil: `github/perfil/README.md` (alt do banner) e discurso novo do Sobre.

## Próximo passo
00. Adrian revisar a v2 (prévia acima) → ajustes → merge na `main`.
0. Hero interativo + transição cinematográfica na rolagem: plano em `docs/plano-animacao.md`, aguardando 4 decisões do Adrian (foto em alta, cena, Reanimate, ordem).
1. Projeto que prove o lado ADM/Financeiro (dashboard Capex/Opex aberto ou fluxo n8n exportável).
2. Revela: GIF/vídeo curto na vitrine. READMEs dos repos vitrine no padrão (objetivo, como funciona, como foi criado).
3. `/sf:validar` → `/sf:revisar` → aprovar `DESIGN.md`.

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
