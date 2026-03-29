const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/drink-order-system');
    console.log('MongoDB connected');

    // Kiểm tra xem admin đã tồn tại chưa
    const existingAdmin = await User.findOne({ email: 'admin@admin.com' });
    
    if (existingAdmin) {
      console.log('Tài khoản admin đã tồn tại');
      process.exit(0);
    }

    // Tạo tài khoản admin
    const admin = new User({
      email: 'admin@admin.com',
      password: '123456',
      name: 'Administrator',
      role: 'admin'
    });

    await admin.save();
    console.log('✅ Đã tạo tài khoản admin thành công!');
    console.log('Email: admin@admin.com');
    console.log('Password: 123456');
    
    process.exit(0);
  } catch (error) {
    console.error('Lỗi tạo admin:', error);
    process.exit(1);
  }
}

createAdmin();
