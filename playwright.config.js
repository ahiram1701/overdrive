import { defineConfig } from '@playwright/test';

const CI = !!process.env.CI;

export default defineConfig({
  testDir: 'test/e2e',
  timeout: 180_000,
  fullyParallel: true,
  forbidOnly: CI,
  // el juego es determinista con ?seed, así que un fallo es un fallo real: sin reintentos
  retries: 0,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    browserName: 'chromium',
    viewport: { width: 375, height: 812 },
    deviceScaleFactor: 2,
    hasTouch: true,
    // también desactiva las animaciones infinitas de la UI, que impedirían hacer clic de forma estable
    contextOptions: { reducedMotion: 'reduce' },
    // el audio puede sonar sin tocar nada: así la PORTADA («toca para empezar») se va sola siempre. Si no, tras
    // un page.reload() a veces Chromium no deja sonar, la portada se queda esperando un toque y tapa el botón que
    // la prueba quería pulsar (fallos al azar en el Hangar). Las pruebas de la portada simulan el bloqueo del móvil.
    launchOptions: { args: ['--autoplay-policy=no-user-gesture-required'] },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npx http-server -p 4173 -c-1 -s .',
    url: 'http://localhost:4173',
    reuseExistingServer: !CI,
  },
});
