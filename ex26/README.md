# Bài 26: Form đăng ký CLB Lập trình Web (`ex26`)

## Giới thiệu
Xây dựng biểu mẫu đăng ký tham gia Câu lạc bộ Lập trình Web với bố cục lưới 2 cột trên màn hình vừa/lớn, hỗ trợ kiểm tra hợp lệ dữ liệu (`data-bs-validate`) và hiển thị thông báo kết quả đăng ký bằng JavaScript.

## Công nghệ
- **HTML5**: Form ngữ nghĩa với `required`, `type="email"`, `radio`, `checkbox`, `textarea`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `card`, `row g-5`, `md:col-6`, `form-field`, `form-control`, `radio`, `check`, `btn-solid`, `alert`.
- **CSS3**: Biến `:root`, giới hạn chiều rộng `.club-card` (`720px`), hỗ trợ `:focus-visible` và `@media (prefers-color-scheme: dark)`.
- **JavaScript**: Xử lý sự kiện `submit` và `reset` trên `#frmClb`, kiểm tra `checkValidity()` và cập nhật `#ketQua`.

## Cách chạy
1. Mở tệp `ex26/index.html` trên trình duyệt hoặc chạy qua **Live Server**.
2. Điền thông tin vào biểu mẫu và nhấn **Đăng ký ngay** để xem thông báo xác nhận, hoặc nhấn **Nhập lại** để xóa kết quả.

## Cấu trúc thư mục
```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tác giả
- **Sinh viên**: Gia Huy (`GiaHuy-tz`)
- **Mã sinh viên**: `2551271162`

## Ảnh minh họa
Giao diện chính gồm thẻ biểu mẫu căn giữa màn hình (chiều rộng tối đa `720px`), tiêu đề màu xanh lá (`bg-success`), các trường nhập liệu 2 cột và khối thông báo kết quả (`#ketQua`) hiển thị khi đăng ký thành công.
