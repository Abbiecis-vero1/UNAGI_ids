document.addEventListener("DOMContentLoaded", () => {

  // ---------- CARRUSEL ----------
  const slides = document.querySelectorAll('.carousel-slide');
  let index = 0;

  function showSlide(i) {
      slides.forEach(slide => slide.classList.remove('active'));
      slides[i].classList.add('active');
  }

  function nextSlide() {
      index++;
      if (index >= slides.length) {
          index = 0; 
      }
      showSlide(index);
  }

  if (slides.length > 0) {
      setInterval(nextSlide, 4000);
      showSlide(index);
  }

  // ---------- FADE IN ----------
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

  window.addEventListener('scroll', mostrarAlHacerScroll);
  mostrarAlHacerScroll();

});

