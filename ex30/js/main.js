function capNhatMenu() {
    const dich = location.hash || "#tong-quan";
    document.querySelectorAll(".sidebar .nav-link").forEach(link => {
        const chon = link.hash === dich;
        link.classList.toggle("active", chon);
        link.classList.toggle("bg-primary", chon);
        link.classList.toggle("rounded", chon);
        link.classList.toggle("fg-opacity-50", !chon);
        if (chon) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
}
window.addEventListener("hashchange", capNhatMenu);
capNhatMenu();
