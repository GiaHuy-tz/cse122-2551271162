const cacTrang = Array.from(document.querySelectorAll(".pagination .page-item[data-trang]"));
const nutTruoc = document.getElementById("nut-truoc");
const nutSau = document.getElementById("nut-sau");
const hang = document.querySelectorAll("tbody tr");
const soHangMoiTrang = Math.ceil(hang.length / cacTrang.length);
let trangHienTai = 1;

function capNhatTrang(soTrang) {
    trangHienTai = soTrang;
    hang.forEach((dong, i) => {
        dong.hidden = Math.floor(i / soHangMoiTrang) + 1 !== soTrang;
    });

    cacTrang.forEach((muc) => {
        const link = muc.querySelector(".page-link");
        const laTrangChon = Number(muc.dataset.trang) === trangHienTai;
        muc.classList.toggle("active", laTrangChon);
        if (laTrangChon) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    const dau = trangHienTai === 1;
    const cuoi = trangHienTai === cacTrang.length;
    nutTruoc.classList.toggle("disabled", dau);
    nutTruoc.querySelector(".page-link").disabled = dau;
    nutSau.classList.toggle("disabled", cuoi);
    nutSau.querySelector(".page-link").disabled = cuoi;
}

capNhatTrang(1);

cacTrang.forEach((muc) => {
    muc.querySelector(".page-link").addEventListener("click", (e) => {
        e.preventDefault();
        capNhatTrang(Number(muc.dataset.trang));
    });
});

nutTruoc.querySelector(".page-link").addEventListener("click", (e) => {
    e.preventDefault();
    if (trangHienTai > 1) capNhatTrang(trangHienTai - 1);
});

nutSau.querySelector(".page-link").addEventListener("click", (e) => {
    e.preventDefault();
    if (trangHienTai < cacTrang.length) capNhatTrang(trangHienTai + 1);
});
