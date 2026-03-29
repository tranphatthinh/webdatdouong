const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
  {
    name: 'Trà Đá',
    description: 'Trà đen pha với đá tươi',
    price: 25000,
    category: 'Trà',
    image: 'https://example.com/tra-da.jpg',
    stock: 100
  },
  {
    name: 'Cà Phê Đen',
    description: 'Cà phê đen đậm đà',
    price: 30000,
    category: 'Cà phê',
    image: 'https://example.com/cafe-den.jpg',
    stock: 50
  },
  {
    name: 'Sinh Tố Bơ',
    description: 'Sinh tố bơ tươi ngon',
    price: 35000,
    category: 'Sinh tố',
    image: 'https://example.com/sinh-to-bo.jpg',
    stock: 30
  },
  {
    name: 'Nước Ép Cam',
    description: 'Nước cam ép tươi',
    price: 28000,
    category: 'Nước ép',
    image: 'https://example.com/nuoc-ep-cam.jpg',
    stock: 40
  },
  {
    name: 'Trà Sữa Trân Châu',
    description: 'Trà sữa với trân châu đen',
    price: 40000,
    category: 'Trà',
    image: 'https://example.com/tra-sua-tran-chau.jpg',
    stock: 60
  },
  {
    name: 'Cà Phê Sữa',
    description: 'Cà phê pha với sữa đặc',
    price: 32000,
    category: 'Cà phê',
    image: 'https://example.com/cafe-sua.jpg',
    stock: 45
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/drink-order-system');
    console.log('MongoDB connected');

    // Kiểm tra xem đã có sản phẩm chưa
    const existingProducts = await Product.countDocuments();
    if (existingProducts > 0) {
      console.log('Sản phẩm đã tồn tại, bỏ qua seed');
      process.exit(0);
    }

    // Thêm sản phẩm mẫu
    await Product.insertMany(sampleProducts);
    console.log('✅ Đã thêm', sampleProducts.length, 'sản phẩm mẫu thành công!');
    
    process.exit(0);
  } catch (error) {
    console.error('Lỗi seed sản phẩm:', error);
    process.exit(1);
  }
}

seedProducts();