document.addEventListener("DOMContentLoaded", () => {
    const heroSection = document.querySelector(".hero-carousel");
  
    if (heroSection) {
        const images = [
            "../img/scene1.jpg",
            "../img/scene2.jpg",
            "../img/scene3.jpg"
        ];
        
        let bgIndex = 0;

        function changeBackground() {
            heroSection.style.backgroundImage = `url('${images[bgIndex]}')`;
            bgIndex = (bgIndex + 1) % images.length;
        }

        changeBackground(); 
        setInterval(changeBackground, 4000);
    }

    // CARRUSEL DE DIAPOSITIVAS (SLIDES)
    const slides = document.querySelectorAll('.carousel-slide');
    
    if (slides.length > 0) {
        let slideIndex = 0;

        function showSlide(i) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[i].classList.add('active');
        }

        function nextSlide() {
            slideIndex++;
            if (slideIndex >= slides.length) {
                slideIndex = 0; 
            }
            showSlide(slideIndex);
        }
        showSlide(slideIndex);
        setInterval(nextSlide, 4000);
    }

    // EFECTO FADE-IN AL HACER SCROLL
    const frases = document.querySelectorAll('.fade-in');

    function mostrarAlHacerScroll() {
        const trigger = window.innerHeight * 0.9;

        frases.forEach(frase => {
            const top = frase.getBoundingClientRect().top;
            if (top < trigger) {
                frase.classList.add('visible');
            }
        });
    }

    if (frases.length > 0) {
        window.addEventListener('scroll', mostrarAlHacerScroll);
        mostrarAlHacerScroll();
    }

});