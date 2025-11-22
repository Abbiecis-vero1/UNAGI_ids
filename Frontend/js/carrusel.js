const slides = document.querySelectorAll('.carousel-slide');
let index = 0;


function showSlide(i) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[i].classList.add('active');
}


function nextSlide() {
    index++;
    if (index >= slides.length) {
        index = 0; // Volver al inicio
    }
    showSlide(index);
}

setInterval(nextSlide, 4000);

showSlide(index);




