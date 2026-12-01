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

## Direção decidida pelo Adrian (2026-12-01)
- Aproveitar a mecânica do hero do Lando (foto + reação ao mouse + camada revelada), trocando o tema corrida por **automação / agentes de IA / tecnologia**.
- Paleta: azul + branco, com **rastro de luz laranja** que remete à esfera de energia do Darwin (reage ao som). Um trecho do site deve trazer essa esfera.
- Hero: foto dele + nome. A imagem será refeita no GPT com o prompt abaixo.
- Sequência na rolagem: na seção de **sistemas web/sites** — câmera se aproxima e gira em torno do cenário até a tela que mostra os sites.

### Prompts da foto (GPT) — gerar as duas com o mesmo enquadramento
**A (base):** Using the attached photo of me, create a professional portrait for the hero of my personal portfolio website. Keep my face, features, hair, skin tone and expression exactly as they are; do not beautify or change my identity. Framing: head and upper chest, centered, facing the camera with the head turned very slightly (about 10°) to the left, eyes looking at the camera, calm confident half-smile. Clothing: plain dark navy crew-neck t-shirt, no logos. Lighting: soft studio key light from the front-left, subtle cool blue rim light on the right edge of the hair and shoulder, and a faint warm orange rim light on the left edge. Background: perfectly flat solid light gray (#E9EDF2), no texture, no shadows, no objects, so it can be cut out cleanly. Vertical 4:5, highest resolution, sharp focus on the eyes, photorealistic, no text, no watermark.
**B (camada revelada pelo mouse):** Using the previous image, keep the exact same framing, pose, size and position of my head and body, pixel-aligned. Turn me into a "digital twin" version: my face and shoulders rendered as a glowing holographic wireframe made of thin blue (#3B82F6) mesh lines and small nodes connected like an automation flow, with a few bright orange (#FF8A3D) energy particles and light trails flowing along the lines, like data moving through an AI agent. Keep my facial features recognizable. Same flat solid light gray background (#E9EDF2). No text, no watermark, vertical 4:5, highest resolution.

### Cena da rolagem — "A estação do Darwin" (3 imagens-chave → 2 vídeos no Flow)
Mesmo estilo nas três: escritório tecnológico à noite, tons azul-escuro e branco, luz laranja da esfera, fotorrealista, 16:9, sem texto, sem pessoas, sem marcas.
- **K1 — esfera:** extreme close-up of a floating sphere of orange energy, made of swirling light filaments and particles, pulsing like it reacts to sound, deep dark blue background with soft bokeh, cinematic, photorealistic, 16:9, no text.
- **K2 — o cenário:** wide cinematic shot of a minimalist futuristic workspace at night: a sleek modern laptop open on a dark desk at the center, two thin monitors behind it showing blurred blue dashboards and node-based automation flow diagrams, the same orange energy sphere floating just above and behind the laptop, casting warm orange light on the desk, cool blue ambient light, soft volumetric haze, photorealistic, 16:9, no people, no text, no logos.
- **K3 — a tela:** the same scene, camera now directly in front of the laptop, very close, the laptop screen filling about 80% of the frame, perfectly frontal and straight, the screen showing a clean bright white and blue website homepage (generic, unreadable), orange glow of the sphere reflecting on the edges of the screen, photorealistic, 16:9, no text.
- **Vídeo 1 (K1→K2):** the camera slowly pulls back and moves down from the close-up of the orange energy sphere, revealing the futuristic workspace with the laptop and monitors, smooth continuous dolly movement, light trails from the sphere follow the camera, no cuts.
- **Vídeo 2 (K2→K3):** the camera orbits smoothly about 90 degrees around the desk and then pushes in toward the laptop until its screen fills the frame, frontal, smooth continuous movement, no cuts, the sphere stays above the laptop glowing.
- No site: o último quadro (tela de frente) faz fusão com os prints **reais** dos sistemas em HTML (carrossel), então o conteúdo da tela gerada não importa.
