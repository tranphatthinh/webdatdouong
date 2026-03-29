const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');

// Giỏ hàng lưu trong memory (có thể chuyển sang MongoDB nếu cần)
const carts = new Map();

// Lấy giỏ hàng
router.get('/', authenticate, (req, res) => {
  const cart = carts.get(req.user.id) || [];
  res.json(cart);
});

// Thêm vào giỏ hàng
router.post('/', authenticate, (req, res) => {
  const { productId, name, price, quantity, image } = req.body;
  const userId = req.user.id;
  let cart = carts.get(userId) || [];
  
  const existingItem = cart.find(item => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId, name, price, quantity, image });
  }
  
  carts.set(userId, cart);
  res.json(cart);
});

// Cập nhật số lượng
router.put('/:productId', authenticate, (req, res) => {
  const userId = req.user.id;
  let cart = carts.get(userId) || [];
  const item = cart.find(i => i.productId === req.params.productId);
  
  if (item) {
    item.quantity = req.body.quantity;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.productId !== req.params.productId);
    }
  }
  
  carts.set(userId, cart);
  res.json(cart);
});

// Xóa khỏi giỏ hàng
router.delete('/:productId', authenticate, (req, res) => {
  const userId = req.user.id;
  let cart = carts.get(userId) || [];
  cart = cart.filter(item => item.productId !== req.params.productId);
  carts.set(userId, cart);
  res.json(cart);
});

// Xóa toàn bộ giỏ hàng
router.delete('/', authenticate, (req, res) => {
  carts.delete(req.user.id);
  res.json([]);
});

module.exports = router;
