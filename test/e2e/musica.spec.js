// MÚSICA sin cortes, en un navegador de verdad: el sidechain del bombo nunca deja el bajo hundido
import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

test('el bajo y los pads no se quedan agachados: con bombos seguidos vuelven antes del siguiente', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/?debug&nosw');
  await page.waitForFunction(() => !!window.G);
  await page.mouse.click(50, 50); // el primer toque enciende el audio
  const r = await page.evaluate(async () => {
    const a = await import('/js/audio.js');
    a.unlockAudio();
    a.setSound(true);
    // la canción de jefe de Pecios: bombos cada 2-3 semicorcheas (la que más cortaba)
    a.music.pecio = 3;
    a.music.intensity = 3;
    a.musicStart('pecio');
    await new Promise((res) => setTimeout(res, 1500));
    const xs = [];
    for (let i = 0; i < 150; i++) { xs.push(a.duckLevel()); await new Promise((res) => setTimeout(res, 20)); }
    return { playing: a.music.playing, low: xs.filter((v) => v < 0.6).length / xs.length, min: Math.min(...xs), avg: xs.reduce((s, v) => s + v, 0) / xs.length };
  });
  expect(r.playing).toBe('pecioBoss');
  // antes del arreglo se quedaba por debajo de 0,6 casi todo el tiempo (0,25 medio compás)
  expect(r.low).toBeLessThan(0.25);
  expect(r.avg).toBeGreaterThan(0.8);
  expect(errors).toEqual([]);
});

// PORTADA: el toque que la quita enciende el audio y el menú ya suena
const SAVE = 'overdrive-save-v1';
const seed = (page, settings) => page.addInitScript(([k, s]) => localStorage.setItem(k, JSON.stringify({ v: 6, runs: 5, settings: s })), [SAVE, settings]);
const audio = (page) => page.evaluate(async () => { const a = await import('/js/audio.js'); return { state: a.audioState(), song: a.music.playing }; });

test.describe('portada', () => {
  test.use({ hasTouch: true });
  test('al abrir sale la portada; con el primer toque se va y suena el menú', async ({ page }) => {
    const errors = trackErrors(page);
    await seed(page, { sound: true, musicVol: 0.7 });
    // como en el móvil: el audio no corre hasta que alguien toca de verdad
    await page.addInitScript(() => {
      const res = AudioContext.prototype.resume;
      Object.defineProperty(AudioContext.prototype, 'state', { get() { return this._ok ? 'running' : 'suspended'; } });
      AudioContext.prototype.resume = function wake() {
        if (!navigator.userActivation.isActive) return Promise.reject(new Error('sin gesto'));
        this._ok = true;
        return res.call(this);
      };
    });
    await page.goto('/?debug&nosw&splash');
    await expect(page.locator('#splash.ask')).toBeVisible();
    expect((await audio(page)).state).not.toBe('running');
    await page.touchscreen.tap(180, 300);
    await expect(page.locator('#splash')).toHaveCount(0);
    await expect.poll(async () => (await audio(page)).state).toBe('running');
    await expect.poll(async () => (await audio(page)).song).toBe('menu');
    await expect(page.locator('#menu')).toBeVisible(); // el toque no abrió nada de debajo
    expect(errors).toEqual([]);
  });

  test('sin sonido no hay portada; y sin ella, un toque en un hueco también despierta el audio', async ({ page }) => {
    await seed(page, { sound: false });
    await page.goto('/?debug&nosw&splash');
    await page.waitForFunction(() => !!window.G);
    await expect(page.locator('#splash')).toHaveCount(0);
    await page.touchscreen.tap(5, 5);
    await expect.poll(async () => (await audio(page)).state).toBe('running');
  });

  test('si el sistema deja sonar solo, la portada se va sin tocar', async ({ page }) => {
    await seed(page, { sound: true });
    await page.addInitScript(() => Object.defineProperty(AudioContext.prototype, 'state', { get: () => 'running' }));
    await page.goto('/?debug&nosw&splash');
    await expect(page.locator('#splash')).toHaveCount(0);
  });
});
