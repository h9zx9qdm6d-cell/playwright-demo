// e2e/pages/AssetContractPage.js
const { expect } = require('@playwright/test');

class AssetContractPage {
  constructor(page) {
    this.page = page;
    this.contractNoInput = page.locator('#contractNo');
    this.debtorNameInput = page.locator('#debtorName');
    this.assetNameInput = page.locator('#assetName');
    this.amountInput = page.locator('#amount');
    this.submitButton = page.locator('button[type="submit"]');
    this.successToast = page.locator('#toast');
  }

  async goto() {
    await this.page.goto('http://localhost:3000/contract-create.html');
  }

  async createContract(contractNo, debtorName, assetName, amount) {
    await this.contractNoInput.fill(contractNo);
    await this.debtorNameInput.fill(debtorName);
    await this.assetNameInput.fill(assetName);
    await this.amountInput.fill(String(amount));
    await this.submitButton.click();
  }

  async assertCreateSuccess() {
    await expect(this.successToast).toBeVisible({ timeout: 10000 });
  }
}

module.exports = { AssetContractPage };