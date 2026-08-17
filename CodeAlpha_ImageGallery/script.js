// Select gallery elements

const gallery = document.querySelector(".gallery");
const galleryItems = document.querySelectorAll(".gallery-item");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");


const addBtn = document.getElementById("addBtn");
const imageInput = document.getElementById("imageInput");


// Current image information

let visibleImages = [];
let currentIndex = 0;


// Update visible images

function updateVisibleImages() {

    visibleImages = Array.from(
        document.querySelectorAll(".gallery-item")
    ).filter(function(item) {

        return item.style.display !== "none";

    });

}


// Open image in lightbox

function openLightbox(item) {

    updateVisibleImages();

    currentIndex = visibleImages.indexOf(item);

    lightboxImage.src = item.querySelector("img").src;

    lightbox.style.display = "flex";

}


// Add click event to existing images

document.querySelectorAll(".gallery-item").forEach(function(item) {

    item.addEventListener("click", function() {

        openLightbox(item);

    });

});


// Close lightbox

closeBtn.addEventListener("click", function() {

    lightbox.style.display = "none";

});


// Next image

nextBtn.addEventListener("click", function() {

    updateVisibleImages();

    currentIndex++;

    if (currentIndex >= visibleImages.length) {

        currentIndex = 0;

    }

    lightboxImage.src =
        visibleImages[currentIndex]
        .querySelector("img").src;

});


// Previous image

prevBtn.addEventListener("click", function() {

    updateVisibleImages();

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = visibleImages.length - 1;

    }

    lightboxImage.src =
        visibleImages[currentIndex]
        .querySelector("img").src;

});


// Close lightbox when clicking outside image

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        lightbox.style.display = "none";

    }

});


// Category filtering

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.dataset.category;


        // Remove active class

        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        // Add active class

        button.classList.add("active");


        // Show / hide images

        document.querySelectorAll(".gallery-item")
            .forEach(function(item) {

                if (
                    category === "all" ||
                    item.dataset.category === category
                ) {

                    item.style.display = "block";

                } else {

                    item.style.display = "none";

                }

            });

    });

});


// Add More Pictures button

addBtn.addEventListener("click", function() {

    imageInput.click();

});


// Select images from computer

imageInput.addEventListener("change", function() {

    const files = imageInput.files;


    for (let i = 0; i < files.length; i++) {

        const file = files[i];


        // Check if selected file is an image

        if (!file.type.startsWith("image/")) {

            continue;

        }


        // Create temporary image URL

        const imageURL =
            URL.createObjectURL(file);


        // Create gallery item

        const galleryItem =
            document.createElement("div");

        galleryItem.classList.add("gallery-item");


        // New pictures belong to Technology

        galleryItem.dataset.category =
            "technology";


        // Add image

        galleryItem.innerHTML = `
            <img
                src="${imageURL}"
                alt="New Technology Image"
            >
        `;


        // Add image to gallery

        gallery.appendChild(galleryItem);


        // Open new image in lightbox

        galleryItem.addEventListener(
            "click",
            function() {

                openLightbox(galleryItem);

            }
        );

    }


    // Reset input

    imageInput.value = "";

});


// Keyboard controls

document.addEventListener("keydown", function(event) {

    // Only work when lightbox is open

    if (lightbox.style.display === "flex") {


        // Right arrow = next image

        if (event.key === "ArrowRight") {

            nextBtn.click();

        }


        // Left arrow = previous image

        if (event.key === "ArrowLeft") {

            prevBtn.click();

        }


        // Escape = close lightbox

        if (event.key === "Escape") {

            closeBtn.click();

        }

    }

});


