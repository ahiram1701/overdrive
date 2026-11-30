// HUD DE GALAXIA: con todo a la vez en pantalla, nada se pisa con nada (en vertical, pantalla pequeña y apaisado)
import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const SAVE = 'overdrive-save-v1';
async function startGalaxy(page) {
  await page.addInitScript(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [SAVE, {
    v: 6, runs: 5, settings: { sound: false }, tips: { galaxy: true, galCombat: true, dock: true }, story: { seen: { 0: true } },
    galaxy: { started: true, credits: 987654321, wanted: 5, missiles: 12, up: { engine: 3, laser: 3, shield: 3, cargo: 3, jump: 3, missile: 3 } },
  }]);
  await page.goto('/?debug&nosw&seed=3');
  await page.waitForFunction(() => !!window.G);
  await page.evaluate(() => { window.G.manual = true; window.G.god = true; });
  await page.locator('#btnGalaxy').click();
  await page.locator('#btnGalGo').click();
  await page.waitForFunction(() => window.G.mode === 'galaxy');
}
// todo lo que puede salir a la vez
const crowd = (page, opts) => page.evaluate(async (o) => {
  const { fx } = await import('/js/fx.js');
  const { ui } = await import('/js/ui.js');
  const { spaceLayout } = await import('/js/spaceRender.js');
  const G = window.G, s = G.space;
  s.ship.pos = { x: 0, y: 500, z: 0 };
  window.D.step(0.2);
  Object.assign(s, { objective: { text: '🛡️ Acto II · 5/8 · Escolta el convoy de la Liga hasta la estación de Quaphebel sin perder ninguna nave' }, canDock: !o.hint, act: o.hint ? null : { kind: 'orbit', label: '🪐 ORBITAR' }, cruiseK: 3.4 });
  s.combat.streak = o.streak; s.combat.streakT = 3;
  document.getElementById('itemBar').classList.toggle('hidden', !o.items);
  if (o.items) ui.renderItemBar();
  ui.updateSpaceHUD();
  document.getElementById('shHint').classList.remove('hidden');
  s.layout = null;
  if (o.boss) s.devourer = { hp: 5, max: 10, phase: 2, eyes: [], alive: true };
  const L = spaceLayout(s, G.W, G.H);
  s.devourer = null;
  fx.notice('🌀 Peaje −120'); fx.notice('🌠 Fin de la velocidad de viaje: enemigos cerca');
  const ids = ['shShieldN', 'shHullN', 'shCargo', 'shCredits', 'shSystem', 'shWanted', 'shObjective', 'shStreak', 'shCruise', 'spacePause', 'btnGalMap', 'btnInv', 'btnItems', 'btnDock', 'btnAct', 'btnFire', 'btnBoost', 'btnSurge', 'btnMissile', 'btnRollL', 'btnRollR', 'throttleBox', 'shHint', ...(o.items ? ['itemBar'] : [])];
  const boxes = ids.map((id) => { const r = document.getElementById(id).getBoundingClientRect(); return { id, l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width }; }).filter((b) => b.w);
  for (const [i, e] of [...document.querySelectorAll('.sh-bar')].entries()) { const r = e.getBoundingClientRect(); boxes.push({ id: `bar${i}`, l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width }); }
  // avisos, cartel y barra del jefe (se dibujan en el canvas)
  for (let i = 0; i < L.max; i++) boxes.push({ id: `aviso${i}`, l: Math.max(30, G.W / 2 - 160), r: Math.min(G.W - 64, G.W / 2 + 160), t: L.noticeY + i * 30 - 13, b: L.noticeY + i * 30 + 13, w: 100 });
  boxes.push({ id: 'cartel', l: Math.max(70, G.W / 2 - 180), r: Math.min(G.W - 70, G.W / 2 + 180), t: L.bannerY - 24, b: L.bannerY + 30, w: 100 });
  if (o.boss) boxes.push({ id: 'jefe', l: Math.max(20, (G.W - 70) / 2 - 160), r: Math.min(G.W - 90, (G.W - 70) / 2 + 160), t: L.top + 2, b: L.top + 26, w: 100 });
  // la nave (centro de la pantalla) no la tapa ningún botón
  boxes.push({ id: 'nave', l: G.W / 2 - 34, r: G.W / 2 + 34, t: G.H * 0.5, b: Math.min(G.H * 0.62, G.H * 0.5 + 60), w: 68 });
  return { boxes, W: G.W, H: G.H };
}, opts);

