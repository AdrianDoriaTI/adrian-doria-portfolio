# Plano — hero interativo + transição cinematográfica na rolagem

Status: **planejado, aguardando decisões do Adrian** (seção "Decisões"). Origem: 2 vídeos de referência analisados em 2026-12-01 (hero do site do Lando Norris; landing de helicóptero com sequência de quadros). As referências são só estudo: nada de copiar layout, capacete, cores ou textos; o site mantém a identidade do `DESIGN.md`.

## Objetivo
Dar ao portfólio um primeiro impacto memorável sem perder clareza nem desempenho: o visitante vê o Adrian, interage com o mouse e, ao rolar, "entra" no trabalho dele (automação + financeiro).

## 1. Hero interativo (referência: vídeo 1)
- Foto do Adrian **recortada sem fundo** sobre o fundo do site, com textura sutil (linhas de fluxo/grade em vez das topográficas da referência).
- Reação ao cursor: leve rotação 3D/parallax da foto (CSS `transform` via `motion.ts`, já existe `data-tilt`) e uma **camada revelada por máscara** que segue o mouse: em vez de capacete, um "raio X" temático (ex.: a mesma foto com nós de fluxo n8n / linhas de planilha), revelado em faixas.
- Loader de entrada curto (≤1,2 s, nunca bloqueia o conteúdo se demorar).
- Sem three.js na 1ª versão: máscara em CSS/canvas 2D. Three.js só se a versão 2D não bastar (decisão registrada antes).
- Celular: sem cursor → animação automática suave ou giroscópio desligado; só parallax leve.

## 2. Transição na rolagem (referência: vídeo 2)
- Bloco logo após o hero: `<canvas>` fixo que desenha o quadro N conforme a rolagem (contêiner de ~300vh), texto por cima com overlay escurecido.
- Cena proposta: a câmera sai do hero e entra num "ambiente de trabalho" (mesa/tela com dashboard e fluxo de automação) e termina na seção Projetos.
- Quadros: 2 vídeos curtos gerados por IA (último quadro do 1º = primeiro do 2º) → 100–150 quadros WebP (~1280px desktop, ~720px e metade dos quadros no celular), pré-carregados com o primeiro quadro como capa.
- Técnica: GSAP + ScrollTrigger (dependência nova, justificar em `docs/arquitetura.md`) ou `scroll` nativo com `requestAnimationFrame` se der conta.

## Requisitos transversais
- `prefers-reduced-motion`: sem máscara/rotação; sequência vira imagem estática.
- Peso: quadros carregados só quando o bloco se aproxima; meta de LCP do hero mantida.
- Validar 375 / 768 / 1440 + `/sf:validar` e `/sf:revisar` antes de publicar.
- Refazer o print `src/assets/projetos/portfolio.png` depois.

## Decisões do Adrian (pendentes)
1. **Foto:** a atual (`src/assets/adrian-doria.png`, 725×795, com fundo) é pequena para o efeito. Mandar uma foto em alta (ideal ≥1500 px de altura, luz uniforme); eu recorto.
2. **Cena da rolagem:** aprovar "ambiente de trabalho com dashboard + fluxo" ou propor outra. Quem gera os vídeos (ele no Flow/Gemini, ou eu preparo os prompts e as imagens-base).
3. **Skill externa Reanimate:** recomendação é **não instalar** (não vamos clonar o original; o efeito é feito sob medida).
4. **Ordem:** fazer o hero primeiro (não depende dos vídeos) e a sequência depois.

## Etapas
1. Decisões acima → 2. hero (foto + máscara + loader) → validar → 3. prompts/imagens-base da cena → vídeos → quadros → 4. bloco de rolagem → 5. validar, revisar, publicar.
