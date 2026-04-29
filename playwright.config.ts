// playwright.config.js
module.exports = {
  testDir: './tests',
  timeout: 60000,
  retries: 1,
  reporter: 'html',  // 必须有，否则报告不生成
  use: {
    headless: true,  // CI环境必须用无头模式
    viewport: { width: 1280, height: 720 },
    screenshot: 'on-failure',
    trace: 'on-failure',
  },
};