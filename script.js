let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    currentSlide++;
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }
    showSlide(currentSlide);
}

setInterval(nextSlide, 4500);
const sections = document.querySelectorAll(".content");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const pos = section.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
});
function toggleTheme() {
    document.body.classList.toggle("light");
}
