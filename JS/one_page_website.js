// one_page_website.js
// Simple lightbox (modal image gallery)

document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll(".lightbox-img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.querySelector(".lightbox-close");

    // When a thumbnail is clicked -> open lightbox
    images.forEach(img => {
        img.addEventListener("click", () => {
            lightboxImage.src = img.src;          // use same image source
            lightboxCaption.textContent = img.alt || "";
            lightbox.classList.remove("hidden");
        });
    });

    // Close button
    closeBtn.addEventListener("click", () => {
        lightbox.classList.add("hidden");
    });

    // Click on dark background closes lightbox
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            lightbox.classList.add("hidden");
        }
    });

    // Press Esc to close
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !lightbox.classList.contains("hidden")) {
            lightbox.classList.add("hidden");
        }
    });
});
