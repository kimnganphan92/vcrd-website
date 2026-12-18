# Bàn giao dự án: website vietculinary.se

Tài liệu này mô tả toàn bộ website để người mới (hoặc một trợ lý AI mới) hiểu nhanh và tiếp tục làm việc.
Cập nhật lần cuối: 18/12/2026.

---

## 1. Tóm tắt

- **Website:** https://vietculinary.se — trang của *Vietnamese Culinary R&D Club in Sweden*, song ngữ Việt/Anh (nút VI/EN).
- **Trang quản trị nội dung:** https://vietculinary.se/admin — đăng nhập bằng tài khoản GitHub.
- **Mã nguồn:** kho GitHub riêng tư https://github.com/kimnganphan92/vcrd-website (nhánh `main`).
- **Hosting:** Netlify, dự án tên `vcrd-website`. Mỗi lần có thay đổi trên nhánh `main`, Netlify tự build và đăng lại.
- **Tên miền:** `vietculinary.se`, mua và quản lý DNS ở **one.com**.

## 2. Các tài khoản (người giữ: Kim Ngan Phan)

| Dịch vụ | Dùng để | Ghi chú |
|---|---|---|
| GitHub `kimnganphan92` | Lưu mã nguồn, đăng nhập /admin, mời admin | Chủ sở hữu kho |
| Netlify | Chạy website, HTTPS, nhận form liên hệ | Đăng nhập bằng GitHub. Gói tính theo **credits** (xem mục 6) |
| one.com | Tên miền `vietculinary.se`, DNS | |
| GitHub OAuth App "VCRD Website CMS" | Cho phép đăng nhập /admin | github.com/settings/developers → OAuth Apps |

**Admin khác:** `longpham-global` (cộng tác viên trên kho GitHub).

## 3. Công nghệ

- **Astro 5** (trang tĩnh) — mã trong `src/`, file tĩnh trong `public/`.
- **Decap CMS** — trang quản trị tại `/admin`, cấu hình ở `public/admin/config.yml`.
  - Đăng nhập: backend `github`, xác thực qua Netlify OAuth (provider GitHub, callback `https://api.netlify.com/auth/done`).
- **Netlify Forms** — form liên hệ tên `lien-he`. Tin nhắn xem ở Netlify → Manage → Forms; email thông báo cài ở tab Notifications.

### DNS ở one.com (Custom records)
| Loại | Tên | Giá trị |
|---|---|---|
| A | vietculinary.se | 75.2.60.5 |
| CNAME | www.vietculinary.se | vcrd-website.netlify.app |

Hai bản ghi A mặc định của one.com đã **tắt**. Bản ghi MX giữ nguyên.

## 4. Nội dung nằm ở đâu

| Nội dung | File | Sửa bằng |
|---|---|---|
| Chữ và ảnh trang chủ (11 mục) | `src/content/site/home.json` | /admin → Trang chủ |
| Bài viết | `src/content/posts/*.md` | /admin → Bài viết |
| Ảnh tải lên | `public/uploads/` | /admin (nút Chọn một hình) |
| Logo | `public/assets/logo.jpg` | Sửa code |
| Màu, font, bố cục | `public/styles.css` | Sửa code |
| Hiệu ứng, nút VI/EN, gửi form | `public/script.js` | Sửa code |
| Giao diện từng trang | `src/pages/`, `src/layouts/Base.astro`, `src/components/` | Sửa code |

## 5. Quy tắc làm việc

1. **Sửa nội dung chỉ qua /admin.** Không sửa tay `home.json` trên GitHub: thiếu một dấu `"` hay `,` là hỏng cả file, /admin hiện trống và báo đỏ, website không build được (đã xảy ra ngày 16–18/12/2026).
2. **Dán bài có ký hiệu Markdown** (`##`, `**`): gạt ô Nội dung sang chế độ **Markdown** trước khi dán. Nếu không, ký hiệu hiện ra nguyên văn trên web.
3. **Soạn kỹ rồi mới bấm Công bố, gom nhiều thay đổi vào một lần** — mỗi lần Công bố tốn credits Netlify.

## 6. Netlify credits — vấn đề cần lưu ý

- Mỗi lần website build lại tốn khoảng **15 credits** (gói ban đầu 300 credits).
- Mỗi lần bấm **Công bố** trong /admin, hoặc đẩy code lên GitHub, đều là 1 lần build.
- Thay đổi **không ảnh hưởng website** (ví dụ chỉ sửa tài liệu này) có thể đẩy lên mà không build, bằng cách ghi `[skip netlify]` trong lời mô tả commit.
- Hướng xử lý lâu dài (chưa làm): chuyển việc build sang GitHub Actions hoặc Cloudflare Pages để không tốn credits.

## 7. Chạy thử trên máy

Cần Node.js 22 trở lên.

```bash
npm install
npm run dev      # website: http://localhost:4321
npm run cms      # cửa sổ thứ hai: cho /admin lưu vào file trên máy
```

Mở http://localhost:4321/admin → bấm Đăng nhập (chế độ máy, không cần GitHub). Sửa ở chế độ này chỉ thay đổi file trên máy, phải commit và push thì website mới cập nhật.

## 8. Việc còn dở / ý tưởng

- [ ] Chuyển build ra khỏi Netlify credits (mục 6).
- [ ] Ảnh thật cho các mục Hoạt động và Bộ sưu tập ảnh (đang là ô màu).
- [ ] Bật quy trình Nháp → Chờ duyệt → Đăng (`publish_mode: editorial_workflow` trong `config.yml`) nếu nhiều admin cùng viết.
- [ ] Gắn Google Search Console / công cụ thống kê (có chỗ đánh dấu sẵn trong `src/layouts/Base.astro`). Lưu ý GDPR: Google Analytics cần banner cookie.

---

## 9. Mẫu mở đầu khi nhờ một trợ lý AI mới

Copy đoạn sau, rồi kể vấn đề của bạn bên dưới:

> Tôi quản lý website https://vietculinary.se. Mã nguồn ở kho GitHub riêng tư kimnganphan92/vcrd-website (Astro 5 + Decap CMS, host trên Netlify, tên miền ở one.com). Trong kho có file BAN-GIAO.md mô tả đầy đủ cấu trúc, tài khoản và quy tắc — hãy đọc file đó trước. Lưu ý: mỗi lần push lên nhánh main sẽ tốn credits Netlify, nên hãy hỏi tôi trước khi push.
>
> Vấn đề của tôi: …
