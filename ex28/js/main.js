const trinh = document.getElementById("trinh");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    trinh.dataset.bsAutoplay = "true";
}
