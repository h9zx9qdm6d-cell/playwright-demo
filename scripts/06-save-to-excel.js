const { chromium } = require('playwright');
const XLSX = require('xlsx');
const fs = require('fs');

// 确保 demo 目录存在
if (!fs.existsSync('demo')) {
  fs.mkdirSync('demo', { recursive: true });
}

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  console.log('========== 抓取百度搜索结果并保存为Excel ==========\n');
  
  // 访问百度搜索
  console.log('1. 访问百度搜索 "Playwright"...');
  await page.goto('https://www.baidu.com/s?wd=Playwright');
  await page.waitForSelector('.result');
  
  // 提取搜索结果的标题、链接、简介
  console.log('2. 提取搜索结果...');
  const results = await page.$$eval('.result', (elements) => {
    return elements.slice(0, 10).map((el, index) => {
      // 获取标题
      const titleEl = el.querySelector('h3');
      const title = titleEl ? titleEl.innerText.trim() : '无标题';
      
      // 获取链接
      const linkEl = el.querySelector('a');
      const link = linkEl ? linkEl.href : '无链接';
      
      // 获取摘要/简介
      const abstractEl = el.querySelector('.c-abstract');
      const abstract = abstractEl ? abstractEl.innerText.trim() : '无简介';
      
      return {
        序号: index + 1,
        标题: title,
        链接: link,
        简介: abstract
      };
    });
  });
  
  console.log(`✅ 共提取 ${results.length} 条数据\n`);
  
  // 在控制台显示表格
  console.table(results);
  
  // 保存为Excel文件
  console.log('\n3. 保存为Excel文件...');
  const ws = XLSX.utils.json_to_sheet(results);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, '百度搜索结果');
  XLSX.writeFile(wb, 'demo/baidu-search-results.xlsx');
  
  console.log('✅ 已保存为: baidu-search-results.xlsx');
  
  // 也保存一份JSON备份
  const fs = require('fs');
  fs.writeFileSync('demo/baidu-search-results.json', JSON.stringify(results, null, 2));
  console.log('✅ 已保存为: demo/baidu-search-results.json');
  
  console.log('\n========== 完成 ==========');
  console.log('📁 在当前目录找到 baidu-search-results.xlsx，用Excel打开查看');
  
  await page.waitForTimeout(2000);
  await browser.close();
})();