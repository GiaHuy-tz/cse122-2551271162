# Bài 29: Bảng dữ liệu sinh viên & Phân trang (`ex29`)

## Giới thiệu
Xây dựng bảng kết quả học tập của sinh viên có khả năng cuộn ngang trên màn hình nhỏ (`table-responsive`), tiêu đề bảng nền tối (`data-bs-theme="dark"`), huy hiệu trạng thái và thanh phân trang tương tác.

## Công nghệ
- **HTML5**: Bảng ngữ nghĩa với `<th scope="col">`, thanh điều hướng phân trang với `aria-label` và `aria-current="page"`.
- **Bootstrap 6 (`6.0.0-alpha.2`)**: `card`, `badge`, `table`, `table-striped`, `table-hover`, `pagination`.
- **CSS3**: Biến `:root`, giới hạn `.container` tối đa `960px`, hỗ trợ `:focus-visible` cho `.page-link` và `@media (prefers-color-scheme: dark)`.
- **JavaScript**: Cập nhật trạng thái trang hiện tại, lớp `.active`, và trạng thái `disabled` của nút Trước/Sau khi người dùng bấm phân trang.

## Cách chạy
1. Mở `ex29/index.html` qua **Live Server**.
2. Bấm vào các số trang (`1`, `2`, `3`) hoặc nút **Trước** / **Sau** để kiểm tra trạng thái phân trang. Bảng luôn hiển thị đủ 5 sinh viên.

Từ thư mục gốc của kho mã, dùng Node.js 22 hoặc mới hơn.

```bash
node --run lint
node --run start
```

Mở http://localhost:5500/ex29/ và nhấn Ctrl+C trong terminal để dừng máy chủ. Cần Internet để tải Bootstrap.

## Cấu trúc thư mục
```text
ex29/
├── index.html
├── README.md
├── images/
├── js/
│   └── main.js
└── css/
    └── style.css
```

## Tác giả
- **Sinh viên**: Gia Huy (`GiaHuy-tz`)
- **Mã sinh viên**: `2551271162`

## Ảnh minh họa

![Trang đầu của bảng điểm với nút Trước bị vô hiệu hóa](images/giao-dien.png)

![Trang 2 sau khi bấm Sau, hiển thị cả hai trạng thái Đạt và Thi lại](images/trang-2.png)

![Bảng cuộn ngang trên màn hình rộng 375 px](images/mobile.png)

Giao diện gồm thẻ chứa bảng kết quả học tập 5 sinh viên với nhãn trạng thái **Đạt** (`theme-success`) / **Thi lại** (`theme-warning`) và thanh phân trang căn giữa phía dưới.
*(Ghi chú: Các ID `#nut-truoc`, `#nut-sau` và thuộc tính `data-trang` được giữ theo cấu trúc bài tập.)*
