// UI/UX, depuración: salir de Ajustes nunca deja la partida sin botones, nada tira una partida de un toque, y una
// auditoría de cada pantalla (sin desplazamiento lateral, zonas táctiles, letra mínima, horizontal con todo a la vista)
import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const SAVE = 'overdrive-save-v1';
async function boot(page, query = '') {
  await page.addInitScript(([k]) => {
    if (sessionStorage.getItem('s')) return;
    sessionStorage.setItem('s', '1');
    localStorage.setItem(k, JSON.stringify({ v: 6, runs: 25, gems: 123456, coins: 9876543, best: 987654, settings: { sound: false }, story: { seen: { 0: true } }, galaxy: { started: true, credits: 987654 }, pecio: { best: 5, runs: 3, piezas: 900, wins: 1 } }));
  }, [SAVE]);
  await page.goto(`/?debug&nosw&seed=3${query}`);
  await page.waitForFunction(() => !!window.G);
  await page.evaluate(() => { window.G.god = true; });
}
const open = async (page, path) => { for (const s of path) await page.locator(s).first().click(); };

const GAMES = [
  { name: 'runner', path: ['#btnRunner', '#btnPlay'], pause: '#pauseBtn', mode: 'play', ref: 'run', hud: '#pauseBtn' },
  { name: 'arena', path: ['#btnArena', '.arena-map'], pause: '#arenaPause', mode: 'arena', ref: 'arena', hud: '#arenaPause' },
  { name: 'pecio', path: ['#btnPecio', '#btnPecioPlay'], pause: '#pcPause', mode: 'pecio', ref: 'pecio', hud: '#pcPause' },
  { name: 'galaxia', path: ['#btnGalaxy', '#btnGalGo'], pause: '#spacePause', mode: 'galaxy', ref: 'space', hud: '#btnFire' },
];

