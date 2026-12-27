const cacTrang = Array.from(document.querySelectorAll(".pagination .page-item[data-trang]"));
const nutTruoc = document.getElementById("nut-truoc");
const nutSau = document.getElementById("nut-sau");
function capNhatNut(nut, voHieuHoa) {
    const link = nut.querySelector(".page-link");
    nut.classList.toggle("disabled", voHieuHoa);
    if (voHieuHoa) {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
    } else {
        link.setAttribute("href", "#");
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
    }
}

let trangHienTai = 1;

function capNhatTrang(soTrang) {
    trangHienTai = soTrang;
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

    capNhatNut(nutTruoc, soTrang === 1);
    capNhatNut(nutSau, soTrang === cacTrang.length);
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
