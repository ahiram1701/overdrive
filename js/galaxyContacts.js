// GALAXIA: VIAJES CON VIDA. Módulo puro (se testea en Node).
// - CONTACTOS en ruta: fuera de la zona segura, cada poco sale algo en el radar (auxilio, contrabandista,
//   anillos de carrera, tormenta iónica, emboscada, contenedor a la deriva).
// - VELOCIDAD DE VIAJE: con el motor a tope y sin enemigos cerca, la nave acelera poco a poco hasta ×4.
//   Un contacto, un enemigo o un inhibidor te sacan de golpe.
// - INTERDICCIÓN: muy buscado, los piratas te pueden sacar del hiperespacio. Minijuego: mantén la mira en el
//   punto de escape; si te enganchan, llegas tocado y con cazadores.
import { makeRng, hashString } from './rng.js';

export const CONTACTS = {
  distress: { icon: '🆘', name: 'Llamada de auxilio', w: 3, text: 'Acude a la llamada de auxilio' },
  smuggler: { icon: '🏃', name: 'Contrabandista', w: 2, text: '¡Un contrabandista huye con su carga! derríbalo', from: 1 },
  rings: { icon: '💠', name: 'Anillos de carrera', w: 2, text: 'Cruza los anillos a tiempo' },
  storm: { icon: '⚡', name: 'Tormenta iónica', w: 2, text: 'Tormenta iónica: dentro no hay escudo, pero hay mineral raro', from: 2 },
  ambush: { icon: '🪤', name: 'Emboscada', w: 1, text: '¡Emboscada desde el cinturón!', from: 2 },
  container: { icon: '📦', name: 'Contenedor a la deriva', w: 2, text: 'Recoge el contenedor (tiene guardianes)', from: 1 },
};
export const CONTACT_KEYS = Object.keys(CONTACTS);
export const CONTACT_LIFE = 60; // si no vas, se pierde
export const nextContactDelay = (r) => 25 + r * 15;
export function pickContact(danger, r) {
  const pool = CONTACT_KEYS.filter((k) => danger >= (CONTACTS[k].from || 0));
  const total = pool.reduce((a, k) => a + CONTACTS[k].w, 0);
  let x = r * total;
  for (const k of pool) { x -= CONTACTS[k].w; if (x < 0) return k; }
  return pool[pool.length - 1];
}
// AUXILIO: a veces es una trampa (más cuanto más lejos de ORIGEN)
export const trapChance = (danger) => Math.min(0.45, 0.15 + 0.05 * danger);
export const contactReward = (kind, danger) => ({ distress: 160 + 70 * danger, smuggler: 320 + 110 * danger, rings: 140 + 60 * danger, container: 220 + 80 * danger })[kind] || 0;

// ANILLOS: una curva delante de ti; hay que cruzarlos en orden
export const RINGS = { n: 5, gap: 170, r: 26, time: 16 };
export function ringPath(start, f, r, side) {
  const out = [];
  for (let i = 0; i < RINGS.n; i++) {
    const k = (i + 1) * RINGS.gap, curve = Math.sin(i * 0.9) * 90 * side;
    out.push({ x: start.x + f.x * k + r.x * curve, y: start.y + f.y * k + Math.cos(i * 1.3) * 40, z: start.z + f.z * k + r.z * curve });
  }
  return out;
}
// lo que paga según los anillos cruzados (todos: el premio entero y un extra)
export const ringPay = (done, danger) => Math.round(contactReward('rings', danger) * (done / RINGS.n) * (done === RINGS.n ? 1.5 : 1));

// ---------- VELOCIDAD DE VIAJE ----------
export const CRUISE = { max: 4, ramp: 0.55, clearR: 1500, minThr: 0.95 };
// qué la impide ahora mismo (null = nada). Se dice al jugador cuando se le corta
export const CRUISE_WHY = {
  throttle: 'bajaste el motor', boost: 'usaste el impulso', turn: 'viraste fuerte', inhibited: 'hay un inhibidor cerca', roll: 'hiciste un tonel',
  enemy: 'enemigos cerca', arrive: 'ya estás llegando', station: 'estación cerca', belt: 'cinturón de asteroides',
};
export function cruiseBlock(o) {
  if (o.throttle < CRUISE.minThr) return 'throttle';
  if (o.boost) return 'boost';
  if (o.inhibited) return 'inhibited';
  if (o.enemy) return 'enemy';
  if (o.roll) return 'roll';
  if (o.turning >= 0.35) return 'turn';
  if (o.target < 450) return 'arrive';
  if (o.station <= 600) return 'station';
  if (o.belt <= 220) return 'belt';
  return null;
}
// devuelve el multiplicador nuevo: sube despacio si puedes, cae a 1 si no
export function cruiseStep(k, dt, ok) {
  if (!ok) return 1;
  return Math.min(CRUISE.max, (k || 1) + CRUISE.ramp * dt);
}