for (const g of GAMES) {
  test(`${g.name}: desde la pausa, la Dificultad no te saca de la partida y al seguir están los botones`, async ({ page }) => {
    const errors = trackErrors(page);
    await boot(page);
    await open(page, [...g.path, g.pause, '#btnPauseSettings', '#btnGalDiff']);
    await expect(page.locator('#settings')).toBeVisible();
    await expect(page.locator('#toast')).toContainText('antes de despegar');
    expect(await page.evaluate((r) => !!window.G[r], g.ref)).toBe(true);
    await open(page, ['#settings .scr-back', '#btnResume']);
    await page.waitForFunction((m) => window.G.mode === m, g.mode);
    await expect(page.locator(g.hud)).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('salir de Ajustes a CUALQUIER pantalla devuelve los HUD (no se vuela sin botones)', async ({ page }) => {
  await boot(page);
  await open(page, ['#btnRunner', '#btnPlay', '#pauseBtn', '#btnPauseSettings']);
  expect(await page.evaluate(() => document.body.classList.contains('in-settings'))).toBe(true);
  await page.evaluate(async () => { const { ui } = await import('/js/ui.js'); ui.showGalaxyHub(); });
  await page.locator('#btnGalGo').click();
  await page.waitForFunction(() => window.G.mode === 'galaxy');
  await expect(page.locator('#btnFire')).toBeVisible();
  await expect(page.locator('#spacePause')).toBeVisible();
});

test('ABANDONAR pide dos toques, y SEGUIR lo desarma', async ({ page }) => {
  await boot(page);
  await open(page, ['#btnRunner', '#btnPlay', '#pauseBtn', '#btnQuit']);
  await expect(page.locator('#btnQuit')).toContainText('SEGURO');
  expect(await page.evaluate(() => window.G.mode)).toBe('paused');
  await open(page, ['#btnResume', '#pauseBtn']);
  await expect(page.locator('#btnQuit')).toHaveText('ABANDONAR');
  await open(page, ['#btnQuit', '#btnQuit']);
  await expect(page.locator('#menu')).toBeVisible();
});

for (const auto of [false, true]) {
  test(`Pecios: el primer consejo explica los mandos que tienes (${auto ? 'automático' : 'dos pulgares'})`, async ({ page }) => {
    await boot(page, '&tips');
    if (auto) await page.evaluate(() => { window.__save.settings.pecioAuto = true; });
    await open(page, ['#btnPecio', '#btnPecioPlay']);
    await expect(page.locator('#dlText')).toContainText(auto ? 'dispara SOLA' : 'DERECHO apunta');
  });
}

// subida de nivel de la Arena con una elección real
async function arenaUp(page) {
  await page.waitForFunction(() => window.G.mode === 'arena');
  await page.evaluate(() => { window.G.manual = true; window.G.arena.xp = 1e6; window.D.step(0.5); });
  await expect(page.locator('#arenaUp')).toBeVisible();
}

// ---------- AUDITORÍA ----------
function auditInPage() {
  const W = innerWidth, out = [];
  // (checkVisibility no mira «visibility: hidden» salvo que se le pida)
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && e.checkVisibility({ visibilityProperty: true, opacityProperty: true }); };
  const name = (e) => `${e.id ? `#${e.id}` : `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}`} «${(e.innerText || '').replace(/\s+/g, ' ').slice(0, 24)}»`;
  const ov = [...document.querySelectorAll('.overlay')].find(vis);
  const root = ov || document.body;
  if (ov && ov.scrollWidth > ov.clientWidth + 1) out.push(`se desplaza a los lados: ${ov.id} ${ov.scrollWidth} > ${ov.clientWidth}`);
  // lo que va en una fila deslizable puede salirse: se llega a ello
  const inRow = (e) => { for (let p = e.parentElement; p && p !== root; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowX) && p.scrollWidth > p.clientWidth + 1) return true; return false; };
  for (const e of root.querySelectorAll('*')) {
    if (!vis(e) || e.closest('svg') || e.tagName === 'CANVAS') continue;
    const r = e.getBoundingClientRect(), b = e.matches('button, input');
    if ((r.right > W + 1 || r.left < -1) && !inRow(e)) out.push(`fuera de la pantalla: ${name(e)}`);
    // (los objetos de Pecios agrandan su zona con ::after: tienen su propia prueba)
    if (b && Math.min(r.width, r.height) < 43.99 && // (0,01 de margen: el navegador redondea a 1/64 px)
      !e.matches('.pg-it')) out.push(`zona táctil de ${Math.round(r.width)}×${Math.round(r.height)}: ${name(e)}`);
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const c = getComputedStyle(e);
    if (parseFloat(c.fontSize) < 11) out.push(`letra de ${c.fontSize}: ${name(e)}`);
    if (e.closest('[role="tab"]') && e.scrollWidth > e.clientWidth + 1 && c.overflowX === 'hidden') out.push(`pestaña cortada: ${name(e)}`);
  }
  return out;
}
const SCREENS = [
  [], ['#btnSettings'], ['#btnMissions'], ['#btnHangar'], ['#btnHangar', '#btnExpo'], ['#btnStore'], ['#btnAch'], ['#btnCodex'],
  ['#btnRunner'], ['#btnRunner', '#btnMods'], ['#btnRunner', '#btnCampaign'], ['#btnRunner', '#btnRaces'], ['#btnArena'],
  ['#btnGalaxy'], ['#btnGalaxy', '#btnGhAtlas'], ['#btnPecio'], ['#btnPecio', '#btnPecioGuide'],
  ['#btnRunner', '#btnPlay'], ['#btnRunner', '#btnPlay', '#pauseBtn'], ['#btnArena', '.arena-map'], ['#btnArena', '.arena-map', '#arenaPause'], ['#btnArena', '.arena-map', 'UP'], ['#btnPecio', '#btnPecioPlay'], ['#btnPecio', '#btnPecioPlay', '#pcPause'],
  ['#btnGalaxy', '#btnGalGo'], ['#btnGalaxy', '#btnGalGo', '#spacePause'], ['#btnGalaxy', '#btnGalGo', '#btnInv'], ['#btnGalaxy', '#btnGalGo', '#btnGalMap'], ['#btnGalaxy', '#btnGalGo', 'DOCK'],
];
// (en tres tandas por tamaño: cada pantalla arranca el juego de cero y en la CI tarda)
for (const [w, h] of [[360, 640], [375, 812], [812, 375]]) for (const part of [0, 1, 2]) {
  test(`auditoría de las pantallas a ${w}×${h} (${part + 1}/3)`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    const bad = [];
    for (const path of SCREENS.filter((_, i) => i % 3 === part)) {
      await boot(page);
      for (const s of path) {
        if (s === 'UP') { await arenaUp(page); continue; }
        if (s !== 'DOCK') { await page.locator(s).first().click(); continue; }
        await page.waitForFunction(() => window.G.mode === 'galaxy');
        await page.evaluate(() => { const sp = window.G.space; sp.ship.pos = { ...sp.sys.station.pos, y: sp.sys.station.pos.y + 40 }; window.D.step(0.3); document.getElementById('btnDock').click(); });
        await expect(page.locator('#station')).toBeVisible();
      }
      await page.waitForTimeout(300); // la pantalla termina de entrar
      for (const m of await page.evaluate(auditInPage)) bad.push(`${path.join(' ') || 'menú'} · ${m}`);
    }
    expect(bad).toEqual([]);
  });
}

