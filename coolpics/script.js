const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

const images = document.querySelectorAll(".gallery img");
const modal = document.querySelector("#modal");
const modalImage = document.querySelector("#modal-image");
const closeButton = document.querySelector(".close");

images.forEach(image => {
    image.addEventListener("click", () => {
        const fullImage = image.src.replace("-sm.jpeg", "-full.jpeg");

        modalImage.src = fullImage;
        modal.classList.add("open");
    });
});

function closeModal() {
    modal.classList.remove("open");
    modalImage.src = "";
}

closeButton.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
    }
});