// ---------- INTERDICCIÓN: minijuego de pilotaje ----------
// Te arrastran fuera del túnel. Tu mira (x, y) va de −1 a 1; hay que mantenerla dentro del punto de escape
// (tx, ty, radio R), que se mueve. Dentro sube el ESCAPE; fuera, el ENGANCHE del cazador. Hay tirones avisados.
export const INTERDICT = { escape: 5.2, max: 20, warn: 0.4, hull: 0.25, cargo: 0.1, wanted: 0.3 };
export const interdictChance = (stars) => (stars < 3 ? 0 : Math.min(0.45, 0.15 * (stars - 2)));
export function newInterdict(stars, seed) {
  const rng = makeRng(hashString(`interdict-${seed}`)), n = Math.max(3, Math.min(5, stars)) - 3;
  const ang = rng.range(0, Math.PI * 2);
  return {
    rng, n, t: 0, x: 0, y: 0, vx: 0, vy: 0, R: 0.36 - 0.02 * n, grip: 0.1, hold: 0, boost: 1, inside: false,
    a: ang, b: rng.range(0, Math.PI * 2), w: 1.2 + 0.1 * n, tx: 0, ty: 0,
    tugT: 1.6, tug: null, gripT: 5.6 - 0.35 * n, tugK: 1.3 + 0.15 * n,
  };
}
function moveTarget(it) {
  it.tx = 0.6 * Math.sin(it.w * it.t + it.a) + 0.12 * Math.sin(it.w * 2.3 * it.t + it.b);
  it.ty = 0.6 * Math.cos(it.w * 0.77 * it.t + it.b) + 0.12 * Math.sin(it.w * 1.9 * it.t + it.a);
}
// un paso. input = { x, y } (−1…1). Devuelve 'win', 'lose', 'tug' (te han pegado un tirón) o null
export function interdictStep(it, input, dt) {
  it.t += dt;
  moveTarget(it);
  const k = Math.min(1, dt * 7);
  it.vx += ((input?.x || 0) * 2 - it.vx) * k;
  it.vy += ((input?.y || 0) * 2 - it.vy) * k;
  // el túnel te empuja hacia fuera
  it.x += (it.vx + it.x * 0.35) * dt;
  it.y += (it.vy + it.y * 0.35) * dt;
  let out = null;
  if (it.tug) {
    it.tug.t -= dt;
    if (it.tug.t <= 0) { it.vx += it.tug.x * it.tugK * 2; it.vy += it.tug.y * it.tugK * 2; it.tug = null; it.tugT = it.rng.range(1.4, 2.4) - 0.2 * it.n; out = 'tug'; }
  } else if ((it.tugT -= dt) <= 0) {
    const a = it.rng.range(0, Math.PI * 2);
    it.tug = { t: INTERDICT.warn, x: Math.cos(a), y: Math.sin(a) };
  }
  const l = Math.hypot(it.x, it.y);
  if (l > 1) { it.x /= l; it.y /= l; }
  it.inside = Math.hypot(it.x - it.tx, it.y - it.ty) < it.R;
  if (it.inside) { it.hold += dt / INTERDICT.escape; it.grip = Math.max(0, it.grip - dt / 16); } else it.grip += dt / it.gripT;
  if (it.grip >= 1 || it.t >= INTERDICT.max) return 'lose';
  if (it.hold >= 1) return 'win';
  return out;
}
// IMPULSO (una vez): te lanza hacia el punto de escape y afloja el enganche
export function interdictBoost(it) {
  if (!it.boost) return false;
  it.boost = 0;
  it.x += (it.tx - it.x) * 0.85;
  it.y += (it.ty - it.y) * 0.85;
  it.vx = it.vy = 0;
  it.tug = null;
  it.grip = Math.max(0, it.grip - 0.2);
  return true;
}