test('móvil en horizontal: los 4 juegos, el Hangar y la Exposición, a la vista sin desplazar', async ({ page }) => {
  await page.setViewportSize({ width: 812, height: 375 });
  const inView = async (sel, bottom) => {
    for (const l of await page.locator(sel).all()) {
      const bb = await l.boundingBox();
      expect(bb, sel).toBeTruthy();
      expect(bb.y, sel).toBeGreaterThanOrEqual(0);
      expect(bb.y + bb.height, sel).toBeLessThanOrEqual(bottom + 1);
    }
  };
  await boot(page);
  const nav = (await page.locator('#bottomNav').boundingBox()).y;
  await inView('.game-card', nav);
  await open(page, ['#btnHangar']);
  await inView('#hTabs button', nav);
  await inView('#btnExpo', nav);
  await inView('#shipDetail h3', nav);
  await open(page, ['#btnExpo']);
  await inView('#expo button', 375);
  // la estación deja sitio para leer entre la cabecera y ZARPAR
  await boot(page);
  await open(page, ['#btnGalaxy', '#btnGalGo']);
  await page.waitForFunction(() => window.G.mode === 'galaxy');
  await page.evaluate(() => { const sp = window.G.space; sp.ship.pos = { ...sp.sys.station.pos, y: sp.sys.station.pos.y + 40 }; window.D.step(0.3); document.getElementById('btnDock').click(); });
  const top = await page.locator('#station .st-top').boundingBox(), foot = await page.locator('#station .st-foot').boundingBox();
  expect(foot.y - (top.y + top.height)).toBeGreaterThanOrEqual(190);
});

test('Runner: la chuleta no pisa el botón de habilidad', async ({ page }) => {
  await boot(page);
  await open(page, ['#btnRunner', '#btnPlay']);
  await page.evaluate(() => { window.G.manual = true; document.getElementById('tutorial').classList.remove('hidden'); });
  for (const [w, h] of [[360, 640], [812, 375]]) {
    await page.setViewportSize({ width: w, height: h });
    const t = await page.locator('#tutorial').boundingBox(), a = await page.locator('#abilityBtn').boundingBox();
    expect(t.x + t.width).toBeLessThanOrEqual(a.x);
  }
});

