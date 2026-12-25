# VIORA · Dữ liệu và vận hành

[Phạm vi sản phẩm](01-yeu-cau.md) · [Danh mục API](03-api.md)

## Dữ liệu nằm ở đâu?

- **Nội dung** (tên, ảnh, mô tả, công thức, bài viết) nằm trong [src/data](../src/data). Mã `id` của sản phẩm và hộp quà là khóa ổn định, không đổi khi sửa nội dung.
- **Dữ liệu thay đổi được và dữ liệu khách** nằm trong **SQL Server 2022**, database `Viora` (kiểm thử dùng `Viora_Test`). Collation `Vietnamese_100_CI_AI`.
- Cấu trúc bảng: [server/sql/001-schema.sql](../server/sql/001-schema.sql). Code truy cập: [server/database.ts](../server/database.ts).

| Bảng | Nội dung | Ai xem được |
| --- | --- | --- |
| `Settings` | Hotline, email, địa chỉ, Facebook, Zalo (key–value). Trống thì website ẩn | Công khai |
| `Offers` | Giá (đồng), tồn kho (`NULL` = không giới hạn), `IsActive` của 4 sản phẩm và 6 hộp quà | Công khai |
| `Leads` | Yêu cầu tư vấn: họ tên, số Zalo, email, ghi chú, nguồn, sự đồng ý, trạng thái, `DealValue`, ghi chú nội bộ | Chỉ quản trị |
| `LeadItems` | Sản phẩm khách quan tâm, kèm tên và giá tại thời điểm gửi | Chỉ quản trị |
| `LeadEvents` | Mỗi lần đổi trạng thái | Chỉ quản trị |
| `AnalyticsEvents` | Lượt xem trang, mở biểu mẫu, gửi biểu mẫu, mở chatbot. Mã phiên ngẫu nhiên, không IP, không thông tin khách | Chỉ quản trị (tổng hợp) |

Khi khởi động, máy chủ bổ sung dòng còn thiếu của `Settings` và `Offers`, giữ nguyên dữ liệu đã có.

## Luồng yêu cầu tư vấn

1. Khách chọn sản phẩm hoặc hộp quà, nhập họ tên, số Zalo, đồng ý chính sách rồi gửi.
2. Máy chủ kiểm tra dữ liệu, lưu `Leads` + `LeadItems` + `LeadEvents` trong **một giao dịch**, trả mã `TV-…`.
3. Gửi lại cùng `requestId` và nội dung không tạo bản ghi thứ hai (ràng buộc `UNIQUE` trên `RequestId`). Cùng `requestId` nhưng nội dung khác trả HTTP 409.
4. Quản trị viên nhắn Zalo cho khách, đổi trạng thái, ghi chú nội bộ và nhập giá trị đơn khi chốt.

| Trạng thái | Ý nghĩa |
| --- | --- |
| `new` · Mới | Vừa nhận |
| `contacted` · Đã nhắn | Đã nhắn cho khách |
| `won` · Đã chốt | Khách đồng ý mua. Nhập `DealValue` để tính doanh thu |
| `closed` · Đã đóng | Không tiếp tục |

Có thể chuyển giữa các trạng thái theo bất kỳ chiều nào để sửa nhầm. Mỗi lần đổi đều ghi vào `LeadEvents`.

## Thiết lập database local

Yêu cầu: SQL Server 2022 **đã bật TCP/IP** (SQL Server Configuration Manager › SQL Server Network Configuration › Protocols for MSSQLSERVER › TCP/IP › Enabled, rồi restart dịch vụ) và chế độ đăng nhập SQL Server.

```powershell
# 1. Tạo database + tài khoản app (quyền chỉ đọc/ghi dữ liệu), chạy bằng Windows Auth
sqlcmd -S localhost -E -C -i server/sql/000-create-database.sql -v DbName=Viora      AppUser=viora_app AppPassword="<mật khẩu mạnh>"
sqlcmd -S localhost -E -C -i server/sql/000-create-database.sql -v DbName=Viora_Test AppUser=viora_app AppPassword="<mật khẩu mạnh>"
# 2. Tạo bảng
sqlcmd -S localhost -E -C -d Viora      -i server/sql/001-schema.sql
sqlcmd -S localhost -E -C -d Viora_Test -i server/sql/001-schema.sql
# 3. Cấu hình .env (npm run setup tạo sẵn từ .env.example), điền DB_PASSWORD
npm run setup
npm run dev
```

`npm run db:migrate` (hoặc `db:migrate:test`) áp dụng lại schema bằng Node nếu có tài khoản đủ quyền tạo bảng (`DB_MIGRATE_USER`, `DB_MIGRATE_PASSWORD`).

Bộ kiểm thử `npm test` **xóa toàn bộ dữ liệu** của database có tên kết thúc bằng `_Test`. Mã từ chối chạy trên database khác.

## Deploy

Backend Node (Express) cần host chạy tiến trình thường trực (Render, Railway, VPS…), không chạy serverless thuần. Database là SQL Server bất kỳ: Azure SQL, SQL Server trên VPS hoặc host có SQL Server. Với host thật:

- Tạo database và user bằng giao diện nhà cung cấp, chạy `001-schema.sql` bằng công cụ của họ hoặc `npm run db:migrate`.
- Đặt `DB_ENCRYPT=true`, `DB_TRUST_CERT=false`, `SITE_URL=https://…`, `SECURE_COOKIES=true` và `ADMIN_PASSWORD` ≥ 16 ký tự.
- Phiên quản trị và bộ đếm giới hạn yêu cầu nằm trong bộ nhớ tiến trình, mất khi khởi động lại. Chỉ chạy một tiến trình.

## Quyền riêng tư và sao lưu

- Dữ liệu cá nhân (họ tên, số Zalo, email) chỉ trả về qua API quản trị. Không đưa vào URL, `localStorage` hay `AnalyticsEvents`.
- Lưu yêu cầu tối đa **12 tháng**. Trong quản trị: nút **Dọn dữ liệu cũ** xóa yêu cầu quá hạn và nút **Xóa theo đề nghị của khách** xóa từng yêu cầu (kéo theo `LeadItems`, `LeadEvents`). Nhóm cần nhớ chạy dọn dẹp định kỳ, hệ thống không tự chạy.
- Sao lưu bằng công cụ của SQL Server, ví dụ `BACKUP DATABASE Viora TO DISK = 'D:\backup\Viora.bak' WITH COMPRESSION` (tài khoản `viora_app` không có quyền này, dùng tài khoản quản trị). Bản sao lưu chứa dữ liệu cá nhân, giữ ngoài thư mục web và giới hạn người đọc.
- Google Analytics 4 chỉ tải khi đặt `VITE_GA_ID` lúc build. Cả `AnalyticsEvents` lẫn GA đều bị bỏ qua nếu trình duyệt bật Do Not Track hoặc Global Privacy Control.
