// JavaScript for Gallery Page

// Select necessary DOM elements
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentImageIndex = 0;

// Filtering Functionality
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;

        // Update active button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        // Show/Hide gallery items
        galleryItems.forEach(item => {
            if (category === "all" || item.dataset.category === category) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

// Lightbox Functionality
const openLightbox = (src, index) => {
    lightbox.style.display = "flex";
    lightboxImg.src = src;
    currentImageIndex = index;
};

const closeLightboxHandler = () => {
    lightbox.style.display = "none";
};

const showNextImage = () => {
    currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
    updateLightboxImage();
};

const showPrevImage = () => {
    currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightboxImage();
};

const updateLightboxImage = () => {
    const visibleItems = Array.from(galleryItems).filter(item => item.style.display !== "none");
    const newImage = visibleItems[currentImageIndex].querySelector("img").src;
    lightboxImg.src = newImage;
};

// Add Event Listeners for Lightbox
closeLightbox.addEventListener("click", closeLightboxHandler);
nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPrevImage);

// Add click event to gallery items
Array.from(galleryItems).forEach((item, index) => {
    const img = item.querySelector("img");
    img.addEventListener("click", () => {
        openLightbox(img.src, index);
    });
});

// Close lightbox when clicking outside the image
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target === closeLightbox) {
        closeLightboxHandler();
    }
});
