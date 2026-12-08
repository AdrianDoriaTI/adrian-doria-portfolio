// Esfera de energia do Darwin, portada do app real (fitas de seda, fios, contorno, núcleo e olhos).
// Sem microfone: o "volume" é simulado nos estados de escuta e fala.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export type Estado = 'idle' | 'listening' | 'thinking' | 'speaking' | 'executing';

const ESTADOS = {
  idle: { vel: 0.35, def: 1.0, luz: 1.0, nucleo: 0.6, voz: 0 },
  listening: { vel: 0.5, def: 1.3, luz: 1.06, nucleo: 0.8, voz: 0.3 },
  thinking: { vel: 0.95, def: 1.25, luz: 1.15, nucleo: 1.0, voz: 0 },
  speaking: { vel: 0.6, def: 1.5, luz: 1.04, nucleo: 1.0, voz: 0.7 },
  executing: { vel: 1.4, def: 1.9, luz: 1.25, nucleo: 1.5, voz: 0 },
};

const RUIDO = `
  vec3 h3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx) * 2. - 1.; }
  float n3(vec3 p){ vec3 i = floor(p), f = fract(p), u = f*f*(3.-2.*f);
    return mix(mix(mix(dot(h3(i), f), dot(h3(i+vec3(1,0,0)), f-vec3(1,0,0)), u.x), mix(dot(h3(i+vec3(0,1,0)), f-vec3(0,1,0)), dot(h3(i+vec3(1,1,0)), f-vec3(1,1,0)), u.x), u.y),
               mix(mix(dot(h3(i+vec3(0,0,1)), f-vec3(0,0,1)), dot(h3(i+vec3(1,0,1)), f-vec3(1,0,1)), u.x), mix(dot(h3(i+vec3(0,1,1)), f-vec3(0,1,1)), dot(h3(i+vec3(1,1,1)), f-vec3(1,1,1)), u.x), u.y), u.z); }`;
const PUXA = `float lp = length(puxa); if (lp > .001) wp.xyz += puxa * pow(max(0., dot(normalize(wp.xyz), puxa / lp)), 2.5) * 1.4;`;

const fitaVert = `
  uniform float t, tr, def, ondas, largura, seed, torcao, curva, curva2, raio, ondaVoz, grave; uniform vec3 puxa;
  varying vec3 vN, vV, vW; varying vec2 vUv;
  ${RUIDO}
  float larguraEm(float a){ return largura * (.45 + .55 * (.5 + .5 * sin(a * 2. + seed * 1.7 + t * .23))) * (.7 + .3 * sin(a * 3. + seed)); }
  vec3 ponto(float u, float v){
    float a = u * 6.28318;
    float lat = curva * sin(a * 2. + seed * 2.3 + t * .31) + curva2 * sin(a * ondas + seed - t * .19);
    float lo = a + .25 * sin(a * 2. + t * .17 + seed);
    float w = larguraEm(a), la = lat + v * w;
    lo += v * w * torcao * cos(a * 2. + seed);
    vec3 p = vec3(cos(la) * cos(lo), sin(la), cos(la) * sin(lo));
    float n = n3(p * 1.6 + vec3(t * .21, seed * 3.1, -t * .16)) + .5 * n3(p * 3.2 - vec3(t * .3));
    float voz = ondaVoz * sin(a * 7. - tr * 9. + seed * 3.) * (.6 + .4 * sin(v * 3. + tr * 4.));
    return p * raio * (1. + n * def + voz * .04 + grave);
  }
  void main(){
    float u = uv.x, v = uv.y * 2. - 1.;
    vec3 p = ponto(u, v), du = ponto(u + .0015, v) - p, dv = ponto(u, v + .02) - p;
    vec4 wp = modelMatrix * vec4(p, 1.); ${PUXA}
    vec4 mv = viewMatrix * wp;
    vN = normalize(normalMatrix * normalize(cross(du, dv))); vV = normalize(-mv.xyz);
    vW = wp.xyz; vUv = vec2(u, v);
    gl_Position = projectionMatrix * mv;
  }`;

