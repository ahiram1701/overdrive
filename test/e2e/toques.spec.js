// TOQUES QUE ATRAVIESAN: lo que sale en pantalla mientras tienes el dedo puesto no se pulsa al levantarlo
// (ni al soltar una tecla que ya estaba apretada). Toques de verdad, con el protocolo del navegador.
import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const SAVE = 'overdrive-save-v1';
test.use({ hasTouch: true, viewport: { width: 375, height: 812 } });

async function boot(page, query = '') {
  await page.addInitScript(([k]) => localStorage.setItem(k, JSON.stringify({ v: 6, runs: 5, settings: { sound: false }, story: { seen: { 0: true } } })), [SAVE]);
  await page.goto(`/?debug&nosw&seed=3${query}`);
  await page.waitForFunction(() => !!window.G);
}
const finger = async (page) => {
  const cdp = await page.context().newCDPSession(page);
  return {
    down: (x, y) => cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }),
    up: () => cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }),
  };
};
const centre = async (loc) => { const b = await loc.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
const LINES = [['guia', 'Un consejo de prueba.']];

test('un consejo que sale con el dedo puesto no se cierra al levantarlo; luego, un toque sí lo cierra', async ({ page }) => {
  const errors = trackErrors(page);
  await boot(page, '&tips');
  const dlg = page.locator('#dialog');
  // dónde sale ENTENDIDO
  await page.evaluate(async (l) => (await import('/js/ui.js')).ui.showDialog(l), LINES);
  const [x, y] = await centre(page.locator('#btnDialog'));
  await page.locator('#btnDialog').click();
  await expect(dlg).toBeHidden();
  // el dedo ya está ahí cuando sale
  const f = await finger(page);
  await f.down(x, y);
  await page.evaluate(async (l) => (await import('/js/ui.js')).ui.showDialog(l), LINES);
  await page.waitForTimeout(120);
  await f.up();
  await page.waitForTimeout(200);
  await expect(dlg).toBeVisible();
  // un toque nuevo, de los de verdad, sí lo cierra
  await page.touchscreen.tap(x, y);
  await expect(dlg).toBeHidden();
  expect(errors).toEqual([]);
});

test('al soltar Espacio (venías disparando) sobre un consejo recién salido, no se cierra', async ({ page }) => {
  await boot(page, '&tips');
  await page.keyboard.down('Space');
  await page.evaluate(async (l) => (await import('/js/ui.js')).ui.showDialog(l), LINES);
  await page.waitForTimeout(100);
  await page.keyboard.up('Space');
  await page.waitForTimeout(150);
  await expect(page.locator('#dialog')).toBeVisible();
  await page.keyboard.press('Space'); // una pulsación nueva sí
  await expect(page.locator('#dialog')).toBeHidden();
});

test('pierdes con el dedo encima de REINTENTAR: al levantarlo (aunque sea tarde) no reinicia', async ({ page }) => {
  const errors = trackErrors(page);
  await boot(page);
  await page.locator('#btnRunner').click();
  await page.locator('#btnPlay').click();
  await page.waitForFunction(() => window.G.mode === 'play');
  const die = () => page.evaluate(() => { const r = window.G.run; r.shields = 0; r.extraLife = 0; for (let i = 0; i < 2000 && window.G.mode === 'play'; i++) window.D.step(0.1); for (let i = 0; i < 40 && window.G.mode !== 'dead'; i++) window.D.step(0.1); });
  await page.evaluate(() => { window.G.manual = true; });
  await die();
  await expect(page.locator('#death')).toBeVisible();
  const [x, y] = await centre(page.locator('#btnDeathRetry'));
  await page.waitForTimeout(750); // (REINTENTAR no hace caso los primeros 0,7 s)
  await page.locator('#btnDeathRetry').click();
  await page.waitForFunction(() => window.G.mode === 'play' || window.G.mode === 'cards');
  if (await page.evaluate(() => window.G.mode === 'cards')) await page.locator('#cards .card').first().click();
  await page.waitForFunction(() => window.G.mode === 'play');
  // otra partida: el dedo está apoyado cuando sale la pantalla final
  const f = await finger(page);
  await f.down(x, y);
  await die();
  await expect(page.locator('#death')).toBeVisible();
  await page.waitForTimeout(800); // (pasado el margen de 0,7 s de REINTENTAR: aquí manda que el toque empezó antes)
  await f.up();
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.G.mode)).toBe('dead');
  expect(errors).toEqual([]);
});
