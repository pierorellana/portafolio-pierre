import { defineConfig, devices } from '@playwright/test';

/**
 * Pruebas del portafolio.
 *  - visual/    compara píxel a píxel con el prototipo original (Chromium; la home también en Firefox y WebKit)
 *  - parity/    compara estilos computados y keyframes entre prototipo e implementación
 *  - functional interacciones, accesibilidad y regresiones (Chromium, Firefox y WebKit)
 *
 * SITE=dist usa el build de producción (`npm run build`) servido con `npm run preview`.
 */
const useDist = process.env.SITE === 'dist';
const SITE_PORT = useDist ? 4173 : 5173;

export default defineConfig({
  testDir: 'tests',
  timeout: 180_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  // Con cargas paralelas elevadas (varios navegadores, viewports enormes) puede haber carreras puntuales:
  // un reintento las absorbe y el informe las marca como «intermitentes» (flaky), no las oculta.
  retries: 1,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'test-results/report' }]],
  outputDir: 'test-results/artifacts',
  use: {
    baseURL: `http://localhost:${SITE_PORT}`,
    trace: 'retain-on-failure'
  },
  metadata: { siteUrl: `http://localhost:${SITE_PORT}`, referenceUrl: 'http://localhost:4100' },
  webServer: [
    {
      command: useDist
        ? 'node scripts/serve.mjs --preview --port=4173'
        : 'node scripts/serve.mjs --dev --port=5173',
      url: `http://localhost:${SITE_PORT}`,
      reuseExistingServer: true
    },
    {
      command: 'node scripts/serve.mjs --root=reference/prototype --port=4100',
      url: 'http://localhost:4100',
      reuseExistingServer: true
    }
  ],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: /(functional\/.*|visual\/home)\.spec\.js/
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testMatch: /(functional\/.*|visual\/home)\.spec\.js/
    }
  ]
});
