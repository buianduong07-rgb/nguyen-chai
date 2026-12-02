# Trang cá nhân Nguyễn Chãi

Website tĩnh (HTML + CSS + JavaScript), không cần cài đặt gì.

## Cấu trúc
```
nguyen-chai-site/
├── index.html      # nội dung 4 phần: Giới thiệu, Ảnh nổi bật, Bài viết, Liên hệ
├── css/style.css   # giao diện (đổi màu ở khối :root đầu file)
├── js/main.js      # hiệu ứng: băng chữ chạy, số đếm, hiện dần khi cuộn
└── images/         # ảnh (thay bằng ảnh gốc, giữ nguyên tên file)
```

## Chạy thử
Mở `index.html` bằng trình duyệt, hoặc dùng extension **Live Server** trong VS Code.

## Đưa lên GitHub Pages
1. Tạo repository mới trên GitHub, tải toàn bộ file lên.
2. Vào **Settings → Pages**, chọn Branch `main`, thư mục `/ (root)`, bấm Save.
3. Sau vài phút trang chạy tại `https://<tên-github>.github.io/<tên-repo>/`.

## Việc cần sửa
- Email trong `index.html` (`email@tenmien.vn`).
- Form liên hệ: đăng ký miễn phí tại formspree.io rồi thay `YOUR_FORM_ID`.
- Ảnh trong `images/` được cắt từ ảnh chụp màn hình, nên thay bằng ảnh gốc để nét hơn.
- Bài viết hiện là bản mẫu (link `#`). Muốn tự đăng bài không cần code, nên chuyển sang WordPress.
