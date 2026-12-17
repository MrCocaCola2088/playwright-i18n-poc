import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: process.env.BASE_URL || 'https://demo.humanevolution.online', // Replace with your SaaS
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'en-US',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'chromium-es',
      use: {
        ...devices['Desktop Chrome'],
        locale: 'es-ES',
      },
    },
    {
      name: 'chromium-ar',
      use: {
        ...devices['Desktop Chrome'],
        locale: 'ar-SA', // RTL example
      },
    },
  ],
});
