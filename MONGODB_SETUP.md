# Hướng dẫn kết nối MongoDB

## Cách 1: MongoDB Local

1. Tải MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Cài đặt và chạy MongoDB
3. File .env đã cấu hình sẵn:
   ```
   MONGODB_URI=mongodb://localhost:27017/drink-order-system
   ```

## Cách 2: MongoDB Atlas (Cloud - Miễn phí)

### Bước 1: Tạo tài khoản
1. Truy cập: https://www.mongodb.com/cloud/atlas/register
2. Đăng ký tài khoản miễn phí

### Bước 2: Tạo Cluster
1. Chọn "Build a Database"
2. Chọn "FREE" (M0 Sandbox)
3. Chọn region gần nhất (Singapore)
4. Đặt tên cluster và nhấn "Create"

### Bước 3: Tạo Database User
1. Vào "Database Access"
2. Nhấn "Add New Database User"
3. Username: `admin`
4. Password: `123456` (hoặc tự đặt)
5. Chọn "Read and write to any database"
6. Nhấn "Add User"

### Bước 4: Whitelist IP
1. Vào "Network Access"
2. Nhấn "Add IP Address"
3. Chọn "Allow Access from Anywhere" (0.0.0.0/0)
4. Nhấn "Confirm"

### Bước 5: Lấy Connection String
1. Vào "Database" → Nhấn "Connect"
2. Chọn "Connect your application"
3. Copy connection string, ví dụ:
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Thay `<password>` bằng mật khẩu thực

### Bước 6: Cập nhật .env
Mở file `.env` và thay đổi:
```
MONGODB_URI=mongodb+srv://admin:123456@cluster0.xxxxx.mongodb.net/drink-order-system?retryWrites=true&w=majority
```

## Kiểm tra kết nối

Sau khi cấu hình, chạy:
```bash
npm install
npm start
```

Nếu thấy "MongoDB connected" là thành công!
