// ============================================
// AMOR.JS - EFECTOS Y ANIMACIONES
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Crear pétalos flotantes
    createPetals();

    // Animación de aparición al hacer scroll
    initScrollAnimations();

    // Inicializar control de música de fondo
    initBackgroundMusic();
});

// ============================================
// PÉTALOS FLOTANTES
// ============================================

function createPetals() {
    const petalsContainer = document.getElementById('petals');
    if (!petalsContainer) return;

    const petalCount = 20;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';

        // Posición aleatoria horizontal
        petal.style.left = Math.random() * 100 + '%';

        // Tamaño aleatorio
        const size = Math.random() * 10 + 10;
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';

        // Duración y retraso aleatorios
        const duration = Math.random() * 5 + 8;
        const delay = Math.random() * 10;
        petal.style.animationDuration = duration + 's';
        petal.style.animationDelay = delay + 's';

        // Color aleatorio rosa/rojo
        const colors = [
            'radial-gradient(ellipse at center, #ffb6c1 0%, #ff69b4 100%)',
            'radial-gradient(ellipse at center, #ffc0cb 0%, #ff1493 100%)',
            'radial-gradient(ellipse at center, #ffe4e1 0%, #db7093 100%)',
            'radial-gradient(ellipse at center, #f8bbd9 0%, #e91e63 100%)'
        ];
        petal.style.background = colors[Math.floor(Math.random() * colors.length)];

        petalsContainer.appendChild(petal);
    }
}

// ============================================
// ANIMACIONES AL SCROLL
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar tarjetas de importancia
    document.querySelectorAll('.importance-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(card);
    });

    // Observar razones de amor
    document.querySelectorAll('.love-reason').forEach((reason, index) => {
        reason.style.opacity = '0';
        reason.style.transform = 'translateX(-50px)';
        reason.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(reason);
    });

    // Observar mensaje especial
    const messageContent = document.querySelector('.message-content');
    if (messageContent) {
        messageContent.style.opacity = '0';
        messageContent.style.transform = 'translateY(30px)';
        messageContent.style.transition = 'all 0.8s ease';
        observer.observe(messageContent);
    }
}

// Añadir clase para animación
document.addEventListener('DOMContentLoaded', function () {
    // Añadir estilos para la clase animate-in
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) translateX(0) !important;
        }
    `;
    document.head.appendChild(style);
});

// ============================================
// EFECTO PARALLAX SUAVE EN HERO
// ============================================

window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ============================================
// GALERÍA DE FOTOS - NAVEGACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    const gallery = document.getElementById('photoGallery');
    if (!gallery) return;

    // 1. Navegación con flechas del teclado
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') gallery.scrollBy({ left: 380, behavior: 'smooth' });
        if (e.key === 'ArrowLeft') gallery.scrollBy({ left: -380, behavior: 'smooth' });
    });

    // 2. Soporte de arrastre con el Mouse (Desktop Drag)
    let isDown = false;
    let startX;
    let scrollLeft;

    gallery.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - gallery.offsetLeft;
        scrollLeft = gallery.scrollLeft;
        gallery.style.scrollSnapType = 'none';
    });

    gallery.addEventListener('mouseleave', () => isDown = false);

    gallery.addEventListener('mouseup', () => {
        isDown = false;
        gallery.style.scrollSnapType = 'x mandatory';
    });

    gallery.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - gallery.offsetLeft;
        const walk = (x - startX) * 2;
        gallery.scrollLeft = scrollLeft - walk;
    });

    // 3. Soporte táctil mejorado
    let touchStartX = 0;
    let touchScrollLeft = 0;

    gallery.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].pageX;
        touchScrollLeft = gallery.scrollLeft;
    });

    gallery.addEventListener('touchmove', (e) => {
        const touchX = e.touches[0].pageX;
        const walk = (touchStartX - touchX) * 1.5;
        gallery.scrollLeft = touchScrollLeft + walk;
    });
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
