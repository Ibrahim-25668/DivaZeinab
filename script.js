/* ==============================
   DIVA ZEINAB - INTERACTIONS
================================ */


/* 1. Scroll Reveal Animation */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element, index) => {

    element.style.transitionDelay = '${(index % 4) * 100}ms'

    observer.observe(element);

});


/* 2. Gallery Lightbox */

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-img");

const closeButton = document.querySelector(".close-lightbox");


function openLightbox(imageSrc, imageAlt) {

    lightboxImage.src = imageSrc;

    lightboxImage.alt = imageAlt;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


galleryItems.forEach((item) => {

    item.addEventListener("click", () => {

        const image = item.querySelector("img");

        openLightbox(image.src, image.alt);

    });

});


closeButton.addEventListener("click", closeLightbox);


lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* Close with Escape */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


/* 3. Smooth Scroll */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* 4. Gallery Image Loading */

document.querySelectorAll(".gallery-item img").forEach((image) => {

    image.loading = "lazy";

    image.addEventListener("error", () => {

        console.warn("Image could not be loaded:", image.src);

    });

});


/* 5. Footer Year */
