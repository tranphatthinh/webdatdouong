const express = require('express');
const router = express.Router();
const Voucher = require('../models/Voucher');
const { authenticate, isAdmin } = require('../middleware/auth');

// Lấy voucher còn hiệu lực
router.get('/', async (req, res) => {
  try {
    const vouchers = await Voucher.find({ 
      active: true, 
      expiryDate: { $gt: new Date() },
      $expr: { $lt: ['$usedCount', '$usageLimit'] }
    });
    res.json(vouchers);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi lấy voucher', error: error.message });
  }
});

// Kiểm tra voucher
router.post('/validate', authenticate, async (req, res) => {
  try {
    const { code, orderAmount } = req.body;
    const voucher = await Voucher.findOne({ code, active: true });
    
    if (!voucher) return res.status(404).json({ message: 'Voucher không tồn tại' });
    if (voucher.expiryDate < new Date()) return res.status(400).json({ message: 'Voucher đã hết hạn' });
    if (voucher.usedCount >= voucher.usageLimit) return res.status(400).json({ message: 'Voucher đã hết lượt sử dụng' });
    if (orderAmount < voucher.minOrderAmount) return res.status(400).json({ message: `Đơn hàng tối thiểu ${voucher.minOrderAmount}đ` });
    
    const discount = Math.min((orderAmount * voucher.discountPercent) / 100, voucher.maxDiscount || Infinity);
    res.json({ valid: true, discount, voucher });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi kiểm tra voucher', error: error.message });
  }
});

// Tạo voucher (Admin)
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const voucher = new Voucher(req.body);
    await voucher.save();
    res.status(201).json(voucher);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi tạo voucher', error: error.message });
  }
});

module.exports = router;
