# Hệ thống quản lý đơn hàng đồ uống

## Công nghệ
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: MongoDB
- Real-time: Socket.IO

## Chức năng
- ✅ Đăng ký / Đăng nhập người dùng
- ✅ Xem, tìm kiếm và quản lý sản phẩm đồ uống
- ✅ Quản lý giỏ hàng (Cart)
- ✅ Đặt hàng và theo dõi trạng thái đơn hàng
- ✅ Quản lý đơn hàng (Admin)
- ✅ Quản lý sản phẩm CRUD (Admin)
- ✅ Tích hợp Flash Sale và Voucher
- ✅ Chat hỗ trợ giữa khách hàng và Admin

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Cấu hình MongoDB trong file `.env`:
```
MONGODB_URI=mongodb://localhost:27017/drink-order-system
JWT_SECRET=your_jwt_secret_key_change_this
PORT=3000
```

3. Chạy server:
```bash
npm start
```

Hoặc chạy ở chế độ development:
```bash
npm run dev
```

4. Truy cập: http://localhost:3000

## Tài khoản mặc định
Để tạo tài khoản admin, sau khi đăng ký, vào MongoDB và đổi field `role` từ `user` thành `admin`.

## Cấu trúc dự án
```
├── server/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication middleware
│   └── server.js        # Entry point
├── public/              # Frontend files
│   ├── css/
│   ├── js/
│   └── *.html
└── package.json
```

## API Endpoints

### Auth
- POST `/api/auth/register` - Đăng ký
- POST `/api/auth/login` - Đăng nhập

### Products
- GET `/api/products` - Lấy danh sách sản phẩm
- GET `/api/products/:id` - Chi tiết sản phẩm
- POST `/api/products` - Tạo sản phẩm (Admin)
- PUT `/api/products/:id` - Cập nhật sản phẩm (Admin)
- DELETE `/api/products/:id` - Xóa sản phẩm (Admin)

### Cart
- GET `/api/cart` - Lấy giỏ hàng
- POST `/api/cart` - Thêm vào giỏ
- PUT `/api/cart/:productId` - Cập nhật số lượng
- DELETE `/api/cart/:productId` - Xóa khỏi giỏ

### Orders
- POST `/api/orders` - Tạo đơn hàng
- GET `/api/orders/my-orders` - Đơn hàng của user
- GET `/api/orders` - Tất cả đơn hàng (Admin)
- PUT `/api/orders/:id/status` - Cập nhật trạng thái (Admin)

### Vouchers
- GET `/api/vouchers` - Lấy voucher
- POST `/api/vouchers/validate` - Kiểm tra voucher
- POST `/api/vouchers` - Tạo voucher (Admin)
