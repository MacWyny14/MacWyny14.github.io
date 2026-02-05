// ============================================
// SAN VALENTÍN - JAVASCRIPT PRINCIPAL
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Crear pétalos flotantes
    createPetals();

    // Event Listeners
    setupEventListeners();

    // Inicializar control de música de fondo
    initBackgroundMusic();
});

// ============================================
// MÚSICA DE FONDO
// ============================================

function initBackgroundMusic() {
    const music = document.getElementById('bgMusic');
    const toggleBtn = document.getElementById('musicToggle');

    if (!music || !toggleBtn) return;

    let isPlaying = false;

    // Función para actualizar el botón
    function updateButton() {
        if (isPlaying) {
            toggleBtn.textContent = '🔊';
            toggleBtn.classList.add('playing');
        } else {
            toggleBtn.textContent = '🔇';
            toggleBtn.classList.remove('playing');
        }
    }

    // Toggle música al hacer clic en el botón
    toggleBtn.addEventListener('click', function () {
        if (isPlaying) {
            music.pause();
            isPlaying = false;
        } else {
            music.play().then(() => {
                isPlaying = true;
                updateButton();
            }).catch(err => {
                console.log('Error reproduciendo música:', err);
            });
        }
        updateButton();
    });

    // Intentar reproducir automáticamente al primer clic/toque en la página
    function startMusicOnInteraction() {
        if (!isPlaying) {
            music.play().then(() => {
                isPlaying = true;
                updateButton();
            }).catch(err => {
                console.log('Autoplay bloqueado, esperando interacción del usuario');
            });
        }
        // Remover listeners después del primer intento
        document.removeEventListener('click', startMusicOnInteraction);
        document.removeEventListener('touchstart', startMusicOnInteraction);
    }

    // Agregar listeners para iniciar con interacción
    document.addEventListener('click', startMusicOnInteraction);
    document.addEventListener('touchstart', startMusicOnInteraction);

    // Configurar volumen inicial
    music.volume = 0.5;
}

// ============================================
// PÉTALOS FLOTANTES
// ============================================

function createPetals() {
    const petalsContainer = document.getElementById('petals');
    const petalCount = 25;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (Math.random() * 5 + 5) + 's';
        petal.style.animationDelay = (Math.random() * 5) + 's';
        petal.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
        petal.style.width = (Math.random() * 10 + 10) + 'px';
        petal.style.height = (Math.random() * 10 + 10) + 'px';
        petalsContainer.appendChild(petal);
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Sobre - abrir al hacer clic
    const envelope = document.querySelector('.envelope');
    if (envelope) {
        envelope.addEventListener('click', function () {
            this.classList.add('open');
        });
    }

    // Corazón de la carta - ir a siguiente sección
    const heartButton = document.getElementById('heartButton');
    if (heartButton) {
        heartButton.addEventListener('click', function (e) {
            e.stopPropagation();
            goToScreen(2);
        });
    }

    // Botón continuar 1
    const continueBtn1 = document.getElementById('continueBtn1');
    if (continueBtn1) {
        continueBtn1.addEventListener('click', function () {
            goToScreen(3);
        });
    }

    // Botón continuar 2
    const continueBtn2 = document.getElementById('continueBtn2');
    if (continueBtn2) {
        continueBtn2.addEventListener('click', function () {
            goToScreen(4);
        });
    }

    // Botones de respuesta
    const yesBtn1 = document.getElementById('yesBtn1');
    const yesBtn2 = document.getElementById('yesBtn2');

    if (yesBtn1) {
        yesBtn1.addEventListener('click', function () {
            goToScreen(5);
            startCelebration();
        });
    }

    if (yesBtn2) {
        yesBtn2.addEventListener('click', function () {
            goToScreen(5);
            startCelebration();
        });
    }
}

// ============================================
// NAVEGACIÓN ENTRE PANTALLAS
// ============================================

function goToScreen(screenNumber) {
    // Ocultar todas las pantallas
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    // Mostrar la pantalla seleccionada
    const targetScreen = document.getElementById('screen' + screenNumber);
    if (targetScreen) {
        setTimeout(() => {
            targetScreen.classList.add('active');
            // Scroll al inicio
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 300);
    }
}

// ============================================
// CELEBRACIÓN FINAL
// ============================================

function startCelebration() {
    const container = document.getElementById('heartsExplosion');
    if (!container) return;

    // Crear explosión de corazones
    const hearts = ['💕', '💗', '💖', '💘', '💝', '❤️', '💓', '💞'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.animation = 'floatHeart 3s ease forwards';
            heart.style.opacity = '0';
            container.appendChild(heart);

            // Animar entrada
            setTimeout(() => {
                heart.style.opacity = '1';
                heart.style.transform = 'scale(1.5) translateY(-50px)';
                heart.style.transition = 'all 1s ease';
            }, 50);

            // Eliminar después de la animación
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }

    // Continuar creando corazones periódicamente
    setInterval(() => {
        const heart = document.createElement('span');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
        heart.style.animation = 'riseUp 4s ease forwards';
        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 300);
}

// Agregar animación de subida
const style = document.createElement('style');
style.textContent = `
    @keyframes riseUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes floatHeart {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: scale(1.5) rotate(360deg) translateY(-100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
