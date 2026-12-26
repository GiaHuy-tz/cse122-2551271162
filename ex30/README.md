# Bài 30: Bảng điều khiển quản trị Admin Dashboard (`ex30`)

## Giới thiệu
Bài tập tổng hợp xây dựng giao diện bảng điều khiển quản trị (Admin Dashboard) cho học phần Web, gồm thanh điều hướng bên trái (`sidebar`), 4 thẻ thống kê KPI kèm thanh tiến độ (`progress`) và danh sách tiến độ theo chương.

## Công nghệ
- **HTML5**: Bố cục ngữ nghĩa với `<aside>`, `<main>`, `<section>`, thuộc tính ARIA cho thanh tiến độ (`role="progressbar"`).
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `container-fluid`, `row g-0`, `md:col-3`, `card`, `progress`, `list-group`, `badge`.
- **CSS3**: Biến `:root` (`--sidebar-width: 230px`, `--progress-height: 6px`), responsive thu gọn sidebar trên màn hình nhỏ (`max-width: 767.98px`), hỗ trợ `:focus-visible` và `@media (prefers-color-scheme: dark)`.

## Cách chạy
1. Mở tệp `ex30/index.html` trên trình duyệt hoặc chạy qua **Live Server**.
2. Kiểm tra bố cục 2 vùng (sidebar + main) trên desktop và bố cục xếp dọc trên màn hình di động (`< 768px`).

Từ thư mục gốc của kho mã, dùng Node.js 22 hoặc mới hơn.

```bash
node --run lint
node --run start
```

Mở http://localhost:5500/ex30/ và nhấn Ctrl+C trong terminal để dừng máy chủ. Cần Internet để tải Bootstrap.

## Cấu trúc thư mục
```text
ex30/
├── index.html
├── README.md
├── js/
│   └── main.js
└── css/
    └── style.css
```

## Tác giả
- **Sinh viên**: Gia Huy (`GiaHuy-tz`)
- **Mã sinh viên**: `2551271162`

## Ảnh minh họa

Trên máy tính, thanh điều hướng nằm bên trái bốn thẻ thống kê và danh sách tiến độ theo chương.

![Bảng điều khiển trên máy tính](images/giao-dien.png)

Trên điện thoại, menu nằm phía trên và các thẻ thống kê xếp thành một cột.

![Bảng điều khiển ở chiều rộng 390 pixel](images/di-dong.png)
