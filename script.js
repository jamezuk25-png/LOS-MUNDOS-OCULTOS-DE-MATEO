// script.js
function toggleAudio(audioId, btnElement) {
    const audio = document.getElementById(audioId);
    const card = btnElement.closest('.card');
    const texto = card.querySelector('.contenido-texto');
    const imagen = card.querySelector('.imagen-episodio');

    if (audio.paused) {
        audio.play();
        btnElement.innerText = "Pausar";
        // Usamos visibility en lugar de display: none para mantener el espacio
        texto.style.display = "none";
        if (imagen) imagen.style.display = "block";
    } else {
        audio.pause();
        btnElement.innerText = "Reproducir";
        texto.style.display = "block";
        if (imagen) imagen.style.display = "none";
    }
}

const swiper = new Swiper('.swiper', {
    centeredSlides: true, 
    
    slidesPerView: 1, 
    
    spaceBetween: 20, 
    
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});