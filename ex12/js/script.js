const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");
const form = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");

const loi = document.getElementById("loi");

function chaoTheoBuoi() {
    const gio = new Date().getHours();
    if (gio < 12) return "Chào buổi sáng!";
    if (gio < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
}

function inLich(ngay, thang, nam) {
    const ngaySo = Number(ngay);
    const thangSo = Number(thang);
    const namSo = Number(nam);
    const date = new Date(0);
    date.setUTCFullYear(namSo, thangSo - 1, ngaySo);

    if (
        namSo < 1 ||
        isNaN(date.getTime()) ||
        date.getUTCDate() !== ngaySo ||
        date.getUTCMonth() !== thangSo - 1 ||
        date.getUTCFullYear() !== namSo
    ) {
        loi.textContent = "Ngày không hợp lệ! Lịch vẫn hiển thị ngày đã chọn trước đó.";
        return;
    }

    loi.textContent = "";
    hienNam.textContent = namSo;
    hienThang.textContent = "Tháng " + thangSo;
    hienNgay.textContent = ngaySo;
    hienThu.textContent = new Intl.DateTimeFormat("vi-VN", { weekday: "long", timeZone: "UTC" }).format(date);
    loiChao.textContent = chaoTheoBuoi();
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
        const oLoi = form.querySelector("input:invalid");
        loi.textContent = oLoi.labels[0].textContent + " phải là số nguyên " +
            (oLoi.max ? "từ 1 đến " + oLoi.max : "lớn hơn 0") + ".";
        oLoi.focus();
        return;
    }
    inLich(oNgay.value, oThang.value, oNam.value);
});

inLich(24, 12, 2026);