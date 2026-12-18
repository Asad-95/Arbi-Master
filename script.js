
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

closeModal.addEventListener("click", closeImageModal);

// Закрытие по тёмному фону
imageModal.addEventListener("click", event => {
    if (event.target === imageModal) {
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

// ОКНО С НОМЕРОМ ТЕЛЕФОНА
const showPhone = document.getElementById("showPhone");
const phoneModal = document.getElementById("phoneModal");
const closePhone = document.getElementById("closePhone");
const copyPhone = document.getElementById("copyPhone");
const copyMessage = document.getElementById("copyMessage");

function openPhoneModal() {
    phoneModal.classList.add("active");
    phoneModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closePhoneModal() {
    phoneModal.classList.remove("active");
    phoneModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    copyMessage.textContent = "";
}

if (showPhone && phoneModal && closePhone) {
    showPhone.addEventListener("click", openPhoneModal);

    closePhone.addEventListener("click", closePhoneModal);

    phoneModal.addEventListener("click", event => {
        if (event.target === phoneModal) {
            closePhoneModal();
        }
    });
}

// Копирование номера телефона
if (copyPhone) {
    copyPhone.addEventListener("click", async () => {
        const phoneNumber = "+7 (928) 003-07-21";

        try {
            await navigator.clipboard.writeText(phoneNumber);
            copyMessage.textContent = "Номер скопирован!";
        } catch (error) {
            copyMessage.textContent = "Номер: " + phoneNumber;
        }
    });
}

// Закрытие окон клавишей Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeImageModal();

        if (phoneModal && phoneModal.classList.contains("active")) {
            closePhoneModal();
        }
    }
});
