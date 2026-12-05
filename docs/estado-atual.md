# Estado atual — Adrian Doria — Portfólio

Atualizado em 2026-12-04 (fim da sessão do redesenho v3). Resumo curto: reescrever o trecho que mudou. Detalhes e decisões antigas: `docs/historico.md`.

## Onde estamos
**v3 em andamento (branch `v3`, prévia https://adrian-doria-portfolio-git-v3-adrian-6db7.vercel.app, protegida por login da Vercel).** Redesenho completo na direção **A · Editorial escuro**, escolhida pelo Adrian em 2026-12-04 (ver `DESIGN.md`): tema escuro único, Geist + Geist Mono + Instrument Serif itálico, grade de 12 colunas, rótulos `01 — Sobre`, esteira de ferramentas no hero, texto que acende na rolagem, experiência em linhas com período, projetos em linhas grandes e contato gigante. O componente `Painel.astro` saiu e entrou o `Experiencia.astro`; os períodos agora ficam em `perfil.ts`.

Retorno do Adrian sobre a v3 (2026-12-04):
- Título dos conhecimentos: o "&" ficou feio; agora é "Onde o negócio encontra a automação". Sobre: "no financeiro de uma grande empresa" (sempre a mesma empresa, mesmo terceirizado) e o número virou "3 cargos na mesma multinacional".
- Segurança: `vercel.json` com cabeçalhos na `main` (no ar), `v2` e `v3`.
- "Feito com Claude Code" no rodapé: removido.
- **Hero reprovado como está** (foto com filtro azul e círculo revelando a cor "não é suficiente"; nome branco em fonte simples). Ele quer a foto num conceito mais interessante e o nome com posição, design, cor e fonte melhores.
- Conceito escolhido: **capa de revista** com a foto recortada. Foto sem fundo pronta em `src/assets/adrian-recorte.png` (rembg isnet; falta apagar um resto da lâmpada perto da orelha).
- Referências MotionSites aprovadas como linha: **3D Portfolio** (melhor: https://motionsites.ai/?prompt=3d-jack-portfolio-hero, saudação gigante atrás do personagem) e **Interactive Portfolio** (razoável: ?prompt=interactive-portfolio). Mais 6 opções enviadas, **aguardando a escolha dele**: living-portrait-hero, dot-portrait, particle-self, 3d-character-studio, ink-reveal, sticker-type (todas em `motionsites.ai/?prompt=<slug>`). Sugestão dada: misturar a saudação gigante + retrato que segue o cursor + janelas de dashboard flutuando.

Site publicado (versão 1, `main`) em https://adrian-doria-portfolio.vercel.app (cada push na `main` publica). A v2 (branch `v2`) foi reprovada; só a divisão dos 3 textos foi mantida.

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
4. Faixa de ferramentas: **fica no hero** (decisão do Adrian, 2026-12-04).
5. Enviar ao repo do perfil: `github/perfil/README.md` (alt do banner) e discurso novo do Sobre.
6. **Ideia em espera: cubo mágico** (2026-12-05, "não vamos fazer agora"). Um cubo 3x3 que gira as camadas e forma uma imagem por face (Finanças, IA, Automação, Web), passando de uma para outra.
   - Com scroll: seção presa na tela, cada trecho de rolagem gira para a próxima face, com o texto da área ao lado. Sugestão de lugar: a seção de conhecimentos.
   - Sem scroll: gira sozinho a cada ~4 s, pausa no hover e dá para arrastar. Cabe no hero ou ao lado do Sobre.
   - Técnica: CSS 3D + GSAP (leve, recomendado) ou Three.js (mais realista, ~150 KB a mais).
   - Tempo real: 1 a 2 h até a prévia na Vercel; a versão simples (cubo inteiro girando, sem fatias) sai em ~30 min. O que pesa: a rotação por fatias (~30–40 min), as imagens (simples, porque a grade 3x3 picota os detalhes) e os testes.
   - Ideia do Adrian a avaliar: um caminho mais simples, como vídeo do cubo gravado ou animado com prints/edição por cima, tocando no site (ou como sequência de frames no scroll).
   - Cuidados: prefers-reduced-motion mostra as imagens paradas, e o cubo é o único efeito forte da página.
   - Falta decidir: com ou sem scroll e quais 4 a 6 temas.

## Próximo passo
0. **Hero da v3:** receber a escolha da referência (lista acima) e refazer o hero como capa de revista com `adrian-recorte.png` (nome com tipografia forte e larga + "Doria" em serifa itálica azul, faixa de ferramentas embaixo). Depois validar em 375/768/1440, mostrar na prévia e só fazer merge na `main` com aprovação.
1. Projeto que prove o lado ADM/Financeiro (dashboard Capex/Opex aberto ou fluxo n8n exportável).
2. Revela: GIF/vídeo curto na vitrine. READMEs dos repos vitrine no padrão.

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
