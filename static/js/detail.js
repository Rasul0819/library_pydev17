// Анимация появления контейнера
document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".detail-container");
    if (container) {
        container.style.opacity = "1";
        container.style.transform = "translateY(0)";
    }
});
