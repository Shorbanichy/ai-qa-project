require('dotenv').config({ quiet: true });
const { defineConfig, devices } = require('@playwright/test');
const state = 'playwright/.auth/user.json';

module.exports = defineConfig({
  testDir: './tests',
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://thinking-tester-contact-list.herokuapp.com',
    screenshot: 'only-on-failure',
    trace: 'off', // traces would put the password into a public artifact
  },
  projects: [
    { name: 'setup', testDir: './src/fixtures', testMatch: 'auth.setup.js' },
    { name: 'api', testMatch: 'api/**/*.spec.js' },
    { name: 'chromium', testMatch: 'ui/**/*.spec.js', dependencies: ['setup'], use: { ...devices['Desktop Chrome'], storageState: state } },
    { name: 'firefox', testMatch: 'ui/**/*.spec.js', grep: /@P1/, dependencies: ['setup'], use: { ...devices['Desktop Firefox'], storageState: state } },
    { name: 'webkit', testMatch: 'ui/**/*.spec.js', grep: /@P1/, dependencies: ['setup'], use: { ...devices['Desktop Safari'], storageState: state } },
  ],
});
