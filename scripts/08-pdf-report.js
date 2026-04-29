// scripts/08-pdf-report.js
const { chromium } = require('playwright');

(async () => {
  // 改用有头模式，确保加载完成
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('========== 网页保存为PDF演示 ==========\n');
  
  // 1. 访问百度搜索结果页
  console.log('1. 访问百度搜索 "Playwright"...');
  await page.goto('https://www.baidu.com/s?wd=Playwright');
  
  // 等待页面完全加载
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  // 确认结果存在
  const hasResults = await page.$('.result');
  if (hasResults) {
    console.log('✅ 页面加载完成');
  } else {
    console.log('⚠️ 未找到搜索结果，继续尝试...');
  }
  
  // 2. 保存为PDF
  console.log('\n2. 保存为PDF...');
  await page.pdf({
    path: 'demo/08-baidu-search.pdf',
    format: 'A4',
    printBackground: true,
    margin: {
      top: '20px',
      bottom: '20px',
      left: '20px',
      right: '20px'
    }
  });
  console.log('✅ PDF已保存: demo/08-baidu-search.pdf');
  
  // 3. 截图
  console.log('\n3. 保存截图...');
  await page.screenshot({ path: 'demo/screenshots/08-page-screenshot.png', fullPage: true });
  console.log('✅ 截图已保存: demo/screenshots/08-page-screenshot.png');
  
  console.log('\n========== 完成 ==========');
  console.log('📁 demo/08-baidu-search.pdf');
  console.log('📁 demo/screenshots/08-page-screenshot.png');
  
  await page.waitForTimeout(2000);
  await browser.close();
})();