const fitaFrag = `
  ${RUIDO}
  uniform vec3 cBr, cPe, cL, cAm, cNu; uniform float t, tr, luz, brilhoVoz, seed, agudo, calor, fio;
  varying vec3 vN, vV, vW; varying vec2 vUv;
  void main(){
    float v = vUv.y, av = abs(v), u = vUv.x;
    vec3 c;
    if (fio > .5) {
      float pf = exp(-v * v * 3.5);
      c = (mix(cL, cAm, pf) + cNu * pow(pf, 8.) * .6) * pf * (1. + brilhoVoz) * (1. + agudo * n3(vec3(u * 40., tr * 8., seed)) * .8);
    } else {
      float ndv = abs(dot(normalize(vN), normalize(vV)));
      float fr = pow(1. - ndv, 2.2);
      float nn = n3(vec3(u * 5. + seed, v * 1.3, t * .15));
      float fib = .7 + .3 * pow(.5 + .5 * sin(v * 26. + nn * 7. + seed) * (.6 + .4 * sin(v * 9.6 + nn * 3.)), 2.);
      float mancha = smoothstep(-.3, .55, n3(vec3(u * 4. - t * .08, v * .7, seed * 2.)) + .3 * n3(vec3(u * 11., v * 2., seed + t * .1)));
      float quente = smoothstep(.3, .7, calor + .55 * n3(vec3(u * 3. + seed * 4., v * .8, t * .1)) + pow(av, 3.));
      vec3 seda = mix(mix(cPe, cBr, fib), mix(cL, cAm, fib), quente);
      float aresta = exp(-pow((1. - av) * 8., 2.));
      vec3 corAresta = mix(cL, cAm, pow(aresta, 4.)) + cNu * pow(aresta, 16.) * .4;
      float corpoK = .32 * (.55 + pow(av, 4.)) * (.3 + .7 * fib) * (.35 + .65 * mancha);
      c = seda * (corpoK + fr * .35 * (.5 + .5 * mancha)) + corAresta * aresta * (1. + brilhoVoz);
    }
    float prof = .2 + .8 * smoothstep(-1.2, 1.2, vW.z);
    gl_FragColor = vec4(c * prof * luz, 1.);
  }`;

