# Chuyến Tàu Tất Niên 2026 → 2027 (TypeScript)

Bộ 2 trang web thiệp mời **Year-End Party 2026 – Đón Tết 2027** theo phong cách đoàn tàu nằm ngang hiện đại, trẻ trung, mượt trên cả mobile và desktop, viết bằng **TypeScript**.

## Cấu trúc thư mục

- `src/` — Mã nguồn TypeScript phía trình duyệt:
  - `types.ts` — Toàn bộ interface/type dùng chung (`EventData`, `Employee`, `HeroImageMode`...).
  - `data.ts` — Dữ liệu mẫu, lưu trữ đồng bộ API + fallback `localStorage`, nén & upload ảnh Đầu tàu, tìm kiếm thông minh đa tiêu chí (Mã NV / tên tiếng Việt / tên gọi ngắn / tên tiếng Anh).
  - `index-app.ts` & `admin-app.ts` — Khởi tạo Trang 1 và Trang 2.
  - `components/` — Các component tách rời (`svg-assets.ts`, `canvas-effects.ts`, `audio-player.ts`, `toast.ts`, `train-nav.ts`, `hero-car.ts`, `summary-car.ts`, `info-car.ts`, `dresscode-car.ts`, `timeline-car.ts`, `message-car.ts`).
- `server.ts` — Máy chủ Node.js viết bằng TypeScript (phục vụ file tĩnh, lưu `data/event-data.json` và nhận upload ảnh tại `data/uploads/`).
- `js/` & `dist-server/` — Thư mục build JavaScript được biên dịch tự động từ `tsc`.
- `index.html`, `admin.html`, `css/tokens.css`, `css/invitation.css`, `css/admin.css`.

## Các lệnh chính

```bash
npm run typecheck   # Kiểm tra kiểu TypeScript cho cả client & server
npm run build       # Biên dịch src/ -> js/ và server.ts -> dist-server/
npm start           # Biên dịch và khởi chạy máy chủ tại http://localhost:3000
npm run watch       # Theo dõi và tự biên dịch src/ khi chỉnh sửa
```

- Thiệp mời: `http://localhost:3000/`
- Quản trị: `http://localhost:3000/admin.html` (Mã PIN demo mặc định: `2027`, đổi ngay trong mục *Thông tin chung* hoặc biến môi trường `ADMIN_PIN`).

## Tính năng nổi bật vừa nâng cấp

- **TypeScript strict mode** cho toàn bộ client và server.
- **Upload ảnh mục Khởi đầu (Đầu tàu)** ngay trong Admin: hỗ trợ kéo-thả / chọn PNG, JPG, WebP, GIF, tự nén tối đa 1400px trước khi lưu lên máy chủ (`data/uploads/`), chọn chế độ **Kết hợp cùng đầu tàu SVG** hoặc **Thay thế minh họa đầu tàu**, kèm nút gỡ ảnh.
- **Tìm kiếm thông minh tại Toa 5** (có gợi ý autocomplete ngay khi gõ): nhập **Mã NV**, **tên tiếng Việt đầy đủ hoặc không dấu**, **tên đệm + tên**, **tên ngắn**, hoặc **tên tiếng Anh**.
  - Ví dụ mẫu có sẵn: `Vũ Quang Nam` (`NV002`, tên tiếng Anh: `Peter`) tìm được bằng `nam`, `quang nam`, `vu quang nam`, `Vũ Quang Nam`, `peter`, `PETER`, hoặc `NV002`.
