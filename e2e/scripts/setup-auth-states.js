// e2e/scripts/setup-auth-states.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const AUTH_DIR = path.join(__dirname, '../auth');

async function saveAuthState(page, role, username, password) {
  // 这里替换成你实际的登录逻辑
  await page.goto('/login');
  await page.fill('#username', username);
  await page.fill('#password', password);
  await page.click('#login-btn');
  await page.waitForNavigation();

  await page.context().storageState({ path: `${AUTH_DIR}/${role}.json` });
  console.log(`✅ ${role} 登录态已保存`);
}

async function setup() {
  if (!fs.existsSync(AUTH_DIR)) {
    fs.mkdirSync(AUTH_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();

  const roles = [
    { role: 'manager', user: 'manager@test.com', pwd: '123456' },
    { role: 'legal', user: 'legal@test.com', pwd: '123456' },
    { role: 'asset-keeper', user: 'keeper@test.com', pwd: '123456' },
    { role: 'finance', user: 'finance@test.com', pwd: '123456' }
  ];

  for (const { role, user, pwd } of roles) {
    const page = await context.newPage();
    await saveAuthState(page, role, user, pwd);
  }

  await browser.close();
  console.log('🎉 所有登录态生成完成');
}

setup().catch(console.error);