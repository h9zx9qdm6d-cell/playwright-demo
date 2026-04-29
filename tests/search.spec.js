const { test, expect } = require('@playwright/test');

test('搜索测试 - 验证页面可访问', async ({ page }) => {
  console.log('1. 访问搜狗搜索...');
  await page.goto('https://www.sogou.com/web?query=Playwright');
  
  console.log('2. 等待页面加载...');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  console.log('3. 验证页面标题...');
  const title = await page.title();
  console.log(`页面标题: ${title}`);
  
  // 只要页面标题包含"搜狗"或"搜索"就算通过
  const hasTitle = title.includes('搜狗') || title.includes('搜索');
  expect(hasTitle).toBe(true);
  
  console.log('✅ 测试通过');
});