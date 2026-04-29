const { chromium } = require('playwright');
const fs = require('fs');

// 确保 demo/screenshots 目录存在
if (!fs.existsSync('demo/screenshots')) {
  fs.mkdirSync('demo/screenshots', { recursive: true });
}

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  
  console.log('========== 多页面操作演示 ==========\n');
  
  // ===== 页面1：百度搜索 =====
  console.log('【页面1】打开百度...');
  const page1 = await context.newPage();
  await page1.goto('https://www.baidu.com/s?wd=Playwright');
  await page1.waitForSelector('.result');
  const title1 = await page1.title();
  console.log(`百度标题: ${title1}`);
  
  // ===== 页面2：搜狗搜索 =====
  console.log('\n【页面2】打开搜狗...');
  const page2 = await context.newPage();
  await page2.goto('https://www.sogou.com/web?query=Playwright');
  await page2.waitForSelector('.vrwrap');
  const title2 = await page2.title();
  console.log(`搜狗标题: ${title2}`);
  
  // ===== 页面3：360搜索 =====
  console.log('\n【页面3】打开360搜索...');
  const page3 = await context.newPage();
  await page3.goto('https://www.so.com/s?q=Playwright');
  await page3.waitForSelector('.res-list');
  const title3 = await page3.title();
  console.log(`360搜索标题: ${title3}`);
  
  // ===== 同时获取三个页面的搜索结果数量 =====
  console.log('\n========== 提取搜索结果数量 ==========');
  
  const baiduCount = await page1.$$eval('.result', els => els.length);
  console.log(`百度搜索结果数: ${baiduCount}`);
  
  const sogouCount = await page2.$$eval('.vrwrap', els => els.length);
  console.log(`搜狗搜索结果数: ${sogouCount}`);
  
  const soCount = await page3.$$eval('.res-list', els => els.length);
  console.log(`360搜索结果数: ${soCount}`);
  
  // ===== 截图保存 =====
  console.log('\n========== 保存截图 ==========');
  await page1.screenshot({ path: 'demo/screenshots/05-page1-baidu.png' });
  console.log('✅ 已保存: 05-page1-baidu.png');
  
  await page2.screenshot({ path: 'demo/screenshots/05-page2-sogou.png' });
  console.log('✅ 已保存: 05-page2-sogou.png');
  
  await page3.screenshot({ path: 'demo/screenshots/05-page3-so.png' });
  console.log('✅ 已保存: 05-page3-so.png');
  
  console.log('\n========== 演示完成 ==========');
  console.log('✅ 3个国内搜索引擎同时操作，互不干扰');
  
  await page1.waitForTimeout(2000);
  await browser.close();
})();