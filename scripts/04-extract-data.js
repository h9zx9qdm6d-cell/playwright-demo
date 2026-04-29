// scripts/04-extract-data.js
const { chromium } = require('playwright');
const fs = require('fs');

// 确保 demo 目录存在
if (!fs.existsSync('demo')) {
  fs.mkdirSync('demo', { recursive: true });
}

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('访问百度搜索 "Playwright"...');
  await page.goto('https://www.baidu.com/s?wd=Playwright');
  await page.waitForSelector('.result');
  
  // 提取前5条搜索结果的标题和链接
  const results = await page.$$eval('.result', (elements) => {
    return elements.slice(0, 5).map(el => {
      const titleEl = el.querySelector('h3');
      const linkEl = el.querySelector('a');
      return {
        标题: titleEl ? titleEl.innerText.trim() : '无标题',
        链接: linkEl ? linkEl.href : '无链接'
      };
    });
  });
  
  // 表格形式显示
  console.table(results);
  
  // 保存为JSON文件
  const fs = require('fs');
  fs.writeFileSync('demo/search-results.json', JSON.stringify(results, null, 2));
  console.log('\n✅ 数据已保存到 demo/search-results.json');
  
  await browser.close();
})();