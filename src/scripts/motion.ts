// Movimento do site, em um só lugar. Tudo é opcional: sem JS ou com movimento reduzido, o conteúdo já está visível.
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Textos soltos que também surgem de baixo ao rolar
document.querySelectorAll<HTMLElement>('.passo > *, #conhecimentos details, a.group[href*="github"]').forEach((el, i) => {
  el.dataset.reveal = '';
  el.style.setProperty('--d', String(i % 4));
});

// Títulos: separa em palavras para cada uma subir em sequência
if (!reduz) {
  document.querySelectorAll<HTMLElement>('h2[data-reveal]').forEach((titulo) => {
    let i = 0;
    const nos = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
    const textos: Text[] = [];
    while (nos.nextNode()) textos.push(nos.currentNode as Text);
    for (const texto of textos) {
      const pedacos = texto.data.split(/(\s+)/).map((p) => {
        if (!p.trim()) return p;
        const mascara = document.createElement('span');
        const palavra = document.createElement('span');
        mascara.className = 'pal';
        mascara.style.setProperty('--i', String(i++));
        palavra.textContent = p;
        mascara.append(palavra);
        return mascara;
      });
      texto.replaceWith(...pedacos);
    }
    titulo.dataset.reveal = 'palavras';
  });
}

// Revelar ao entrar na tela ([data-reveal] ganha .is-in)
const revelar = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      revelar.unobserve(e.target);
    }
  },
  { rootMargin: '0px 0px -10% 0px' },
);
document.querySelectorAll('[data-reveal]').forEach((el) => revelar.observe(el));

// Números que contam até o valor, uma vez
const contar = (el: HTMLElement) => {
  const alvo = Number(el.dataset.count);
  const inicio = performance.now();
  const dur = 1200;
  const passo = (t: number) => {
    const p = Math.min((t - inicio) / dur, 1);
    el.textContent = String(Math.round(alvo * (1 - Math.pow(1 - p, 4))));
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
};
if (!reduz) {
  const contadores = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        contar(e.target as HTMLElement);
        contadores.unobserve(e.target);
      }
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    el.textContent = '0';
    contadores.observe(el);
  });
}

// Paralaxe leve: [data-parallax="0.08"] desloca na rolagem, proporcional à distância do centro da tela
const amplo = matchMedia('(min-width: 768px)').matches;
if (!reduz && amplo) {
  const itens = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
  let agendado = false;
  const atualizar = () => {
    agendado = false;
    const meio = innerHeight / 2;
    for (const el of itens) {
      const r = el.parentElement!.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) continue;
      const d = r.top + r.height / 2 - meio;
      el.style.setProperty('--py', `${(-d * Number(el.dataset.parallax)).toFixed(1)}px`);
    }
  };
  addEventListener('scroll', () => {
    if (!agendado) { agendado = true; requestAnimationFrame(atualizar); }
  }, { passive: true });
  atualizar();
}

// Inclinação sutil sob o mouse ([data-tilt]), só com mouse de verdade
if (!reduz && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

// Fluxo de conhecimentos: o fio começa a correr quando a seção aparece
const fluxos = new IntersectionObserver((entries) => {
  for (const e of entries) e.target.classList.toggle('is-run', e.isIntersecting);
}, { threshold: 0.15 });
document.querySelectorAll('[data-flow]').forEach((el) => fluxos.observe(el));

// Texto que acende palavra por palavra conforme a rolagem ([data-acende] > span)
const blocos = [...document.querySelectorAll<HTMLElement>('[data-acende]')].map((el) => ({ el, palavras: [...el.querySelectorAll('span')] }));
if (blocos.length) {
  if (reduz) {
    blocos.forEach((b) => b.palavras.forEach((s) => s.classList.add('on')));
  } else {
    let pendente = false;
    const acender = () => {
      pendente = false;
      for (const { el, palavras } of blocos) {
        const r = el.getBoundingClientRect();
        const p = Math.min(Math.max((innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3), 0), 1);
        const n = Math.round(p * palavras.length);
        palavras.forEach((s, i) => s.classList.toggle('on', i < n));
      }
    };
    addEventListener('scroll', () => { if (!pendente) { pendente = true; requestAnimationFrame(acender); } }, { passive: true });
    acender();
  }
}

// Progresso de rolagem ([data-progresso]): define --p (0 a 1) e acende as etapas já alcançadas.
// Com o valor "fixo" e o primeiro filho preso (sticky), o progresso é o da rolagem presa.
const trechos = [...document.querySelectorAll<HTMLElement>('[data-progresso]')].map((el) => ({ el, itens: [...el.querySelectorAll<HTMLElement>('.etapa')] }));
if (trechos.length) {
  const limitar = (v: number) => Math.min(Math.max(v, 0), 1);
  let marcado = false;
  const medir = () => {
    marcado = false;
    for (const { el, itens } of trechos) {
      const r = el.getBoundingClientRect();
      const preso = el.dataset.progresso === 'fixo' && getComputedStyle(el.firstElementChild!).position === 'sticky';
      const p = reduz ? 1 : preso ? limitar((-r.top / (r.height - innerHeight) - 0.06) / 0.86) : limitar((innerHeight * 0.7 - r.top) / r.height);
      el.style.setProperty('--p', p.toFixed(4));
      itens.forEach((it, i) => it.classList.toggle('on', reduz || (preso ? i <= p * (itens.length - 1) + 0.35 : it.getBoundingClientRect().top < innerHeight * 0.7)));
    }
  };
  addEventListener('scroll', () => { if (!marcado) { marcado = true; requestAnimationFrame(medir); } }, { passive: true });
  addEventListener('resize', medir);
  medir();
}
