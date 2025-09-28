// Variables globales
let currentQuoteIndex = 0;
let quotes;
let totalQuotes;

// Inicializar la página cuando se carga
document.addEventListener('DOMContentLoaded', function() {
    initializeQuoteSlider();
    initializeGallery();
    addScrollAnimations();
    addParticleEffect();
    initializeAutoMusic();
    createPetals();
    createStars();
    createBubbles();
    createMagicParticles();
    createFloatingHearts();
    createSparkles();
    initializeBirthdayCountdown();
    initializeLetterToggle();
    initializeTogetherCounter();
    initializeSecretForm();
});

// Inicializar el slider de frases
function initializeQuoteSlider() {
    quotes = document.querySelectorAll('.quote-card');
    totalQuotes = quotes.length;
    
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    // Mostrar la primera frase
    showQuote(0);
    
    // Event listeners para los botones
    prevBtn.addEventListener('click', () => {
        currentQuoteIndex = (currentQuoteIndex - 1 + totalQuotes) % totalQuotes;
        showQuote(currentQuoteIndex);
    });
    
    nextBtn.addEventListener('click', () => {
        currentQuoteIndex = (currentQuoteIndex + 1) % totalQuotes;
        showQuote(currentQuoteIndex);
    });
    
    // Auto-cambio de frases cada 5 segundos
    setInterval(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % totalQuotes;
        showQuote(currentQuoteIndex);
    }, 5000);
}

// Formulario secreto con almacenamiento local
function initializeSecretForm() {
    const form = document.getElementById('secretForm');
    const clearBtn = document.getElementById('clearSecret');
    const result = document.getElementById('secretResult');
    const fromEl = document.getElementById('secretFrom');
    const textEl = document.getElementById('secretText');
    const nameInput = document.getElementById('secretName');
    const msgInput = document.getElementById('secretMessage');
    if (!form || !clearBtn || !result || !fromEl || !textEl) return;

    const KEY = 'secret_message_v1';

    // Cargar si existe
    try {
        const saved = localStorage.getItem(KEY);
        if (saved) {
            const data = JSON.parse(saved);
            showResult(data);
        }
    } catch (e) { /* ignore */ }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (nameInput?.value || '').trim();
        const message = (msgInput?.value || '').trim();
        if (!name || !message) return;
        const data = { name, message, date: new Date().toISOString() };
        try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
        showResult(data);
        form.reset();
    });

    clearBtn.addEventListener('click', () => {
        try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
        result.hidden = true;
        fromEl.textContent = '—';
        textEl.textContent = '—';
    });

    function showResult(data) {
        result.hidden = false;
        fromEl.textContent = `De: ${data.name}`;
        textEl.textContent = data.message;
    }
}

// Carta: abrir/cerrar contenido romántico
function initializeLetterToggle() {
    const btn = document.querySelector('.open-letter');
    const content = document.querySelector('.letter-content');
    if (!btn || !content) return;

    btn.addEventListener('click', () => {
        const isHidden = content.hasAttribute('hidden');
        if (isHidden) {
            content.hidden = false;
            btn.textContent = 'Cerrar carta 💌';
        } else {
            content.hidden = true;
            btn.textContent = 'Abrir mi corazón 💌';
        }
    });
}

// Contador de días/horas/minutos juntos desde una fecha de inicio
function initializeTogetherCounter() {
    const section = document.getElementById('dias-juntos');
    if (!section) return;

    const startAttr = section.getAttribute('data-start'); // formato YYYY-MM-DD
    if (!startAttr) return;

    const startDate = new Date(startAttr + 'T00:00:00');
    const daysEl = document.getElementById('together-days');
    const hoursEl = document.getElementById('together-hours');
    const minsEl = document.getElementById('together-mins');
    if (!daysEl || !hoursEl || !minsEl) return;

    function updateTogether() {
        const now = new Date();
        let diff = now - startDate; // ms
        if (diff < 0) diff = 0;

        const totalMinutes = Math.floor(diff / (1000 * 60));
        const days = Math.floor(totalMinutes / (60 * 24));
        const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
        const mins = totalMinutes % 60;

        daysEl.textContent = String(days);
        hoursEl.textContent = String(hours).padStart(2, '0');
        minsEl.textContent = String(mins).padStart(2, '0');
    }

    updateTogether();
    setInterval(updateTogether, 60 * 1000); // actualizar cada minuto
}

