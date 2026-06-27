document.addEventListener('DOMContentLoaded', () => {
    console.log("Portafolio interactivo de Julian Lozano activo.");

    // --- ANIMACIÓN DE LAS BARRAS DE PROGRESO ---
    const fills = document.querySelectorAll('.progress-fill');
    setTimeout(() => {
        fills.forEach(fill => {
            const styleAttr = fill.getAttribute('style');
            if (styleAttr && styleAttr.includes('width')) {
                const targetWidth = styleAttr.split(':')[1].trim();
                fill.style.width = targetWidth;
            }
        });
    }, 150);

    // --- MODAL 1: FOTO DE PERFIL EN PANTALLA COMPLETA ---
    const avatar = document.getElementById('avatarTrigger');
    const imgModal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const imgClose = document.querySelector('.modal-close');

    if (avatar && imgModal && modalImg) {
        avatar.addEventListener('click', () => {
            imgModal.classList.add('show');
            modalImg.src = avatar.src;
        });
    }
    if (imgClose) {
        imgClose.addEventListener('click', () => imgModal.classList.remove('show'));
    }
    if (imgModal) {
        imgModal.addEventListener('click', (e) => {
            if (e.target === imgModal) imgModal.classList.remove('show');
        });
    }

    // --- MODAL 2: SUBPANTALLA DE ACTIVIDADES (DEPORTES) ---
    const openSportsBtn = document.getElementById('openSportsBtn');
    const sportsModal = document.getElementById('sportsModal');
    const sportsClose = document.querySelector('.sports-close');

    if (openSportsBtn && sportsModal) {
        openSportsBtn.addEventListener('click', () => {
            sportsModal.classList.add('show');
        });
    }
    if (sportsClose) {
        sportsClose.addEventListener('click', () => {
            sportsModal.classList.remove('show');
        });
    }
    if (sportsModal) {
        sportsModal.addEventListener('click', (e) => {
            if (e.target === sportsModal) {
                sportsModal.classList.remove('show');
            }
        });
    }

    // --- INTERCAMBIO DINÁMICO DE IMÁGENES EN LA GALERÍA ---
    const mainImg = document.querySelector('.main-img');
    const thumbs = document.querySelectorAll('.thumb-img');

    if (mainImg && thumbs.length > 0) {
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                const tempSrc = mainImg.src;
                mainImg.src = thumb.src;  // La grande toma la ruta de la miniatura cliqueada
                thumb.src = tempSrc;      // La miniatura guarda la foto grande anterior
            });
        });
    }
});
// --- LÓGICA DE ANIMACIÓN MATRIX CON LA PALETA DE CONFISOFW ---
const canvas = document.getElementById('matrixCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');

    // Ajustar el canvas al tamaño completo de la pantalla al cargar y redimensionar
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Caracteres (Binario y letras de desarrollo)
    const matrixChars = "0101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ<>[]{}//--=+*#$@";
    const charArray = matrixChars.split("");

    const fontSize = 14;
    const columns = canvas.width / fontSize;

    // Array para controlar la caída vertical de cada columna
    const rainDrops = [];
    for (let x = 0; x < columns; x++) {
        rainDrops[x] = 1;
    }

    function drawMatrix() {
        // Fondo semi-transparente para crear el efecto de "estela" o rastro de las letras
        ctx.fillStyle = 'rgba(15, 23, 42, 0.05)'; 
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Color del texto utilizando tu azul acento (#38bdf8)
        ctx.fillStyle = '#38bdf8'; 
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < rainDrops.length; i++) {
            // Elige un carácter aleatorio
            const text = charArray[Math.floor(Math.random() * charArray.length)];
            
            // i * fontSize es la posición X; rainDrops[i] * fontSize es la posición Y
            ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

            // Si el carácter llega al fondo o por probabilidad aleatoria, regresa arriba
            if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            
            // Mueve el carácter hacia abajo
            rainDrops[i]++;
        }
    }

    // Ejecuta la animación a ~30 cuadros por segundo (33ms) para que sea suave pero legible
    setInterval(drawMatrix, 33);
}