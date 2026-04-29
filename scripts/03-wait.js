// scripts/03-with-screenshot.js
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  // 确保 screenshots 文件夹存在
  const fs = require('fs');
  if (!fs.existsSync('demo/screenshots')) {
    fs.mkdirSync('demo/screenshots', { recursive: true });
  }
  
  console.log('1. 无等待截图...');
  await page.goto('https://www.baidu.com/s?wd=Playwright');
  await page.screenshot({ path: 'demo/screenshots/03-no-wait.png' });
  console.log('   ✅ 已保存: screenshots/03-no-wait.png');
  
  console.log('2. 有等待截图...');
  await page.goto('https://www.baidu.com/s?wd=Playwright');
  await page.waitForSelector('.result');
  await page.screenshot({ path: 'demo/screenshots/03-with-wait.png' });
  console.log('   ✅ 已保存: screenshots/03-with-wait.png');
  
  console.log('\n📁 请打开 screenshots 文件夹对比两张图片：');
  console.log('   - 03-no-wait.png：可能空白或不完整');
  console.log('   - 03-with-wait.png：完整搜索结果');
  
  await browser.close();
})();