export function criarOrbe(palco: HTMLElement) {
  const leve = matchMedia('(max-width: 1023px)').matches;
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.866;
  renderer.setPixelRatio(Math.min((devicePixelRatio || 1) * 1.25, leve ? 1.6 : 2));
  renderer.setClearColor(0x000000, 1);
  const el = renderer.domElement;
  el.style.cssText = 'display:block;mix-blend-mode:screen';
  el.setAttribute('aria-hidden', 'true');

  const cena = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  cam.position.z = 5.2;
  const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType }));
  comp.setPixelRatio(renderer.getPixelRatio());
  comp.addPass(new RenderPass(cena, cam));
  comp.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.38, 0.13, 1.24));
  comp.addPass(new OutputPass());

  const cor = (h: string, k = 1) => ({ value: new THREE.Color(h).multiplyScalar(k) });
  const U = {
    t: { value: 0 }, tr: { value: 0 }, grave: { value: 0 }, ondaVoz: { value: 0 }, brilhoVoz: { value: 0 }, agudo: { value: 0 }, luz: { value: 1 },
    puxa: { value: new THREE.Vector3() },
    cBr: cor('#F2F2F8'), cPe: cor('#AEB8D6'), cL: cor('#FF4A00'), cAm: cor('#FF9A1A'), cNu: cor('#FFE6B0', 1.3),
  };
  const orbe = new THREE.Group();
  cena.add(orbe);

  let semente = 7;
  const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  const segU = leve ? 220 : 360;
  const geoSeda = new THREE.PlaneGeometry(1, 1, segU, leve ? 36 : 60);
  const geoFio = new THREE.PlaneGeometry(1, 1, segU, 2);

  const fita = (geo: THREE.BufferGeometry, v: Record<string, number>, rot: [number, number, number]) => {
    const base = { def: 0, ondas: 2, largura: 0.551, torcao: 0.373, curva: 0.328, curva2: 0.248, raio: 1, calor: 0.5, fio: 0, seed: rnd() * 10, ...v };
    const uniforms: Record<string, { value: unknown }> = { ...U };
    for (const [k, x] of Object.entries(base)) uniforms[k] = { value: x };
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: fitaVert, fragmentShader: fitaFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const m = new THREE.Mesh(geo, mat);
    m.rotation.set(...rot);
    m.frustumCulled = false;
    orbe.add(m);
    return { m, mat, rot };
  };
  const sedas = [0, 0.85, 0.15, 0.7].map((calor) => fita(geoSeda, { calor }, [(rnd() - 0.5) * 1.3, rnd() * 6.28, (rnd() - 0.5) * 1.1 + 0.35]));
  const fios = [0, 1, 2].map(() =>
    fita(geoFio, { fio: 1, largura: 0.018, curva: 0.3 + rnd() * 0.5, curva2: 0.1 + rnd() * 0.3, ondas: 1 + ((rnd() * 4) | 0), raio: 1 + rnd() * 0.05 }, [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28]),
  );

  const casca = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform vec3 puxa; varying vec3 vN, vV, vP; void main(){ vec4 wp = modelMatrix * vec4(position, 1.); ${PUXA} vec4 mv = viewMatrix * wp; vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `${RUIDO} uniform vec3 cL, cAm; uniform float t, luz, brilhoVoz; varying vec3 vN, vV, vP;
      void main(){ float fr = pow(1. - abs(dot(vN, vV)), 3.); float fal = smoothstep(-.25, .45, n3(vP * 2.2 + vec3(0., t * .3, t * .2)));
        gl_FragColor = vec4(mix(cL, cAm, fal * fr) * fr * fal * 1.4 * luz * (1. + brilhoVoz * .6), 1.); }`,
  });
  orbe.add(new THREE.Mesh(new THREE.SphereGeometry(1.03, 64, 48), casca));

  const sprite = (w: number, h: number, pintar: (x: CanvasRenderingContext2D) => void) => {
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    pintar(cv.getContext('2d')!);
    return new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  };
  const radial = (paradas: [number, string][]) =>
    sprite(256, 256, (x) => {
      const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
      paradas.forEach(([p, c]) => g.addColorStop(p, c));
      x.fillStyle = g;
      x.fillRect(0, 0, 256, 256);
    });
  const nucleo = radial([[0, '#fff'], [0.12, '#fff1c5'], [0.3, '#ffae36aa'], [0.6, '#ff790022'], [1, '#0000']]);
  const halo = radial([[0, '#ff9a3d'], [0.45, '#ff790033'], [1, '#0000']]);
  cena.add(halo, nucleo);
  const olhos = [0, 1].map(() => {
    const s = sprite(128, 256, (x) => {
      x.shadowColor = '#ff7900';
      x.shadowBlur = 36;
      x.fillStyle = '#ffd9a8';
      x.beginPath();
      x.roundRect(42, 52, 44, 152, 22);
      x.fill();
      x.shadowBlur = 0;
      x.fillStyle = '#fff';
      x.beginPath();
      x.roundRect(50, 62, 28, 132, 14);
      x.fill();
    });
    s.renderOrder = 5;
    cena.add(s);
    return s;
  });

  // Arrastar estica a esfera; soltar volta com mola. Os olhos acompanham o ponteiro.
  const puxaAlvo = new THREE.Vector3();
  const olhar = new THREE.Vector2();
  let ini: [number, number] | null = null;
  const soltar = () => { ini = null; puxaAlvo.set(0, 0, 0); };
  palco.addEventListener('pointerdown', (e) => { ini = [e.clientX, e.clientY]; });
  addEventListener('pointerup', soltar);
  addEventListener('pointercancel', soltar);
  addEventListener('pointermove', (e) => {
    const r = palco.getBoundingClientRect();
    if (!r.width) return;
    olhar.set((e.clientX - r.left - r.width / 2) / innerWidth, -(e.clientY - r.top - r.height / 2) / innerHeight).clampScalar(-0.5, 0.5);
    if (ini) puxaAlvo.set(((e.clientX - ini[0]) / r.width) * 1.6, (-(e.clientY - ini[1]) / r.width) * 1.6, 0).clampLength(0, 0.7);
  }, { passive: true });

  palco.append(el);

  let estado: Estado = 'idle';
  const p = { ...ESTADOS.idle };
  let t = 0, tr = 0, piscaEm = 1.5, lado = 0, id = 0, antes = performance.now();

  const desenhar = (agora: number) => {
    const w = Math.min(palco.clientWidth, palco.clientHeight);
    if (!w) return;
    if (w !== lado) {
      lado = w;
      renderer.setSize(w, w);
      comp.setSize(w, w);
    }
    const dt = Math.min(Math.max((agora - antes) / 1000, 0), 0.05);
    antes = agora;
    const al = ESTADOS[estado];
    const k = 1 - Math.exp(-dt * 2.6);
    for (const c of Object.keys(al) as (keyof typeof al)[]) p[c] += (al[c] - p[c]) * k;
    tr += dt;
    const volume = p.voz * Math.abs(Math.sin(tr * 6.3) * Math.sin(tr * 2.1) + 0.25 * Math.sin(tr * 11.7));
    t += dt * p.vel * 0.52 * (1 + volume * 0.7);
    const luz = p.luz * (1 + Math.sin(t * 0.9) * 0.04);
    U.puxa.value.lerp(puxaAlvo, 1 - Math.exp(-dt * (ini ? 14 : 5)));
    U.t.value = t;
    U.tr.value = tr;
    U.luz.value = luz;
    U.agudo.value = volume;
    U.grave.value = volume * 0.03;
    U.ondaVoz.value = volume;
    U.brilhoVoz.value = volume * 0.35;
    const def = 0.045 * p.def + volume * 0.1;
    sedas.forEach(({ m, mat, rot }, i) => {
      mat.uniforms.def.value = def;
      m.rotation.set(rot[0] + Math.sin(t * 0.23 + i) * 0.12, rot[1] + t * (0.05 + i * 0.02) * 0.4, rot[2] + Math.cos(t * 0.19 + i * 2) * 0.1);
    });
    fios.forEach(({ m, mat, rot }, i) => {
      mat.uniforms.def.value = def;
      m.rotation.set(rot[0] + Math.sin(t * 0.2 + i) * 0.15, rot[1] + t * (0.07 + i * 0.02) * 0.4, rot[2]);
    });
    orbe.rotation.y += dt * 0.054 * p.vel;
    orbe.scale.setScalar(1 + Math.sin(t * 1.3) * 0.012 + volume * 0.065);
    nucleo.scale.setScalar(1.36 * (1 + Math.sin(t * 1.9) * 0.05) * (1 + volume * 0.35));
    nucleo.material.color.set('#FFE6B0').multiplyScalar(0.2 * luz * (1 + volume * 0.8) * p.nucleo);
    halo.scale.setScalar(3.8 * (1 + volume * 0.25));
    halo.material.color.set('#FF8A2A').multiplyScalar(0.06 * luz);
    if (t > piscaEm + 0.16) piscaEm = t + 1.2 + Math.random() * 1.8;
    const fecha = t > piscaEm ? Math.sin(((t - piscaEm) / 0.16) * Math.PI) : 0;
    olhos.forEach((o, i) => {
      o.position.set((i ? 1 : -1) * 0.17 + olhar.x * 0.22, olhar.y * 0.2, 1.4);
      o.scale.set(0.19 * (1 + volume * 0.12), 0.38 * (1 - fecha * 0.92), 1);
      o.material.color.set('#ffffff').multiplyScalar(1.19 + volume);
    });
    comp.render();
  };
  const quadro = (agora: number) => {
    id = requestAnimationFrame(quadro);
    desenhar(agora);
  };

  return {
    definir(novo: Estado) { estado = novo; },
    /** Só desenha quando está na tela; com movimento reduzido, um quadro parado. */
    ativo(sim: boolean) {
      if (parado) { if (sim) requestAnimationFrame(desenhar); return; }
      if (sim && !id) { antes = performance.now(); id = requestAnimationFrame(quadro); }
      else if (!sim && id) { cancelAnimationFrame(id); id = 0; }
    },
  };
}
