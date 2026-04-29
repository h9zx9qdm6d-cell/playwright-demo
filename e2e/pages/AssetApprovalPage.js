// e2e/pages/AssetApprovalPage.js
const { expect } = require('@playwright/test');

class AssetApprovalPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('合同编号');
    this.searchButton = page.getByRole('button', { name: '查询' });
    this.approveButton = page.getByRole('button', { name: '通过' });
    this.rejectButton = page.getByRole('button', { name: '驳回' });
    this.successToast = page.getByText('审批通过');
  }

  async goto() {
    await this.page.goto('/asset/approval/list');
    await this.page.waitForLoadState('networkidle');
  }

  async searchContract(contractNo) {
    await this.searchInput.fill(contractNo);
    await this.searchButton.click();
    await this.page.waitForTimeout(1000);
  }

  async approveContract(contractNo) {
    await this.searchContract(contractNo);
    await this.approveButton.click();
  }

  async assertApproveSuccess() {
    await expect(this.successToast).toBeVisible({ timeout: 10000 });
  }
}

module.exports = { AssetApprovalPage };