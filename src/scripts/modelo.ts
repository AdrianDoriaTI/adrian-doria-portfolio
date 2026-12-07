// Visualizador do modelo 3D gerado no Revela: gira sozinho, arraste para virar.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export async function criarModelo(palco: HTMLElement, url: string) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.5;

  const cena = new THREE.Scene();
  cena.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const chave = new THREE.DirectionalLight(0xffffff, 2);
  chave.position.set(2, 3, 4);
  const contorno = new THREE.DirectionalLight(0x8fd0ff, 4);
  contorno.position.set(-3, 2, -3);
  cena.add(chave, contorno);

  const { scene: modelo } = await new GLTFLoader().loadAsync(url);
  const caixa = new THREE.Box3().setFromObject(modelo);
  const escala = 2 / caixa.getSize(new THREE.Vector3()).y;
  const centro = caixa.getCenter(new THREE.Vector3()).multiplyScalar(escala);
  modelo.scale.multiplyScalar(escala);
  modelo.position.sub(centro);
  // o modelo sai do gerador de costas para a câmera: um grupo o vira de frente, já começando um pouco de lado
  const pivo = new THREE.Group();
  pivo.rotation.y = Math.PI - 0.5;
  pivo.add(modelo);
  cena.add(pivo);

  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  cam.position.set(0, 0.15, 4.6);
  const el = renderer.domElement;
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', 'Modelo 3D girável de um personagem de terno, gerado pelo Revela');
  palco.append(el);

  const controles = new OrbitControls(cam, el);
  controles.enableZoom = false;
  controles.enablePan = false;
  controles.enableDamping = true;
  controles.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  controles.autoRotateSpeed = 2.2;
  controles.minPolarAngle = Math.PI * 0.35;
  controles.maxPolarAngle = Math.PI * 0.6;
  // o OrbitControls desliga o toque; devolve a rolagem vertical no celular
  el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y';

  let id = 0, lw = 0, lh = 0;
  const quadro = () => {
    id = requestAnimationFrame(quadro);
    const w = palco.clientWidth, h = palco.clientHeight;
    if (!w || !h) return;
    if (w !== lw || h !== lh) {
      lw = w;
      lh = h;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    }
    controles.update();
    renderer.render(cena, cam);
  };

  return {
    ativo(sim: boolean) {
      if (sim && !id) id = requestAnimationFrame(quadro);
      else if (!sim && id) { cancelAnimationFrame(id); id = 0; }
    },
  };
}
