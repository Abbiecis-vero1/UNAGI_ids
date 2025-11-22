const images = [
    "../img/scene1.jpg",
    "../img/scene2.jpg",
    "../img/scene3.jpg"
];

let index = 0;
const heroSection = document.querySelector(".hero-carousel");

function changeBackground() {
    heroSection.style.backgroundImage = `url('${images[index]}')`;
    index = (index + 1) % images.length;
}

changeBackground(); // Imagen inicial
setInterval(changeBackground, 4000); // Cambia cada 4 segundos

