// playwright.config.js
module.exports = {
  // 同时支持两种测试目录
  testDir: './e2e/specs',  // 改：E2E 测试目录
  timeout: 60000,
  retries: 1,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',  // 新增：Mock 服务器地址
    headless: false,  // 改：本地调试用有头模式，CI 时可改为 true
    viewport: { width: 1280, height: 720 },
    screenshot: 'on-failure',
    trace: 'on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
  // 新增：多项目配置（可选）
  projects: [
    { name: 'chromium', use: { ...require('@playwright/test').devices['Desktop Chrome'] } }
  ],
};