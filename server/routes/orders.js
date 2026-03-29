const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Voucher = require('../models/Voucher');
const { authenticate, isAdmin } = require('../middleware/auth');

// Tạo đơn hàng
router.post('/', authenticate, async (req, res) => {
  try {
    const { items, totalAmount, voucherCode, shippingAddress, phone } = req.body;
    let discount = 0;
    
    if (voucherCode) {
      const voucher = await Voucher.findOne({ code: voucherCode, active: true });
      if (voucher && voucher.expiryDate > new Date() && voucher.usedCount < voucher.usageLimit) {
        if (totalAmount >= voucher.minOrderAmount) {
          discount = Math.min((totalAmount * voucher.discountPercent) / 100, voucher.maxDiscount || Infinity);
          voucher.usedCount += 1;
          await voucher.save();
        }
      }
    }
    
    const order = new Order({
      userId: req.user.id,
      items,
      totalAmount: totalAmount - discount,
      voucherCode,
      discount,
      shippingAddress,
      phone
    });
    
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi tạo đơn hàng', error: error.message });
  }
});

// Lấy đơn hàng của user
router.get('/my-orders', authenticate, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi lấy đơn hàng', error: error.message });
  }
});

// Lấy tất cả đơn hàng (Admin)
router.get('/', authenticate, isAdmin, async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi lấy đơn hàng', error: error.message });
  }
});

// Cập nhật trạng thái đơn hàng (Admin)
router.put('/:id/status', authenticate, isAdmin, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi cập nhật đơn hàng', error: error.message });
  }
});

module.exports = router;
