let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

showSlides(slideIndex);

// Automatic slideshow
let slideInterval = setInterval(() => {
    moveSlide(1);
}, 3000); // Change slide every 3 seconds

function moveSlide(n) {
    showSlides(slideIndex += n);
    resetInterval();
}

function showSlides(n) {
    if (n >= totalSlides) { slideIndex = 0; }
    if (n < 0) { slideIndex = totalSlides - 1; }

    slides.forEach((slide, index) => {
        slide.style.transform = `translateX(${-slideIndex * 100}%)`;
    });
}

function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        moveSlide(1);
    }, 3000);
}

