# Bài 28: Trình chiếu ảnh Carousel & Tabs (`ex28`)

## Giới thiệu
Xây dựng trang trình chiếu hình ảnh các điểm đến du lịch sử dụng thành phần Carousel của Bootstrap 6 (có nút điều hướng trước/sau, chỉ báo slide và chú thích nổi), kết hợp với hệ thống Tab (`nav-pills`) chuyển đổi thông tin Giới thiệu, Lịch trình và Chi phí.

## Công nghệ
- **HTML5**: Cấu trúc ngữ nghĩa, thuộc tính `width`/`height` đầy đủ trên thẻ `<img>` và các thuộc tính ARIA cho Carousel & Tablist.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `carousel`, `carousel-overlay`, `carousel-overlay-controls`, `nav-pills`, `tab-content`, `tab-pane`.
- **CSS3**: Biến `:root`, giới hạn `.container` tối đa `900px`, chiều cao ảnh Carousel `360px` (`object-fit: cover`), hỗ trợ `:focus-visible` và `@media (prefers-color-scheme: dark)`.

## Cách chạy
1. Mở tệp `ex28/index.html` trên trình duyệt hoặc chạy qua **Live Server**.
2. Quan sát Carousel tự động chuyển slide khi chưa bật chế độ giảm chuyển động, thử nút điều hướng và chuyển đổi giữa 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí**.

Từ thư mục gốc của kho mã, dùng Node.js 22 hoặc mới hơn.

```bash
node --run lint
node --run start
```

Mở http://localhost:5500/ex28/ và nhấn Ctrl+C trong terminal để dừng máy chủ. Cần Internet để tải Bootstrap.

## Cấu trúc thư mục
```text
ex28/
├── index.html
├── README.md
├── js/
│   └── main.js
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Tác giả
- **Sinh viên**: Gia Huy (`GiaHuy-tz`)
- **Mã sinh viên**: `2551271162`

## Ảnh minh họa

![Trình chiếu điểm đến và nội dung tab Giới thiệu](images/giao-dien.png)

![Nội dung sau khi chọn tab Lịch trình](images/lich-trinh.png)

### Ảnh dùng trong bài

- Vịnh Hạ Long: [1-vinh-ha-long.jpg](images/1-vinh-ha-long.jpg)
- Hang Sơn Đoòng: [2-son-doong.jpg](images/2-son-doong.jpg)
- Thác Bản Giốc: [3-thac-ban-gioc.jpg](images/3-thac-ban-gioc.jpg)
