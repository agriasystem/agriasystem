// Modello 3D di Villa Relax per agriasystem.com: lo stesso modello del sito
// villaassisi.it (creaModello e applica), senza React. Si scarica solo quando il
// visitatore tocca «Esplorate il modello».
import * as THREE from 'three';
import { creaModello } from './components/villa-3d/modello-3d';
import { PASSI, type StatoPasso } from './components/villa-3d/passi';
import { applica, areaLibera, bersaglio, mescolaStati } from './components/villa-3d/esperienza';

export type Vista = 'esterni' | 'villa' | 'terra' | 'primo';
const NUMERO: Record<Vista, number> = { villa: 1, terra: 2, primo: 3, esterni: 4 };
type Voce = { id: string; nome: string; riga?: string };
type Opzioni = { viste: Record<Vista, Voce[]>; onScelta?: (id: string | null) => void; margini?: { su: number; giu: number }; classe?: string };

const cubica = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function monta(palco: HTMLElement, opzioni: Opzioni) {
  const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  gl.toneMapping = THREE.NoToneMapping;
  gl.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
  gl.domElement.setAttribute('aria-hidden', 'true');
  Object.assign(gl.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', touchAction: 'pan-y', cursor: 'grab' });
  palco.append(gl.domElement);
  const scena = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, 0.3, 900);
  const x = creaModello();
  scena.add(x.radice);

  const fermo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const size = { width: 1, height: 1 };
  let margini = opzioni.margini ?? { su: 24, giu: 24 };
  let vista: Vista = 'esterni';
  let st: StatoPasso = { ...PASSI[NUMERO[vista]] };
  // in un riquadro alto (telefono) la casa resterebbe piccola: ci si avvicina
  const base = () => (size.height > size.width ? (vista === 'esterni' ? 0.82 : 0.74) : 1);
  const mano = { rot: 0, inc: 0, zoom: 1 };
  const fuoco: any = { k: 0, punto: new THREE.Vector3(), da: new THREE.Vector3(), a: new THREE.Vector3() };
  let moto: null | { inizio: number; durata: number; st0: StatoPasso; st1: StatoPasso; m0: typeof mano; m1: typeof mano; k0: number; k1: number } = null;
  let scelto: string | null = null;
  let raf = 0;
  let vivo = true;

  const etichette = document.createElement('div');
  Object.assign(etichette.style, { position: 'absolute', inset: '0', pointerEvents: 'none' });
  palco.append(etichette);
  const nodi = new Map<string, HTMLButtonElement>();

  function scriviEtichette() {
    etichette.replaceChildren();
    nodi.clear();
    for (const voce of opzioni.viste[vista]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = opzioni.classe ?? '';
      b.textContent = voce.nome;
      b.setAttribute('aria-pressed', 'false');
      Object.assign(b.style, { position: 'absolute', left: '0', top: '0', pointerEvents: 'auto', opacity: '0', transition: 'opacity .35s ease' });
      b.addEventListener('click', () => scegli(scelto === voce.id ? null : voce.id));
      etichette.append(b);
      nodi.set(voce.id, b);
    }
  }

  const v = new THREE.Vector3();
  function puntoDi(id: string): THREE.Vector3 | null {
    const e = x.esterni.elementi.find((z) => z.id === id);
    if (e) return v.copy(e.etichetta);
    const s = x.stanze.find((z) => z.id === id);
    if (!s) return null;
    return (s.piano === 'terra' ? x.terra : x.primo).gruppo.localToWorld(v.copy(s.etichetta));
  }

  function posaEtichette() {
    const posti: { b: HTMLButtonElement; px: number; py: number; w: number; h: number }[] = [];
    for (const [id, b] of nodi) {
      const p = puntoDi(id);
      if (!p) continue;
      p.project(cam);
      posti.push({ b, px: (p.x * 0.5 + 0.5) * size.width, py: (-p.y * 0.5 + 0.5) * size.height, w: b.offsetWidth, h: b.offsetHeight });
    }
    // due nomi che si coprono si allontanano in verticale
    posti.sort((a, b) => a.py - b.py);
    for (let giro = 0; giro < 6; giro++) {
      for (let i = 0; i < posti.length; i++) {
        for (let j = i + 1; j < posti.length; j++) {
          const [a, b] = [posti[i], posti[j]];
          const dx = (a.w + b.w) / 2 + 6 - Math.abs(a.px - b.px);
          const dy = (a.h + b.h) / 2 + 5 - Math.abs(a.py - b.py);
          if (dx > 0 && dy > 0) {
            const s = (b.py >= a.py ? 1 : -1) * dy * 0.5;
            a.py -= s;
            b.py += s;
          }
        }
      }
    }
    for (const { b, px, py, w, h } of posti) {
      // niente nomi sotto i pulsanti delle viste e sotto la riga di testo
      const fuori = px < -10 || px > size.width + 10 || py - h / 2 < margini.su - 6 || py + h / 2 > size.height - margini.giu * 0.62;
      const cx = Math.min(size.width - w / 2 - 6, Math.max(w / 2 + 6, px));
      const cy = Math.min(size.height - h / 2 - 6, Math.max(h / 2 + 6, py));
      b.style.transform = `translate(${(cx - w / 2).toFixed(1)}px, ${(cy - h / 2).toFixed(1)}px)`;
      b.style.opacity = moto || fuori ? '0' : '1';
      b.style.visibility = fuori ? 'hidden' : 'visible';
    }
  }

  function disegna() {
    gl.getDrawingBufferSize(x.proiezione.schermo.value);
    const area = areaLibera(size, margini);
    applica(x, cam, size, area, { st, f: 0, sfondo: 0 }, mano, fuoco);
    gl.render(scena, cam);
    posaEtichette();
  }

  function giro(ora: number) {
    raf = 0;
    if (!vivo) return;
    if (moto) {
      const t = Math.min(1, (ora - moto.inizio) / moto.durata);
      const e = cubica(Math.max(0, t));
      st = mescolaStati(moto.st0, moto.st1, e);
      for (const k of ['rot', 'inc', 'zoom'] as const) mano[k] = moto.m0[k] + (moto.m1[k] - moto.m0[k]) * e;
      fuoco.k = moto.k0 + (moto.k1 - moto.k0) * e;
      if (t >= 1) moto = null;
    }
    disegna();
    if (moto) raf = requestAnimationFrame(giro);
  }
  const chiedi = () => {
    if (!raf && vivo) raf = requestAnimationFrame(giro);
  };

  function muovi(a: { st?: StatoPasso; rot?: number; inc?: number; zoom?: number; k?: number }, durata: number) {
    moto = {
      inizio: performance.now(),
      durata: fermo ? 1 : durata,
      st0: { ...st },
      st1: { ...(a.st ?? moto?.st1 ?? st) },
      m0: { ...mano },
      m1: { rot: a.rot ?? 0, inc: a.inc ?? 0, zoom: a.zoom ?? base() },
      k0: fuoco.k,
      k1: a.k ?? 0,
    };
    chiedi();
  }

  function accendi(id: string | null) {
    for (const z of x.stanze) z.velo.visible = z.id === id;
    for (const z of x.esterni.elementi) z.velo.visible = z.id === id;
    for (const [k, b] of nodi) b.setAttribute('aria-pressed', String(k === id));
  }

  function vai(nuova: Vista) {
    vista = nuova;
    scelto = null;
    scriviEtichette();
    accendi(null);
    opzioni.onScelta?.(null);
    mano.rot = Math.atan2(Math.sin(mano.rot), Math.cos(mano.rot));
    muovi({ st: PASSI[NUMERO[vista]] }, 1200);
  }

  function scegli(id: string | null) {
    scelto = id;
    accendi(id);
    opzioni.onScelta?.(id);
    const b = id ? bersaglio(x, id, NUMERO[vista]) : null;
    if (b) {
      if (fuoco.k < 0.01) fuoco.punto.copy(b.punto);
      else fuoco.punto.copy(b.punto);
      muovi({ rot: mano.rot, inc: mano.inc, zoom: b.zoom, k: 1 }, 900);
    } else muovi({ rot: mano.rot, inc: mano.inc }, 900);
  }

  // rotazione con il dito o con il mouse; in verticale la pagina continua a scorrere
  let presa: null | { x: number; y: number; rot: number; inc: number; mosso: boolean } = null;
  const tela = gl.domElement;
  tela.addEventListener('pointerdown', (e) => {
    presa = { x: e.clientX, y: e.clientY, rot: mano.rot, inc: mano.inc, mosso: false };
    tela.setPointerCapture(e.pointerId);
    tela.style.cursor = 'grabbing';
  });
  tela.addEventListener('pointermove', (e) => {
    if (!presa) return;
    const [dx, dy] = [e.clientX - presa.x, e.clientY - presa.y];
    if (!presa.mosso && Math.hypot(dx, dy) < 6) return;
    presa.mosso = true;
    if (moto) {
      st = { ...moto.st1 };
      moto = null;
    }
    mano.rot = presa.rot - (dx / size.width) * Math.PI * 1.2;
    if (e.pointerType === 'mouse') mano.inc = Math.max(-25, Math.min(40, presa.inc + dy * 0.15));
    chiedi();
  });
  const lascia = (e: PointerEvent) => {
    const era = presa;
    presa = null;
    tela.style.cursor = 'grab';
    if (!era || era.mosso || e.type === 'pointercancel') return;
    // un tocco: la stanza o lo spazio sotto il dito
    const r = tela.getBoundingClientRect();
    const raggio = new THREE.Raycaster();
    raggio.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam);
    let vicino: { id: string; d: number } | null = null;
    for (const voce of opzioni.viste[vista]) {
      const z = x.stanze.find((s) => s.id === voce.id) ?? x.esterni.elementi.find((s) => s.id === voce.id);
      if (!z) continue;
      const prima = z.velo.visible;
      z.velo.visible = true;
      const [c] = raggio.intersectObject(z.velo, false);
      z.velo.visible = prima;
      if (c && (!vicino || c.distance < vicino.d)) vicino = { id: voce.id, d: c.distance };
    }
    scegli(vicino ? vicino.id : null);
  };
  tela.addEventListener('pointerup', lascia);
  tela.addEventListener('pointercancel', lascia);

  const misura = () => {
    size.width = Math.max(1, palco.clientWidth);
    size.height = Math.max(1, palco.clientHeight);
    gl.setSize(size.width, size.height, false);
    chiedi();
  };
  const osserva = new ResizeObserver(misura);
  osserva.observe(palco);
  misura();
  mano.zoom = base();
  scriviEtichette();

  return {
    vai,
    scegli,
    margini(m: { su: number; giu: number }) {
      margini = m;
      chiedi();
    },
    /** gira piano la vista: lo usa l'ingresso, per far capire che è in 3D */
    saluta() {
      mano.rot = 0.55;
      muovi({ st: PASSI[NUMERO[vista]] }, 1600);
    },
    smonta() {
      vivo = false;
      cancelAnimationFrame(raf);
      osserva.disconnect();
      x.libera();
      gl.dispose();
      palco.replaceChildren();
    },
    /** solo per le riprese (video): un fotogramma esatto */
    _ripresa(o: { a: StatoPasso; b: StatoPasso; t: number; rot: number; inc: number; zoom: number; k?: number; punto?: [number, number, number] }) {
      cancelAnimationFrame(raf);
      raf = 0;
      st = mescolaStati(o.a, o.b, o.t);
      Object.assign(mano, { rot: o.rot, inc: o.inc, zoom: o.zoom });
      fuoco.k = o.k ?? 0;
      if (o.punto) fuoco.punto.set(...o.punto);
      disegna();
    },
    _punti: (ids: string[]) => ids.map((id) => {
      const p = puntoDi(id);
      if (!p) return null;
      p.project(cam);
      return [p.x * 0.5 + 0.5, -p.y * 0.5 + 0.5];
    }),
    _passi: PASSI,
    _tela: tela,
  };
}
