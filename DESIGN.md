# DESIGN — Adrian Doria — Portfólio

**Status:** v4 "Capa de revista" (2026-12-07), sobre a base editorial escura (v3), no branch `v3`, aguardando o ok para publicar. Referência de nível: https://pedrolcs.com. Fonte do código: `src/styles/global.css` e `src/components/`.

## Ideia central
Editorial e sóbrio, em tema escuro único: tipografia grande, grade de 12 colunas, rótulos em mono com índice (`01 — Sobre`) e muito respiro. Azul é o acento; um fio laranja (energia, ligado ao Darwin) aparece só em detalhes de movimento.

## Tokens (OKLCH, tema único)
| Token | Valor | Uso |
|---|---|---|
| `--paper` | 13.5% 0.014 255 | fundo |
| `--surface` / `--raise` | 17% / 20.5% | faixa Princípio, cartões, hover |
| `--ink` | 96.5% 0.005 240 | texto |
| `--muted` / `--faint` | 71% / 52% | texto secundário / terciário |
| `--line` | 27% 0.018 255 | bordas e divisórias |
| `--accent` | 78% 0.115 232 | azul: destaques, palavras em itálico |
| `--accent-deep` | 55% 0.14 245 | tinta da foto |
| `--spark` | 75% 0.16 52 | laranja: só fios de energia e brilho do cursor |

## Tipografia
- **Geist** (texto e títulos, peso 500, tracking negativo forte nos grandes), **Geist Mono** (rótulos, datas, metadados), **Instrument Serif itálico** (palavras de ênfase em azul: "e agora me desenvolvendo…", "à automação", "na prática", "conversar?"). Self-hosted via fontsource.
- Escala: nome `clamp(4.25rem,13vw,11.5rem)`; H2 `clamp(2.4rem,6vw,4.75rem)`; nome de projeto `clamp(2.2rem,5.5vw,4.5rem)`; contato `clamp(3.5rem,12vw,10rem)`.

## Estrutura
Header → Hero → 01 Sobre → 02 Financeiro (ciclo da requisição ao relatório) → 03 Experiência → 04 Conhecimentos → Princípio → 05 Projetos (abertura, **Darwin**, **Revela**, grade "Sistemas e sites no ar") → 06 Contato.
- **Hero (capa de revista):** "ADRIAN" gigante atrás, foto de estúdio recortada (`adrian-hero.png`), "Doria" em serifa itálica azul na frente; texto e botões à esquerda; dois cartões de vidro e disponibilidade à direita; faixa de ferramentas na base.
- **Darwin:** identidade própria (preto quente + laranja), esfera 3D portada do app real, 4 passos que mudam o estado dela, telas reais.
- **Revela:** abre pela interface (tela inicial com os fluxos); o 3D vem depois como "novidade", com o modelo girável (`public/modelos/personagem.glb`) e a imagem de entrada.
- **Sobrenome do hero:** Playfair Display 900 itálico. **Surgimento ao rolar:** `[data-reveal]` sobe de baixo; títulos `h2` sobem palavra a palavra.
- Projetos no formato problema → solução.

## Movimento
- Hero: letras sobem, foto entra de baixo, "Doria" se escreve; camadas se deslocam com o mouse (profundidade) e o nome sobe devagar na rolagem.
- Financeiro: no desktop a seção fica presa e as etapas correm na horizontal, com a linha preenchendo; no celular, linha vertical.
- Experiência: linha do tempo que preenche. Sobre e Princípio acendem palavra por palavra. Projetos: paralaxe e inclinação.
- 3D (three.js) baixado só quando a seção se aproxima e desenhado só quando visível.
- `prefers-reduced-motion`: tudo estático e visível.

## Evitado (de propósito)
Barras de % de habilidade, gradiente roxo/azul, texto em gradiente, emoji, selo com brilho acima do título, três cartões iguais com ícone em bolinha, conteúdo repetido (a faixa de ferramentas no hero é repetição aceita pelo Adrian).
