# Hướng dẫn website Vietnamese Culinary R&D Club

## Chạy thử trên máy (không cần mạng, không cần đăng nhập)

Mở Terminal trong thư mục `vcrd-website`, chạy **2 lệnh ở 2 cửa sổ Terminal riêng**:

```bash
npm run dev
```

```bash
npm run cms
```

Rồi mở:
- Website: http://localhost:4321
- Trang quản trị: http://localhost:4321/admin → bấm **Đăng nhập**

Sửa trong trang quản trị → bấm **Công bố → Công bố ngay** → tải lại website là thấy thay đổi.

> Lần đầu trên máy mới: chạy `npm install` trước.

## Nội dung nằm ở đâu

| Nội dung | File |
|---|---|
| Chữ và ảnh trang chủ | `src/content/site/home.json` |
| Bài viết | `src/content/posts/*.md` |
| Ảnh tải lên từ trang quản trị | `public/uploads/` |
| Logo | `public/assets/logo.jpg` |
| Màu sắc, font, bố cục | `public/styles.css` |
| Cấu hình trang quản trị (các ô nhập) | `public/admin/config.yml` |

## Đưa lên mạng (làm sau)

1. Tạo tài khoản GitHub, tạo kho (repository) tên `vcrd-website`, đẩy thư mục này lên.
2. Trong `public/admin/config.yml`, sửa dòng `repo: TEN-TAI-KHOAN/vcrd-website` cho đúng tên.
3. Tạo tài khoản Netlify → **Import from Git** → chọn kho. Netlify tự đọc `netlify.toml`.
4. Bật đăng nhập GitHub cho trang quản trị (OAuth) trong Netlify.
5. Mời các admin: trong GitHub → kho → **Settings → Collaborators** → thêm tài khoản của họ.
6. Gắn tên miền, rồi sửa `site:` trong `astro.config.mjs` và `site_url:` trong `config.yml`.
