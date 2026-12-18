
// Фотографии материалов и раздела «Наши работы»
const allPhotos = document.querySelectorAll(
    ".material-photo, .gallery img"
);

const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

// Открытие фотографий
allPhotos.forEach(photo => {
    photo.style.cursor = "zoom-in";

    photo.addEventListener("click", () => {
        modalImage.src = photo.src;
        modalImage.alt = photo.alt;

        imageModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

// Закрытие увеличенной фотографии
function closeImageModal() {
    imageModal.classList.remove("active");
    modalImage.src = "";
    document.body.style.overflow = "";
}

// Закрытие по крестику
closeModal.addEventListener("click", closeImageModal);

// Закрытие по нажатию на тёмный фон
imageModal.addEventListener("click", event => {
    if (event.target === imageModal) {
        closeImageModal();
    }
});

// Закрытие клавишей Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeImageModal();
    }
});

// Автоматический год в подвале
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Мобильное меню
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}