test('taller: fabricar sin materiales dice qué falta (antes daba un error y no pasaba nada)', async ({ page }) => {
  const errors = trackErrors(page);
  await boot(page);
  await open(page, ['#btnGalaxy', '#btnGalGo']);
  await page.waitForFunction(() => window.G.mode === 'galaxy');
  await page.evaluate(() => { const sp = window.G.space; sp.ship.pos = { ...sp.sys.station.pos, y: sp.sys.station.pos.y + 40 }; window.D.step(0.3); document.getElementById('btnDock').click(); });
  await page.locator('[data-st-tab="craft"]').click();
  await page.locator('[data-gear="laser2"]').click();
  await expect(page.locator('#toast')).toContainText('Faltan: 1.3K 💰 · 8 🔩');
  await page.locator('[data-gear="ligaHold"]').click();
  await expect(page.locator('#toast')).toContainText('🔒');
  expect(errors).toEqual([]);
});

test('móvil en horizontal: la subida de nivel y las 4 pausas caben sin desplazar', async ({ page }) => {
  await page.setViewportSize({ width: 812, height: 375 });
  const fits = async (id) => {
    const r = await page.evaluate((x) => { const o = document.getElementById(x); return { sh: o.scrollHeight, ch: o.clientHeight }; }, id);
    expect(r.sh, id).toBeLessThanOrEqual(r.ch);
  };
  for (const g of GAMES) {
    await boot(page);
    await open(page, g.path);
    await page.waitForFunction((m) => window.G.mode === m, g.mode);
    if (g.name === 'pecio') {
      // el peor caso: los 4 huecos llenos
      await page.evaluate(async () => {
        const [{ genItem, applyGear }, { makeRng }] = await Promise.all([import('/js/pecioLoot.js'), import('/js/rng.js')]);
        const rng = makeRng(5), p = window.G.pecio.player;
        p.gear = { weapon: genItem(rng, 5, { slot: 'weapon' }), plating: genItem(rng, 5, { slot: 'plating' }), mod1: genItem(rng, 5, { slot: 'mod' }), mod2: genItem(rng, 5, { slot: 'mod' }) };
        applyGear(p);
      });
    }
    await page.locator(g.pause).click();
    await expect(page.locator('#pause')).toBeVisible();
    await fits('pause');
  }
  await boot(page);
  await open(page, ['#btnArena', '.arena-map']);
  await arenaUp(page);
  await fits('arenaUp');
  // y con CAMBIAR y VETAR comprados
  await page.evaluate(() => document.querySelectorAll('#arenaUp .au-tools, #arenaUp .au-tools .btn').forEach((e) => e.classList.remove('hidden')));
  await expect(page.locator('#btnAuReroll')).toBeVisible();
  await fits('arenaUp');
});

test('Pecios: cada objeto del equipo se toca en 44 px y no se solapa con el de al lado', async ({ page }) => {
  await boot(page);
  await open(page, ['#btnPecio', '#btnPecioPlay']);
  await page.evaluate(async () => {
    const [{ genItem, applyGear }, { makeRng }] = await Promise.all([import('/js/pecioLoot.js'), import('/js/rng.js')]);
    const rng = makeRng(5), s = window.G.pecio;
    s.player.gear = { weapon: genItem(rng, 5, { slot: 'weapon' }), plating: genItem(rng, 5, { slot: 'plating' }), mod1: genItem(rng, 5, { slot: 'mod' }), mod2: genItem(rng, 5, { slot: 'mod' }) };
    applyGear(s.player);
    s.hudSig = null;
  });
  await expect(page.locator('#pcGear .pg-it')).toHaveCount(4);
  const r = await page.evaluate(() => [...document.querySelectorAll('#pcGear .pg-it')].map((e) => {
    const b = e.getBoundingClientRect(), cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    // elementFromPoint redondea a píxeles enteros: de −22 a +21 son los 44
    const hit = (dx, dy) => document.elementFromPoint(cx + dx, cy + dy) === e;
    return { cx, all: [[-22, 0], [21, 0], [0, -22], [0, 21], [-22, -22], [21, 21], [-22, 21], [21, -22]].every(([x, y]) => hit(x, y)), over: hit(22, 0) || hit(-23, 0) };
  }));
  for (const x of r) { expect(x.all).toBe(true); expect(x.over).toBe(false); }
  for (let i = 1; i < r.length; i++) expect(r[i].cx - r[i - 1].cx).toBeGreaterThanOrEqual(44);
});

