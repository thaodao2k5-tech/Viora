# VIORA – Sắc đỏ Gấc Việt

Website giới thiệu sản phẩm gấc, nhận yêu cầu tư vấn qua Zalo và trang quản trị cho nhóm VIORA. Không có giỏ hàng hay thanh toán trực tuyến.

Công nghệ: React 19 + Vite + Tailwind, Express, **SQL Server 2022** (thư viện `mssql`).

## Chạy trên máy

Cần Node.js 24.13+ và SQL Server 2022 (bật TCP/IP, đăng nhập SQL Server).

```powershell
npm install
npm run setup          # tạo .env từ .env.example, sinh mật khẩu quản trị
# Tạo database và bảng: xem "Thiết lập database local" trong docs/02-du-lieu.md
npm run dev            # http://127.0.0.1:3000, quản trị tại /admin
npm run check          # tsc + test + build
```

Tài liệu: [phạm vi](docs/01-yeu-cau.md) · [dữ liệu và vận hành](docs/02-du-lieu.md) · [API](docs/03-api.md).

## Việc cần nhóm làm trước khi mở cho khách thật

- Nhập hotline, email, địa chỉ, link Facebook/Zalo chính thức trong **Quản trị › Cài đặt**. Trường để trống sẽ tự ẩn.
- Có người phụ trách trả lời Zalo cho các yêu cầu tư vấn.
- Bổ sung chính sách đổi trả chi tiết ở [PolicyView](src/views/PolicyView.tsx) khi đã có quy trình giao hàng.
- Đặt `VITE_GA_ID` (Google Analytics 4) nếu muốn đo bằng GA.