for (const vp of [{ width: 375, height: 812 }, { width: 360, height: 640 }, { width: 812, height: 375 }, { width: 1280, height: 800 }]) {
  test(`galaxia: con todo a la vez nada se pisa (${vp.width}×${vp.height})`, async ({ page }) => {
    await page.setViewportSize(vp);
    const errors = trackErrors(page);
    await startGalaxy(page);
    for (const o of [{ streak: 0 }, { streak: 0, hint: true }, { streak: 12 }, { streak: 12, boss: true }, { streak: 0, items: true }]) {
      const { boxes, W, H } = await crowd(page, o);
      const clash = [];
      for (const [i, a] of boxes.entries()) {
        if (a.l < -0.5 || a.r > W + 0.5 || a.t < -0.5 || a.b > H + 0.5) clash.push(`${a.id} se sale`);
        if (a.id.startsWith('bar') && a.w < 30) clash.push(`${a.id} aplastada (${a.w})`);
        for (const b of boxes.slice(i + 1)) {
          // (carteles y avisos duran un momento: pueden pasar sobre la nave, no sobre botones ni textos)
          if ([a.id, b.id].includes('nave') && /aviso|cartel|jefe/.test(a.id + b.id)) continue;
          if (a.l < b.r - 1 && a.r > b.l + 1 && a.t < b.b - 1 && a.b > b.t + 1) clash.push(`${a.id} pisa ${b.id}`);
        }
      }
      expect(clash, JSON.stringify(o)).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test('galaxia: las etiquetas del espacio no se pisan ni se meten bajo el HUD; gana la más cercana', async ({ page }) => {
  await startGalaxy(page);
  const r = await page.evaluate(async () => {
    const { placeLabels } = await import('/js/spaceRender.js');
    const list = [{ text: 'lejos', x: 100, y: 200, w: 60, z: 900 }, { text: 'cerca', x: 110, y: 203, w: 60, z: 100 }, { text: 'tapada', x: 40, y: 20, w: 60, z: 50 }, { text: 'libre', x: 250, y: 400, w: 60, z: 2000 }];
    return placeLabels(list, [{ left: 0, right: 300, top: 0, bottom: 90 }], 375).map((l) => l.text);
  });
  expect(r).toEqual(['cerca', 'libre']);
});

test('velocidad de viaje: al cortarse dice por qué', async ({ page }) => {
  const errors = trackErrors(page);
  await startGalaxy(page);
  const r = await page.evaluate(async () => {
    const { fx } = await import('/js/fx.js');
    const s = window.G.space;
    s.routeTo = null;
    s.ship.throttle = 1;
    for (let i = 0; i < 60; i++) { s.ship.pos = { x: 0, y: 500, z: 0 }; window.D.step(0.1, false); }
    s.contact = null;
    window.D.step(1 / 60);
    const label = document.getElementById('shCruise').textContent;
    s.ship.throttle = 0.3;
    window.D.step(1 / 60);
    return { label, notices: fx.noticeList };
  });
  expect(r.label).toContain('VELOCIDAD DE VIAJE');
  expect(r.notices.some((n) => n.includes('bajaste el motor'))).toBe(true);
  expect(errors).toEqual([]);
});

test('galaxia: si la cabecera crece (sale la racha), los avisos bajan enseguida', async ({ page }) => {
  await startGalaxy(page);
  const r = await page.evaluate(async () => {
    const G = window.G, s = G.space, wait = () => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(ok))));
    s.combat.streak = 0;
    window.D.step(1 / 60);
    await wait();
    const y0 = s.layout.noticeY;
    s.combat.streak = 9; s.combat.streakT = 3;
    await wait();
    const at = s.layout.at;
    return { y0, y1: s.layout.noticeY, bottom: document.getElementById('shHead').getBoundingClientRect().bottom, dt: G.realTime - at };
  });
  expect(r.y1).toBeGreaterThan(r.y0 + 10);
  expect(r.y1 - 13).toBeGreaterThanOrEqual(r.bottom);
});
