// tests/search.spec.js
const { test, expect } = require('@playwright/test');

test('搜索测试 - 用搜狗代替百度', async ({ page }) => {
  console.log('1. 访问搜狗搜索...');
  await page.goto('https://www.sogou.com/web?query=Playwright');
  
  console.log('2. 等待页面加载...');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('3. 验证搜索结果...');
  const bodyText = await page.textContent('body');
  const hasResults = bodyText.includes('Playwright');
  
  expect(hasResults).toBe(true);
  console.log('✅ 测试通过');
});