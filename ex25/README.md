# Bài 25: Trang du lịch với Navbar & Grid (`ex25`)

## Giới thiệu
Xây dựng trang web giới thiệu du lịch Việt Nam sử dụng **Bootstrap 6** với thanh điều hướng responsive (Navbar kết hợp Drawer ở màn hình nhỏ), khối Hero Banner và lưới 3 cột hiển thị các điểm đến nổi bật.

## Công nghệ
- **HTML5**: Sử dụng các thẻ ngữ nghĩa `<nav>`, `<dialog>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `navbar`, `lg:navbar-expand`, `drawer`, `row g-7`, `md:col-4`, `card`, `btn-outline`.
- **CSS3**: Sử dụng biến `:root`, thuộc tính `object-fit: cover`, hiệu ứng hover/focus mượt bằng `transform` (tránh reflow), hỗ trợ `:focus-visible` và `@media (prefers-color-scheme: dark)`.

## Cách chạy
1. Mở tệp `ex25/index.html` trực tiếp trên trình duyệt hoặc chạy qua tiện ích **Live Server**.
2. Kiểm tra chế độ responsive bằng DevTools (kiểm tra Drawer khi `< 1024px` và lưới 3 cột khi `>= 768px`).

## Cấu trúc thư mục
```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Tác giả
- **Sinh viên**: Gia Huy (`GiaHuy-tz`)
- **Mã sinh viên**: `2551271162`

## Ảnh minh họa
- Vịnh Hạ Long: [1-vinh-ha-long.jpg](images/1-vinh-ha-long.jpg)
- Thác Bản Giốc: [3-thac-ban-gioc.jpg](images/3-thac-ban-gioc.jpg)
- Đỉnh Fansipan: [4-fansipan.jpg](images/4-fansipan.jpg)
