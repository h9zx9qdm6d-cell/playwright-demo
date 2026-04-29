// scripts/07-auto-login.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  console.log('========== 自动登录 + Cookie管理演示 ==========\n');
  
  console.log('1. 访问百度...');
  await page.goto('https://www.baidu.com');
  await page.waitForLoadState('networkidle');
  
  // 保存Cookie到 demo/ 目录
  console.log('\n2. 保存Cookie...');
  const cookies = await context.cookies();
  fs.writeFileSync('demo/cookies.json', JSON.stringify(cookies, null, 2));
  console.log('✅ Cookie已保存到: demo/cookies.json');
  
  // 截图保存到 demo/screenshots/ 目录
  await page.screenshot({ path: 'demo/screenshots/07-login-state.png' });
  console.log('✅ 截图已保存: demo/screenshots/07-login-state.png');
  
  // 使用Cookie自动登录
  console.log('\n3. 使用保存的Cookie自动登录...');
  const newContext = await browser.newContext();
  const savedCookies = JSON.parse(fs.readFileSync('demo/cookies.json'));
  await newContext.addCookies(savedCookies);
  
  const newPage = await newContext.newPage();
  await newPage.goto('https://www.baidu.com');
  await newPage.waitForLoadState('networkidle');
  await newPage.screenshot({ path: 'demo/screenshots/07-auto-login.png' });
  console.log('✅ 截图已保存: demo/screenshots/07-auto-login.png');
  
  console.log('\n========== 文件位置 ==========');
  console.log('📁 demo/cookies.json');
  console.log('📁 demo/screenshots/07-login-state.png');
  console.log('📁 demo/screenshots/07-auto-login.png');
  
  await browser.close();
})();