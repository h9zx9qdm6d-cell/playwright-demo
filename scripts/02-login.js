const { chromium } = require('playwright');
const fs = require('fs');

// 确保 demo/screenshots 目录存在
if (!fs.existsSync('demo/screenshots')) {
  fs.mkdirSync('demo/screenshots', { recursive: true });
}

(async () => {
  const browser = await chromium.launch({ 
    headless: false,
    args: ['--disable-blink-features=AutomationControlled'] // 避免被检测
  });
  const page = await browser.newPage();
  
  // 方案：直接访问搜索结果页
  const keyword = 'Playwright 教程';
  await page.goto(`https://www.baidu.com/s?wd=${encodeURIComponent(keyword)}`);
  
  // 等待页面稳定
  await page.waitForLoadState('networkidle');
  
  // 验证是否成功
  const title = await page.title();
  console.log(`页面标题: ${title}`);
  
  if (title.includes(keyword) || title.includes('百度搜索')) {
    console.log('✅ 访问成功！');
  }
  
  // 获取搜索结果数量
  const results = await page.$$eval('.result', els => els.length);
  console.log(`搜索结果数: ${results}`);
  
  // 截图
  await page.screenshot({ path: 'demo/screenshots/02-final-success.png', fullPage: true });
  
  console.log('✅ 脚本执行完成！');
  await page.waitForTimeout(2000);
  await browser.close();
})();