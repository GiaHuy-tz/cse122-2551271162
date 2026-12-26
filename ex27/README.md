# Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion (`ex27`)

## Giới thiệu
Xây dựng trang giới thiệu các danh lam thắng cảnh nổi bật gồm lưới 3 thẻ sản phẩm du lịch, hộp thoại chi tiết (`<dialog>`) hiển thị thông tin động theo từng địa điểm và khối hỏi đáp Accordion dùng thẻ `<details>` gốc của HTML5.

## Công nghệ
- **HTML5**: Thẻ `<dialog>`, `<details>`, `<summary>`, thuộc tính `width`/`height` cho ảnh để tránh CLS.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `sm:col-6`, `lg:col-4`, `card`, `btn-solid`, `dialog`, `accordion`.
- **CSS3**: Biến `:root`, hiệu ứng zoom ảnh nhẹ khi hover/focus bằng `transform`, hỗ trợ `:focus-visible` và `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES Module)**: Lắng nghe sự kiện `show.bs.dialog` để đổ dữ liệu từ `data-title` và `data-info` vào hộp thoại `#md`.

## Cách chạy
1. Mở tệp `ex27/index.html` trên trình duyệt hoặc chạy qua **Live Server**.
2. Nhấn nút **Chi tiết** trên từng thẻ để mở hộp thoại thông tin, và nhấn vào các mục Accordion bên dưới để đóng/mở nội dung.

## Cấu trúc thư mục
```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Tác giả
- **Sinh viên**: Gia Huy (`GiaHuy-tz`)
- **Mã sinh viên**: `2551271162`

## Ảnh minh họa

![Ba thẻ điểm đến và mục Kinh nghiệm du lịch đang mở](images/giao-dien.png)

![Hộp thoại chi tiết khi chọn Hang Sơn Đoòng](images/chi-tiet.png)

### Ảnh dùng trong bài

- Hang Sơn Đoòng: [2-son-doong.jpg](images/2-son-doong.jpg)
- Đồng bằng sông Cửu Long: [5-mekong.jpg](images/5-mekong.jpg)
- Động Phong Nha: [6-phong-nha.jpg](images/6-phong-nha.jpg)
