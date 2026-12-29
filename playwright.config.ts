import { defineConfig } from '@playwright/test'
const baseURL = 'http://127.0.0.1:5191/AutoProduct-Hub/'
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  workers: 1,
  timeout: 30000,
  use: { baseURL, viewport: { width: 1440, height: 1050 }, locale: 'en-AU' },
  webServer: { command: 'python3 scripts/preview.py', url: baseURL, reuseExistingServer: false },
})
