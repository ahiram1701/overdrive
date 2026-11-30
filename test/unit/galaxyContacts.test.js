import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dist } from '../../js/space3d.js';
import {
  CONTACTS, CONTACT_KEYS, pickContact, nextContactDelay, trapChance, contactReward, RINGS, ringPath, ringPay, CRUISE, CRUISE_WHY, cruiseBlock, cruiseStep, interdictChance, newInterdict, interdictStep, interdictBoost,
} from '../../js/galaxyContacts.js';

test('contactos: cada poco, y lo peligroso solo lejos de ORIGEN', () => {
  assert.ok(nextContactDelay(0) >= 25 && nextContactDelay(0.999) <= 40);
  const near = new Set(), far = new Set();
  for (let r = 0; r < 1; r += 0.005) { near.add(pickContact(0, r)); far.add(pickContact(5, r)); }
  for (const k of near) assert.ok(!CONTACTS[k].from, `${k} no sale en ORIGEN`);
  assert.equal(far.size, CONTACT_KEYS.length, 'lejos sale de todo');
  assert.ok(trapChance(6) > trapChance(0) && trapChance(99) <= 0.45);
  assert.ok(contactReward('smuggler', 3) > contactReward('distress', 3));
});

test('anillos: en fila delante de ti y pagan más si los cruzas todos', () => {
  const path = ringPath({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, { x: 1, y: 0, z: 0 }, 1);
  assert.equal(path.length, RINGS.n);
  for (let i = 1; i < path.length; i++) assert.ok(path[i].z > path[i - 1].z, 'cada uno más lejos');
  for (let i = 1; i < path.length; i++) assert.ok(dist(path[i], path[i - 1]) < 300, 'alcanzables');
  assert.equal(ringPay(0, 2), 0);
  assert.ok(ringPay(RINGS.n, 2) > ringPay(RINGS.n - 1, 2) * 1.3, 'la carrera perfecta tiene premio');
});

test('velocidad de viaje: sube despacio hasta ×4 y cae de golpe', () => {
  let k = 1, t = 0;
  while (k < CRUISE.max && t < 30) { k = cruiseStep(k, 0.1, true); t += 0.1; }
  assert.equal(k, CRUISE.max);
  assert.ok(t > 4, `tarda unos segundos (${t.toFixed(1)} s)`);
  assert.equal(cruiseStep(k, 0.1, false), 1);
});

test('interdicción: solo muy buscado', () => {
  assert.equal(interdictChance(2), 0);
  assert.ok(interdictChance(3) > 0 && interdictChance(5) > interdictChance(3));
  assert.ok(interdictChance(5) <= 0.45);
});

test('velocidad de viaje: dice por qué no puedes ir rápido', () => {
  const free = { throttle: 1, boost: false, turning: 0, inhibited: false, roll: false, enemy: false, target: Infinity, station: 5000, belt: 900 };
  assert.equal(cruiseBlock(free), null);
  const cases = { throttle: { throttle: 0.5 }, boost: { boost: true }, turn: { turning: 0.6 }, inhibited: { inhibited: true }, roll: { roll: true }, enemy: { enemy: true }, arrive: { target: 100 }, station: { station: 300 }, belt: { belt: 50 } };
  for (const [why, o] of Object.entries(cases)) {
    assert.equal(cruiseBlock({ ...free, ...o }), why);
    assert.ok(CRUISE_WHY[why], why);
  }
});

// un piloto con reflejos: ve la mira y el punto con `delay` segundos de retraso
function pilot(stars, seed, delay, still = false) {
  const it = newInterdict(stars, seed), hist = [], c = (v) => Math.max(-1, Math.min(1, v * 3));
  for (let i = 0; i < 60 * 25; i++) {
    hist.push([it.tx - it.x, it.ty - it.y]);
    const h = hist[Math.max(0, hist.length - 1 - Math.round(delay * 60))];
    const r = interdictStep(it, still ? { x: 0, y: 0 } : { x: c(h[0]), y: c(h[1]) }, 1 / 60);
    if (r === 'win') return true;
    if (r === 'lose') return false;
  }
  throw new Error('no acaba nunca');
}
const rate = (stars, delay, still) => { let w = 0; for (let i = 0; i < 100; i++) w += pilot(stars, i, delay, still) ? 1 : 0; return w / 100; };
test('interdicción: se gana pilotando bien, quieto nunca, y cuesta más con más estrellas', () => {
  assert.ok(rate(3, 0.15) > 0.95, 'con reflejos, 3 ⭐ se gana');
  assert.ok(rate(5, 0.15) > 0.8, 'y 5 ⭐ también se puede');
  for (const s of [3, 4, 5]) assert.equal(rate(s, 0, true), 0, 'sin hacer nada, siempre te enganchan');
  // un piloto LENTO (0,35 s) pierde más a menudo con más estrellas, y ni con 3 ⭐ es regalado
  const slow = [3, 4, 5].map((n) => rate(n, 0.35));
  assert.ok(slow[0] > 0.4 && slow[0] < 0.8, `3 ⭐ a 0,35 s: ${slow[0]}`);
  assert.ok(slow[1] < slow[0] - 0.2 && slow[2] < slow[1], `cada estrella pesa: ${slow}`);
  assert.ok(rate(5, 0.25) < 0.8, 'con 5 ⭐ ni con reflejos normales es regalado');
  // es determinista con su semilla
  assert.equal(pilot(4, 9, 0.2), pilot(4, 9, 0.2));
});
test('interdicción: el impulso vale una vez y te acerca al punto de escape', () => {
  const it = newInterdict(3, 1);
  for (let i = 0; i < 60; i++) interdictStep(it, { x: -1, y: -1 }, 1 / 60);
  const d0 = Math.hypot(it.x - it.tx, it.y - it.ty), g0 = it.grip;
  assert.ok(interdictBoost(it));
  assert.ok(Math.hypot(it.x - it.tx, it.y - it.ty) < d0 * 0.3 && it.grip < g0);
  assert.equal(interdictBoost(it), false);
});