test('ABANDONAR sin segundo toque donde no se pierde nada: Galaxia y sin fin de Arena y Pecios', async ({ page }) => {
  const errors = trackErrors(page);
  await boot(page);
  await open(page, ['#btnGalaxy', '#btnGalGo', '#spacePause', '#btnQuit']);
  await expect(page.locator('#menu')).toBeVisible();
  await open(page, ['#btnArena', '.arena-map']);
  await page.waitForFunction(() => window.G.mode === 'arena');
  await page.evaluate(() => { window.G.arena.endless = true; window.G.arena.time = 700; });
  await open(page, ['#arenaPause', '#btnQuit']);
  await expect(page.locator('#arenaEnd')).toBeVisible();
  await boot(page);
  await open(page, ['#btnPecio', '#btnPecioPlay']);
  await page.waitForFunction(() => window.G.mode === 'pecio');
  await page.evaluate(() => { window.G.pecio.endless = true; });
  await open(page, ['#pcPause', '#btnQuit']);
  await expect(page.locator('#pecioEnd')).toBeVisible({ timeout: 15000 });
  expect(errors).toEqual([]);
});

test('estación: aguanta una letra más ancha (otras fuentes) sin salirse, con REPARAR a la vista', async ({ page }) => {
  for (const w of [360, 375, 812]) {
    await page.setViewportSize({ width: w, height: w === 812 ? 375 : 700 });
    await boot(page);
    await open(page, ['#btnGalaxy', '#btnGalGo']);
    await page.waitForFunction(() => window.G.mode === 'galaxy');
    await page.evaluate(() => { const sp = window.G.space; sp.ship.hull = 20; sp.ship.pos = { ...sp.sys.station.pos, y: sp.sys.station.pos.y + 40 }; window.D.step(0.3); document.getElementById('btnDock').click(); });
    await expect(page.locator('#btnRepair')).toBeVisible();
    await page.addStyleTag({ content: '#station * { letter-spacing: .05em !important; }' });
    for (const t of ['market', 'ship', 'craft', 'jobs', 'faction', 'fleet']) {
      await page.locator(`[data-st-tab="${t}"]`).click();
      expect((await page.evaluate(auditInPage)).filter((m) => /lados|fuera/.test(m)), `${w} ${t}`).toEqual([]);
    }
    const cut = await page.evaluate(() => ['btnUndock', 'btnRepair'].filter((id) => { const e = document.getElementById(id); return e.scrollWidth > e.clientWidth + 1; }));
    expect(cut, `${w}`).toEqual([]);
  }
});

// VENTANA A 0 PX (la app se abre oculta o minimizada): antes, cada fotograma lanzaba un error de drawImage
test('ui: con la ventana a 0 px no salen errores y al volver se redibuja', async ({ page }) => {
  const errors = trackErrors(page);
  await boot(page);
  const r = await page.evaluate(async () => {
    const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
    const dW = Object.getOwnPropertyDescriptor(window, 'innerWidth'), dH = Object.getOwnPropertyDescriptor(window, 'innerHeight');
    Object.defineProperty(window, 'innerWidth', { configurable: true, get: () => 0 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => 0 });
    dispatchEvent(new Event('resize'));
    await wait(500);
    const zero = document.getElementById('game').width;
    Object.defineProperty(window, 'innerWidth', dW);
    Object.defineProperty(window, 'innerHeight', dH);
    dispatchEvent(new Event('resize'));
    await wait(300);
    return { zero, back: document.getElementById('game').width };
  });
  expect(r.zero).toBe(0);
  expect(r.back).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});
