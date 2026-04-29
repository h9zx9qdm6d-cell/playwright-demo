// e2e/helpers/testDataFactory.js
const { faker } = require('@faker-js/faker');

class TestDataFactory {
  static runId = Date.now().toString();

  static getContractNo(linkId) {
    return `E2E_${linkId}_${this.runId}`;
  }

  static getDebtorName() {
    return `自动化测试_${this.runId}`;
  }

  static getAssetName() {
    return `测试资产_${faker.commerce.productName()}_${this.runId}`;
  }

  static getAmount() {
    return faker.number.int({ min: 10000, max: 1000000 });
  }
}

module.exports = { TestDataFactory };