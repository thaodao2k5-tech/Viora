# VIORA · Danh mục API

[Phạm vi sản phẩm](01-yeu-cau.md) · [Dữ liệu và vận hành](02-du-lieu.md) · [Kiểu TypeScript](../src/store.ts)

## Quy ước

Các đường dẫn đã bao gồm `/api`, dùng cùng nguồn với website. Gửi JSON với `Content-Type: application/json` cho mọi thao tác ghi (POST, PUT, PATCH, DELETE, kể cả DELETE chỉ cần gửi `{}`). Máy chủ giới hạn nội dung 16 KiB, từ chối yêu cầu ghi có Origin khác và đặt `Cache-Control: no-store`.

### Khách hàng

| Phương thức và đường dẫn | Dữ liệu gửi | Kết quả |
| --- | --- | --- |
| `GET /api/health` | Không | 200 `{"ok":true}`, 503 nếu mất kết nối database |
| `GET /api/store` | Không | 200 · `StoreData` gồm `settings` và `offers` (`id`, `price`, `stock`, `active`) |
| `POST /api/consultations` | `ConsultationFormData`, `requestId`, `source` (tùy chọn) | 201 · `{"code":"TV-…"}` |
| `POST /api/events` | `sessionId`, `type`, `path`, `offerId?`, `utmSource?` | 201 · `{"ok":true}` |

**Tư vấn:** `requestId` là UUID tạo cho mỗi lần gửi mới, giữ nguyên khi gửi lại sau lỗi mạng. `fullName` 2–100 ký tự. `phone` là số di động Việt Nam bắt đầu bằng 0 hoặc +84. `contactChannel` phải là `zalo`. `note` tối đa 1.000 ký tự. `agreedToPolicy` phải là `true`. `interestedProducts` là mảng mã sản phẩm hoặc hộp quà, rỗng hoặc `["unknown"]` nếu hỏi chung. `source` là `contact` (mặc định), `product`, `combo` hoặc `chatbot`.

**Sự kiện:** `sessionId` là 32 ký tự hex ngẫu nhiên. `type` là `page_view`, `open_consult`, `submit_consult` hoặc `chat_open`. `path` bắt đầu bằng `/` và **không được chứa `?` hoặc `#`**. `utmSource` chỉ gồm chữ, số, `.`, `_`, `-` (tối đa 60). Giới hạn 120 sự kiện mỗi phút mỗi IP.

### Quản trị

| Phương thức và đường dẫn | Dữ liệu gửi | Kết quả |
| --- | --- | --- |
| `POST /api/admin/login` | `{"password":"…"}` | 200 · cookie phiên và `Dashboard` |
| `POST /api/admin/logout` | `{}` | 200 · thu hồi phiên |
| `GET /api/admin` | Cookie phiên | 200 · `Dashboard` |
| `PATCH /api/admin/leads/:code` | `status`, tùy chọn `adminNote`, `dealValue` | 200 · `Dashboard` |
| `DELETE /api/admin/leads/:code` | `{}` | 200 · `Dashboard` (xóa theo đề nghị của khách) |
| `POST /api/admin/purge-leads` | `{"months":12}` | 200 · `Dashboard` kèm `deleted` |
| `PUT /api/admin/settings` | Toàn bộ `ShopSettings` | 200 · `Dashboard` |
| `PUT /api/admin/offers/:id` | `price`, `stock`, tùy chọn `active`, nên gửi `expectedStock` | 200 · `Dashboard` |

`Dashboard` gồm `settings`, `offers`, `leads` và `stats`.

- `Lead`: thông tin khách, `status`, `adminNote`, `dealValue`, `source`, `history` (các lần đổi trạng thái).
- `stats`: `total`, `byStatus`, `revenue` (tổng `dealValue` của yêu cầu `won`), `byDay` (30 ngày), `topOffers`, `bySource`, `funnel` (số phiên duy nhất trong 30 ngày).
- `dealValue` bỏ qua thì giữ giá trị cũ, gửi `null` để xóa, hoặc số nguyên 0 đến 1.000.000.000.
- `adminNote` bỏ qua thì giữ ghi chú cũ. Tối đa 1.000 ký tự.
- Cấu hình gồm `hotline`, `email`, `address`, `facebook`, `zalo`. Để chuỗi rỗng cho thông tin chưa công bố. Liên kết phải là HTTPS đến đường dẫn cụ thể trên facebook.com, www.facebook.com, m.facebook.com, fb.com hoặc zalo.me.
- Giá là số nguyên từ 1 đến 1.000.000.000 đồng. Tồn kho là `null` (không giới hạn) hoặc số nguyên 0 đến 1.000.000. Gửi `expectedStock` bằng số đã đọc, kể cả `null`, để máy chủ trả 409 nếu tồn kho đã bị đổi.

Máy chủ đọc `ADMIN_PASSWORD` từ môi trường (từ 16 ký tự, để trống sẽ tắt đăng nhập). Cookie quản trị sống 8 giờ, phạm vi `/api/admin`, `HttpOnly`, `SameSite=Strict`. Dùng HTTPS và đặt `SITE_URL` để bật `Secure`.

## Xử lý lỗi

Phản hồi lỗi có dạng `{"error":"Thông báo tiếng Việt"}`.

| HTTP | Cách xử lý |
| --- | --- |
| 400, 413, 415 | Kiểm tra nội dung, kích thước và định dạng JSON |
| 401, 403 | Đăng nhập lại hoặc kiểm tra nguồn yêu cầu |
| 404 | Kiểm tra đường dẫn hoặc mã |
| 409 | Cùng `requestId` nhưng khác nội dung, hoặc tồn kho đã thay đổi. Tải lại rồi thử lại |
| 429 | Giảm tần suất. Xem `Retry-After` |
| 500, 503 | Kiểm tra dịch vụ và kết nối database |

Giới hạn theo IP: 90 yêu cầu ghi mỗi phút (không tính `/events`), tối đa 20 lần gửi tư vấn mỗi phút, 10 lần đăng nhập trong 5 phút. Nếu dùng proxy, kiểm tra IP mà Express nhận được để tránh nhiều khách dùng chung một hạn mức.

Kiểm thử: `npm test` (dùng database `Viora_Test`).
