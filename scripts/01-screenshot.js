const { chromium } = require('playwright');
const fs = require('fs');

// 确保 demo/screenshots 目录存在
if (!fs.existsSync('demo/screenshots')) {
  fs.mkdirSync('demo/screenshots', { recursive: true });
}

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  await page.goto('https://www.baidu.com');
  
  // 1. 全屏截图
  await page.screenshot({ path: 'demo/screenshots/01-fullpage.png', fullPage: true });
  console.log('✅ 全屏截图已保存');
  
  // 2. 元素截图
  const logo = await page.$('#lg');
  await logo.screenshot({ path: 'demo/screenshots/01-logo.png' });
  console.log('✅ Logo截图已保存');
  
  // 3. 指定区域截图
  await page.screenshot({ 
    path: 'demo/screenshots/01-clip.png',
    clip: { x: 0, y: 0, width: 800, height: 600 }
  });
  console.log('✅ 区域截图已保存');
  
  await browser.close();
})();