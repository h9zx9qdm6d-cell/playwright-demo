// e2e/mock-server.js
const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'mock-pages')));

// ============ 模拟数据库 ============
const assets = new Map();
let assetId = 1;

// 辅助函数：根据合同号查找资产
function findAssetByContractNo(contractNo) {
  for (const [id, asset] of assets.entries()) {
    if (asset.contractNo === contractNo) {
      return { id, asset };
    }
  }
  return null;
}

// ============ API 路由 ============

// 创建协议
app.post('/api/asset/contract', (req, res) => {
  const { contractNo, debtorName, assetName, amount } = req.body;
  
  if (!contractNo || !debtorName || !assetName || !amount) {
    return res.status(400).json({ code: 400, message: '参数不完整' });
  }
  
  // 检查合同号是否已存在
  const existing = findAssetByContractNo(contractNo);
  if (existing) {
    return res.status(400).json({ code: 400, message: '合同号已存在' });
  }
  
  const id = assetId++;
  assets.set(id, {
    id,
    contractNo,
    debtorName,
    assetName,
    amount: parseInt(amount),
    status: 'PENDING_APPROVAL',
    createdAt: new Date().toISOString()
  });
  
  res.json({ code: 0, message: '创建成功', data: { id } });
});

// 查询单个协议（按合同号）
app.get('/api/asset/contract', (req, res) => {
  const { contractNo } = req.query;
  
  if (!contractNo) {
    return res.status(400).json({ code: 400, message: '缺少合同号' });
  }
  
  const result = findAssetByContractNo(contractNo);
  if (result) {
    res.json({ code: 0, data: [result.asset] });
  } else {
    res.json({ code: 0, data: [] });
  }
});

// 获取协议列表（按状态）
app.get('/api/asset/contracts', (req, res) => {
  const { status } = req.query;
  const filtered = Array.from(assets.values()).filter(a => !status || a.status === status);
  res.json({ code: 0, data: filtered });
});

// 获取资产列表（按状态）
app.get('/api/asset/assets', (req, res) => {
  const { status } = req.query;
  const filtered = Array.from(assets.values()).filter(a => !status || a.status === status);
  res.json({ code: 0, data: filtered });
});

// 获取单个资产详情
app.get('/api/asset/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const asset = assets.get(id);
  
  if (asset) {
    res.json({ code: 0, data: asset });
  } else {
    res.status(404).json({ code: 404, message: '未找到' });
  }
});

// 审批通过
app.post('/api/asset/approve', (req, res) => {
  const { contractNo } = req.body;
  
  if (!contractNo) {
    return res.status(400).json({ code: 400, message: '缺少合同号' });
  }
  
  const result = findAssetByContractNo(contractNo);
  if (!result) {
    return res.status(404).json({ code: 404, message: '未找到协议' });
  }
  
  const { asset } = result;
  if (asset.status !== 'PENDING_APPROVAL') {
    return res.status(400).json({ code: 400, message: `状态不正确，当前状态：${asset.status}` });
  }
  
  asset.status = 'APPROVED';
  asset.approvedAt = new Date().toISOString();
  res.json({ code: 0, message: '审批通过' });
});

// 驳回
app.post('/api/asset/reject', (req, res) => {
  const { contractNo, reason } = req.body;
  
  if (!contractNo) {
    return res.status(400).json({ code: 400, message: '缺少合同号' });
  }
  
  const result = findAssetByContractNo(contractNo);
  if (!result) {
    return res.status(404).json({ code: 404, message: '未找到协议' });
  }
  
  const { asset } = result;
  if (asset.status !== 'PENDING_APPROVAL') {
    return res.status(400).json({ code: 400, message: `状态不正确，当前状态：${asset.status}` });
  }
  
  asset.status = 'REJECTED';
  asset.rejectReason = reason || '未填写原因';
  asset.rejectedAt = new Date().toISOString();
  res.json({ code: 0, message: '已驳回' });
});

// 资产入库
app.post('/api/asset/storage', (req, res) => {
  const { contractNo } = req.body;
  
  if (!contractNo) {
    return res.status(400).json({ code: 400, message: '缺少合同号' });
  }
  
  const result = findAssetByContractNo(contractNo);
  if (!result) {
    return res.status(404).json({ code: 404, message: '未找到资产' });
  }
  
  const { asset } = result;
  if (asset.status !== 'APPROVED') {
    return res.status(400).json({ code: 400, message: `状态不正确，当前状态：${asset.status}` });
  }
  
  asset.status = 'IN_STORAGE';
  asset.storageAt = new Date().toISOString();
  res.json({ code: 0, message: '入库成功' });
});

// 处置申请/回款
app.post('/api/asset/disposal', (req, res) => {
  const { contractNo, disposalAmount } = req.body;
  
  if (!contractNo) {
    return res.status(400).json({ code: 400, message: '缺少合同号' });
  }
  
  if (!disposalAmount || disposalAmount <= 0) {
    return res.status(400).json({ code: 400, message: '处置金额必须大于0' });
  }
  
  const result = findAssetByContractNo(contractNo);
  if (!result) {
    return res.status(404).json({ code: 404, message: '未找到资产' });
  }
  
  const { asset } = result;
  if (asset.status !== 'IN_STORAGE') {
    return res.status(400).json({ code: 400, message: `状态不正确，当前状态：${asset.status}` });
  }
  
  // 验证处置金额不能高于评估价
  if (disposalAmount > asset.amount) {
    return res.status(400).json({ 
      code: 400, 
      message: `处置金额(${disposalAmount})不能高于评估价(${asset.amount})` 
    });
  }
  
  asset.status = 'DISPOSAL_DONE';
  asset.disposalAmount = parseInt(disposalAmount);
  asset.disposalDate = new Date().toISOString();
  res.json({ code: 0, message: '处置完成' });
});

// 获取统计数据（可选）
app.get('/api/asset/stats', (req, res) => {
  const stats = {
    total: assets.size,
    PENDING_APPROVAL: 0,
    APPROVED: 0,
    REJECTED: 0,
    IN_STORAGE: 0,
    DISPOSAL_DONE: 0
  };
  
  for (const asset of assets.values()) {
    stats[asset.status] = (stats[asset.status] || 0) + 1;
  }
  
  res.json({ code: 0, data: stats });
});

// 清理测试数据（E2E 专用）
app.delete('/api/test/cleanup/:prefix', (req, res) => {
  const { prefix } = req.params;
  let deletedCount = 0;
  
  for (const [id, asset] of assets.entries()) {
    if (asset.contractNo.startsWith(prefix)) {
      assets.delete(id);
      deletedCount++;
    }
  }
  
  res.json({ code: 0, message: `清理完成，删除了 ${deletedCount} 条数据` });
});

// ============ 启动服务器 ============
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mock 服务器已启动: http://localhost:${PORT}`);
  console.log(`可用页面：`);
  console.log(`  - http://localhost:3000/contract-create.html`);
  console.log(`  - http://localhost:3000/approval-list.html`);
  console.log(`  - http://localhost:3000/storage-list.html`);
  console.log(`  - http://localhost:3000/disposal-list.html`);
});