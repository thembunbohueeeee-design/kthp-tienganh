# English KTHP Study Buddy

## Chạy thử trên máy tính
1. Cài Node.js 20 trở lên.
2. Mở Terminal trong thư mục dự án.
3. Chạy `npm install`
4. Chạy `npm start`
5. Mở `http://localhost:3000`

## Bật AI mini assistant
Đặt biến môi trường `OPENAI_API_KEY` ở máy chủ (không đặt API key trong HTML hoặc chia sẻ cho người chơi).
Có thể đặt thêm `OPENAI_MODEL` nếu muốn chọn model khác.
Ví dụ macOS/Linux:
`export OPENAI_API_KEY="your_api_key"`
`npm start`

## Đưa website lên mạng để chia sẻ cho lớp
1. Tạo repository GitHub và tải toàn bộ file trong thư mục này lên.
2. Tạo một Web Service mới trên Render, kết nối repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Trong Environment, thêm `OPENAI_API_KEY` (nếu muốn bật AI thật).
6. Deploy. Render sẽ cấp URL công khai để gửi cho lớp.

Nếu chưa cấu hình API key, website vẫn chạy phần Grammar, Writing, Exam và trợ lý có chế độ hướng dẫn cơ bản. AI chấm Writing và hỏi đáp trực tuyến cần API key và có thể phát sinh phí API.

## Lưu ý
- Đây là bản prototype học tập, không có đăng nhập và không lưu dữ liệu lên máy chủ.
- Thống kê tiến độ hiện lưu trong phiên/trình duyệt; chưa đồng bộ giữa các thiết bị.
- Chấm điểm tự động Writing trên trang là đánh giá sơ bộ; dùng AI assistant để nhận góp ý sâu hơn.
