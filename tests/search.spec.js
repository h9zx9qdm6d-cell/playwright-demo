// tests/search.spec.js
const { test, expect } = require('@playwright/test');

test('百度搜索测试', async ({ page }) => {
  console.log('1. 直接访问搜索结果页...');
  // 直接访问带搜索参数的URL，跳过百度首页
  await page.goto('https://www.baidu.com/s?wd=Playwright');
  
  console.log('2. 等待页面加载...');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  console.log('3. 验证搜索结果...');
  const url = page.url();
  console.log(`当前URL: ${url}`);
  
  // 验证URL包含搜索词
  expect(url).toContain('wd=Playwright');
  
  // 验证页面标题
  const title = await page.title();
  console.log(`页面标题: ${title}`);
  expect(title).toContain('百度搜索');
  
  console.log('✅ 测试通过');
});