# DESIGN — Adrian Doria — Portfólio

**Status:** v3 "Editorial escuro" (opção A escolhida pelo Adrian em 2026-12-04), em prévia no branch `v3`. Referência de nível: https://pedrolcs.com. Fonte do código: `src/styles/global.css` e `src/components/`.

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
Header fixo (vidro ao rolar; menu em tela cheia abaixo de 1024px) → Hero (nome gigante, frase, local + disponível, botões, retrato; **faixa de ferramentas em esteira na base do hero**) → 01 Sobre (texto que acende + números grandes) → 02 Conhecimentos (3 colunas Negócio → Dados → Automação ligadas por fio; itens abrem com `details`; "Estudando agora") → Princípio (frase grande que acende) → 03 Experiência (linha por empresa com período, cargo e resumo; formação e cursos) → 04 Projetos (abertura + linhas numeradas com print grande e Objetivo/Como fiz) → 05 Contato (título gigante, e-mail em linha, LinkedIn/GitHub).

## Movimento
- Hero: letras do nome sobem de dentro da linha; retrato abre de baixo para cima. Retrato monocromático azulado; **círculo segue o mouse e revela a foto colorida**, com anel laranja. Sem mouse, o círculo passeia sozinho.
- Esteira de ferramentas contínua (pausa no hover).
- Texto do Sobre e do Princípio acende palavra por palavra conforme a rolagem; números contam uma vez; fio laranja corre no fluxo e na borda do Princípio.
- Projetos: paralaxe do print dentro da moldura, inclinação sob o mouse, botão de abrir surge no hover.
- `prefers-reduced-motion`: tudo estático e visível. Código: `src/scripts/motion.ts` e scripts dos componentes.

## Evitado (de propósito)
Barras de % de habilidade, gradiente roxo/azul, texto em gradiente, emoji, selo com brilho acima do título, três cartões iguais com ícone em bolinha, conteúdo repetido (a faixa de ferramentas no hero é repetição aceita pelo Adrian).
