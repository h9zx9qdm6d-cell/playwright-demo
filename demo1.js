const { chromium } = require('playwright'); // 引入 Chromium 浏览器

(async () => {
  // 1. 启动浏览器（headless: false 显示界面，方便调试）
  const browser = await chromium.launch({ headless: false });
  
  // 2. 创建新页面
  const page = await browser.newPage();
  
  // 3. 跳转到百度
  await page.goto('https://www.baidu.com');
  
  // 4. 截图保存
  await page.screenshot({ path: 'demo/screenshots/baidu.png' });
  
  // 5. 等待 2 秒，让你看到效果（非必须）
  await page.waitForTimeout(2000);
  
  // 6. 关闭浏览器
  await browser.close();
})();