// Mostrar una frase específica
function showQuote(index) {
    quotes.forEach((quote, i) => {
        quote.classList.remove('active');
        if (i === index) {
            setTimeout(() => {
                quote.classList.add('active');
            }, 100);
        }
    });
}

// Inicializar efectos de la galería
function initializeGallery() {
    const photoCards = document.querySelectorAll('.photo-card');
    
    photoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
        
        // Efecto de click para ampliar imagen
        card.addEventListener('click', () => {
            const img = card.querySelector('.gallery-img');
            openImageModal(img.src, img.alt);
        });
    });
}

// Modal para ampliar imágenes
function openImageModal(src, alt) {
    // Crear modal si no existe
    let modal = document.getElementById('imageModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'imageModal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <span class="close-modal">&times;</span>
                    <img class="modal-image" src="" alt="">
                    <p class="modal-caption"></p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Estilos del modal
        const modalStyles = `
            #imageModal {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 1000;
            }
            .modal-overlay {
                background: rgba(0, 0, 0, 0.9);
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            .modal-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
                text-align: center;
            }
            .modal-image {
                max-width: 100%;
                max-height: 80vh;
                border-radius: 10px;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
            }
            .modal-caption {
                color: white;
                font-family: 'Dancing Script', cursive;
                font-size: 1.5rem;
                margin-top: 20px;
            }
            .close-modal {
                position: absolute;
                top: -40px;
                right: 0;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.2);
                transition: all 0.3s ease;
            }
            .close-modal:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: scale(1.1);
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);
        
        // Event listener para cerrar modal
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal-overlay') || e.target.classList.contains('close-modal')) {
                modal.style.display = 'none';
            }
        });
        
        // Cerrar con tecla Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }
    
    // Mostrar imagen en modal
    const modalImage = modal.querySelector('.modal-image');
    const modalCaption = modal.querySelector('.modal-caption');
    
    modalImage.src = src;
    modalImage.alt = alt;
    modalCaption.textContent = alt;
    modal.style.display = 'block';
}

// Animaciones al hacer scroll
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que necesitan animación
    const animatedElements = document.querySelectorAll('.section-title, .photo-card, .love-message, .timeline-item .content, .moment-card, .letter-card, .together-counter .count-box');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Efecto de partículas de corazones
function addParticleEffect() {
    const hero = document.querySelector('.hero');
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.opacity = '0.7';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1';
        heart.style.animation = `floatUp ${Math.random() * 3 + 4}s linear forwards`;
        
        hero.appendChild(heart);
        
        // Remover el corazón después de la animación
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 7000);
    }
    
    // Crear corazones cada cierto tiempo
    setInterval(createHeart, 2000);
    
    // Agregar animación CSS para los corazones flotantes
    const heartAnimation = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.7;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = heartAnimation;
    document.head.appendChild(styleSheet);
}

// Efecto de escritura para el título
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Smooth scroll para navegación
function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Música automática de fondo
function initializeAutoMusic() {
    const backgroundMusic = document.getElementById('backgroundMusic');
    
    if (!backgroundMusic) return;
    
    // Configurar volumen
    backgroundMusic.volume = 0.6;
    backgroundMusic.preload = 'auto';
    backgroundMusic.loop = true;

    // Función para intentar reproducir música
    function tryPlayMusic() {
        backgroundMusic.play()
            .then(() => {
                console.log('Música iniciada correctamente');
                clearRetry();
            })
            .catch(e => {
                // Algunos navegadores bloquean el autoplay con sonido.
                // Reintentamos silenciosamente cada pocos segundos.
                console.log('Autoplay bloqueado; reintentando en 3s');
                scheduleRetry();
            });
    }
    
    // Eventos para iniciar música
    const events = ['click', 'touchstart', 'keydown', 'scroll'];
    
    function startMusic() {
        tryPlayMusic();
        // Remover todos los event listeners después del primer uso
        events.forEach(event => {
            document.removeEventListener(event, startMusic);
        });
    }
    
    // Agregar event listeners de gesto de usuario para iniciar música
    events.forEach(event => {
        document.addEventListener(event, startMusic, { once: true });
    });
    
    // Intentar reproducir inmediatamente
    setTimeout(tryPlayMusic, 500);

    // Reintentos automáticos mientras no logre reproducir
    let retryTimer = null;
    function scheduleRetry() {
        clearRetry();
        retryTimer = setTimeout(tryPlayMusic, 3000);
    }
    function clearRetry() {
        if (retryTimer) {
            clearTimeout(retryTimer);
            retryTimer = null;
        }
    }

    // Si por alguna razón se pausa o se corta, reanudar
    ['pause', 'stalled', 'suspend', 'emptied', 'abort', 'error', 'ended'].forEach(ev => {
        backgroundMusic.addEventListener(ev, () => {
            // Evitar loop infinito si el usuario manualmente pausa desde herramientas
            if (backgroundMusic.paused || ev === 'ended') {
                scheduleRetry();
            }
        });
    });

    // Al cambiar visibilidad, intentar nuevamente
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) scheduleRetry();
    });
}

// Crear pétalos flotantes
function createPetals() {
    const petalsContainer = document.querySelector('.petals-container');
    const petalEmojis = ['🌸', '🌺', '🌹', '🌷', '🌼', '💮'];
    
    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
        petal.style.left = Math.random() * 100 + '%';
        petal.style.fontSize = (Math.random() * 15 + 15) + 'px';
        petal.style.animationDuration = (Math.random() * 3 + 5) + 's';
        petal.style.animationDelay = Math.random() * 2 + 's';
        
        petalsContainer.appendChild(petal);
        
        // Remover después de la animación
        setTimeout(() => {
            if (petal.parentNode) {
                petal.parentNode.removeChild(petal);
            }
        }, 8000);
    }
    
    // Crear pétalos cada cierto tiempo
    setInterval(createPetal, 1500);
}

// Crear estrellas brillantes
function createStars() {
    const starsContainer = document.querySelector('.stars-container');
    
    // Crear estrellas fijas
    for (let i = 0; i < 20; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.textContent = '✨';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        
        starsContainer.appendChild(star);
    }
}

// Crear burbujas románticas
function createBubbles() {
    const bubblesContainer = document.querySelector('.bubbles-container');
    
    function createBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = Math.random() * 60 + 20;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDuration = (Math.random() * 4 + 4) + 's';
        bubble.style.animationDelay = Math.random() * 2 + 's';
        
        bubblesContainer.appendChild(bubble);
        
        // Remover después de la animación
        setTimeout(() => {
            if (bubble.parentNode) {
                bubble.parentNode.removeChild(bubble);
            }
        }, 8000);
    }
    
    // Crear burbujas cada cierto tiempo
    setInterval(createBubble, 2000);
}

// Crear partículas mágicas
function createMagicParticles() {
    const particlesContainer = document.querySelector('.magic-particles');
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'magic-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000);
    }
    
    setInterval(createParticle, 800);
}

// Crear corazones flotantes adicionales
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const heartEmojis = ['💕', '💖', '💗', '💘', '💝', '💞'];
    
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heart.style.animationDelay = Math.random() * 3 + 's';
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 10000);
    }
    
    setInterval(createFloatingHeart, 1200);
}

// Crear destellos brillantes
function createSparkles() {
    const sparklesContainer = document.querySelector('.sparkles-container');
    const sparkleSymbols = ['✨', '⭐', '🌟', '✴️', '💫'];
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        sparkle.style.animationDelay = Math.random() * 1 + 's';
        
        sparklesContainer.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 4000);
    }
    
    setInterval(createSparkle, 600);
}

// Cuenta regresiva al cumpleaños y mensaje especial
function initializeBirthdayCountdown() {
    const section = document.getElementById('countdown');
    if (!section) return;

    const dateAttr = section.getAttribute('data-birthday'); // formato MM-DD
    if (!dateAttr) return;

    const [mmStr, ddStr] = dateAttr.split('-');
    const month = parseInt(mmStr, 10) - 1; // 0-based
    const day = parseInt(ddStr, 10);

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    const msgEl = document.getElementById('birthday-message');
    const noteEl = section.querySelector('.countdown-note');
    const gridEl = section.querySelector('.countdown-grid');

    if (!daysEl || !hoursEl || !minsEl || !secsEl || !msgEl || !gridEl) return;

    function nextBirthdayDate() {
        const now = new Date();
        let target = new Date(now.getFullYear(), month, day, 0, 0, 0, 0);
        if (target < now) {
            target = new Date(now.getFullYear() + 1, month, day, 0, 0, 0, 0);
        }
        return target;
    }

    let targetDate = nextBirthdayDate();

    // Soporte de simulación por URL (?sim=10s o ?sim=birthday)
    const urlParams = new URLSearchParams(window.location.search);
    const sim = urlParams.get('sim');
    if (sim === '10s') {
        targetDate = new Date(Date.now() + 10 * 1000);
    } else if (sim === 'birthday') {
        // Mostrar mensaje inmediatamente
        showBirthdayMessage();
        return;
    }

    function updateCountdown() {
        const now = new Date();
        let diff = targetDate - now; // ms

        if (diff <= 0) {
            // Llegó el cumpleaños
            clearInterval(timer);
            showBirthdayMessage();
            return;
        }

        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(totalSeconds / (24 * 60 * 60));
        const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
        const mins = Math.floor((totalSeconds % (60 * 60)) / 60);
        const secs = totalSeconds % 60;

        daysEl.textContent = String(days);
        hoursEl.textContent = String(hours).padStart(2, '0');
        minsEl.textContent = String(mins).padStart(2, '0');
        secsEl.textContent = String(secs).padStart(2, '0');
    }

    function showBirthdayMessage() {
        // Ocultar contador
        if (gridEl) gridEl.style.display = 'none';
        if (noteEl) noteEl.style.display = 'none';
        const demoBtn = document.getElementById('countdown-demo-btn');
        if (demoBtn) demoBtn.style.display = 'none';

        // Mensajes súper románticos
        const phrases = [
            'Hoy celebro el día más hermoso: el día en que llegó mi persona favorita al mundo. Feliz cumpleaños, mi amor. 💖',
            'Gracias por existir, por iluminar mi vida y mi corazón. Hoy y siempre, todo mi amor es para ti. 🎂✨',
            'Eres mi deseo, mi sueño y mi realidad más bonita. Que este nuevo año te abrace con todo lo bueno. Te amo. 💝',
            'Tu sonrisa es el regalo que más espero cada día. Hoy mi corazón late fuerte por ti. Feliz cumple, vida. 🌟',
            'Si el amor tuviera un nombre, llevaría el tuyo. Hoy brindamos por ti, por nosotros y por siempre. 🥂💕'
        ];

        msgEl.hidden = false;
        msgEl.innerHTML = phrases[0];

        // Cambiar frase cada 6 segundos con un suave fade
        let idx = 1;
        setInterval(() => {
            msgEl.style.opacity = '0';
            setTimeout(() => {
                msgEl.innerHTML = phrases[idx % phrases.length];
                msgEl.style.opacity = '1';
                idx++;
            }, 400);
        }, 6000);

        // Extra: lluvia de corazones por el cumple
        burstHearts();
    }

    function burstHearts() {
        const floating = document.querySelector('.floating-hearts');
        if (!floating) return;
        for (let i = 0; i < 25; i++) {
            const h = document.createElement('div');
            h.className = 'floating-heart';
            h.textContent = '💖';
            h.style.left = Math.random() * 100 + '%';
            h.style.fontSize = (Math.random() * 14 + 18) + 'px';
            h.style.animationDuration = (Math.random() * 3 + 3) + 's';
            h.style.animationDelay = (Math.random() * 1) + 's';
            floating.appendChild(h);
            setTimeout(() => h.remove(), 6000);
        }
    }

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000); // actualizar cada 1s para mostrar segundos

    // Botón de demo de 10 segundos
    const demoBtn = document.getElementById('countdown-demo-btn');
    if (demoBtn) {
        demoBtn.addEventListener('click', () => {
            targetDate = new Date(Date.now() + 10 * 1000);
        });
    }
}

// Detectar si las imágenes no cargan y mostrar placeholder
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('.gallery-img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Crear un placeholder romántico si la imagen no carga
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background: linear-gradient(45deg, #ff6b9d, #c44569);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-family: 'Dancing Script', cursive;
                font-size: 2rem;
                text-align: center;
                padding: 20px;
            `;
            placeholder.innerHTML = '💕<br>Aquí va tu foto<br>💕';
            
            this.parentNode.replaceChild(placeholder, this);
        });
    });
});
