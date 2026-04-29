// e2e/specs/E2E-001-full-process.spec.js
const { test, expect } = require('@playwright/test');

test.describe('E2E-001 完整资产处置流程（Mock版）', () => {
  const contractNo = `E2E_001_${Date.now()}`;
  const debtorName = `测试债务人_${Date.now()}`;
  const assetName = `测试资产_${Date.now()}`;
  const amount = 100000;

  test('完整流程：创建 → 审批 → 入库 → 处置', async ({ page }) => {
    // ========== 步骤1：客户经理创建协议 ==========
    console.log('📝 步骤1：创建抵债协议');
    await page.goto('http://localhost:3000/contract-create.html');
    
    await page.fill('#contractNo', contractNo);
    await page.fill('#debtorName', debtorName);
    await page.fill('#assetName', assetName);
    await page.fill('#amount', String(amount));
    await page.click('button[type="submit"]');
    
    // 验证创建成功
    await expect(page.locator('#toast')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#toast')).toHaveText('创建成功');
    console.log(`   ✅ 协议创建成功: ${contractNo}`);
    
    // ========== 步骤2：法务审批通过 ==========
    console.log('📝 步骤2：法务审批协议');
    await page.goto('http://localhost:3000/approval-list.html');
    
    // 等待列表加载
    await page.waitForTimeout(2000);
    
    // 监听并处理审批弹窗
    const approveDialogPromise = page.waitForEvent('dialog');
    await page.click(`button[onclick*="${contractNo}"]`);
    const approveDialog = await approveDialogPromise;
    expect(approveDialog.message()).toContain('审批通过');
    await approveDialog.accept();
    
    // 等待列表刷新
    await page.waitForTimeout(1500);
    console.log('   ✅ 法务审批通过');
    
    // ========== 步骤3：资产员入库 ==========
    console.log('📝 步骤3：资产员入库');
    await page.goto('http://localhost:3000/storage-list.html');
    
    await page.waitForTimeout(2000);
    
    // 监听并处理入库弹窗
    const storageDialogPromise = page.waitForEvent('dialog');
    await page.click(`button[onclick*="${contractNo}"]`);
    const storageDialog = await storageDialogPromise;
    expect(storageDialog.message()).toContain('入库成功');
    await storageDialog.accept();
    
    await page.waitForTimeout(1500);
    console.log('   ✅ 资产入库成功');
    
    // ========== 步骤4：财务处置回款 ==========
    console.log('📝 步骤4：财务处置回款');
    await page.goto('http://localhost:3000/disposal-list.html');
    
    await page.waitForTimeout(2000);
    
    // 填写处置金额
    const disposalAmount = amount - 5000;
    await page.fill(`#amount_${contractNo}`, String(disposalAmount));
    
    // 监听并处理处置弹窗
    const disposalDialogPromise = page.waitForEvent('dialog');
    await page.click(`button[onclick*="${contractNo}"]`);
    const disposalDialog = await disposalDialogPromise;
    expect(disposalDialog.message()).toContain('处置完成');
    await disposalDialog.accept();
    
    await page.waitForTimeout(1500);
    console.log('   ✅ 处置回款完成');
    
    // ========== 最终验证 ==========
    console.log('📝 验证最终状态');
    const finalButton = await page.locator(`button[onclick*="${contractNo}"]`).count();
    expect(finalButton).toBe(0);
    
    console.log('\n🎉 E2E-001 完整流程测试通过！');
    console.log(`   合同号: ${contractNo}`);
    console.log(`   评估金额: ${amount}`);
    console.log(`   处置金额: ${disposalAmount}`);
  });
});