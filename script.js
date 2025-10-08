// Coral Bloom - JavaScript Interactivo

document.addEventListener('DOMContentLoaded', function() {
    
    // Navegación suave
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Efecto de resaltado en el enlace activo
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Efecto parallax suave en el hero
    const hero = document.querySelector('.hero');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${parallax}px)`;
        }
        
        // Efecto de transparencia en el header
        const header = document.querySelector('.header');
        const opacity = Math.min(scrolled / 100, 0.95);
        
        if (header) {
            header.style.background = `rgba(255, 255, 255, ${0.95 + opacity * 0.05})`;
        }
    });
    
    // Animación de aparición de productos al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar todas las tarjetas de productos
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        // Inicializar estado oculto
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        observer.observe(card);
    });
    
    // Efecto de hover mejorado para las tarjetas de productos
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.boxShadow = '0 25px 70px rgba(244, 166, 205, 0.25)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 40px rgba(244, 166, 205, 0.1)';
        });
    });
    
    // Efecto de click en el botón CTA
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Efecto de onda
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            // Scroll suave a la primera sección
            const firstSection = document.querySelector('#rare-beauty');
            if (firstSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = firstSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            
            // Remover el efecto de onda después de la animación
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
    
    // Efecto de typing para el título principal
    const heroTitle = document.querySelector('.hero h2');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Iniciar el efecto después de un pequeño delay
        setTimeout(typeWriter, 1000);
    }
    
    // Partículas flotantes en el hero
    function createFloatingParticles() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'floating-particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 8 + 4}px;
                height: ${Math.random() * 8 + 4}px;
                background: rgba(244, 166, 205, ${Math.random() * 0.5 + 0.2});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: floatParticle ${Math.random() * 10 + 15}s infinite linear;
                pointer-events: none;
                z-index: 1;
            `;
            
            hero.appendChild(particle);
        }
    }
    
    // Agregar keyframes para las partículas flotantes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: rippleEffect 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .nav a.active {
            color: var(--primary-pink);
        }
        
        .nav a.active::after {
            width: 100%;
        }
    `;
    
    document.head.appendChild(style);
    
    // Crear partículas flotantes
    createFloatingParticles();
    
    // Efecto de cambio de color del logo al hacer scroll
    window.addEventListener('scroll', function() {
        const logo = document.querySelector('.logo h1');
        const scrolled = window.pageYOffset;
        
        if (logo && scrolled > 100) {
            logo.style.background = 'linear-gradient(135deg, #ff6b9d, #c44569)';
            logo.style.webkitBackgroundClip = 'text';
            logo.style.webkitTextFillColor = 'transparent';
        } else if (logo) {
            logo.style.background = 'linear-gradient(135deg, var(--primary-pink), var(--coral))';
            logo.style.webkitBackgroundClip = 'text';
            logo.style.webkitTextFillColor = 'transparent';
        }
    });
    
    // Lazy loading para imágenes (si se agregan en el futuro)
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Efecto de shake en las tarjetas de productos al hacer click
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.animation = 'shake 0.5s ease-in-out';
            
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
    
    // Agregar keyframe para el efecto shake
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0) translateY(-10px); }
            25% { transform: translateX(-5px) translateY(-10px); }
            75% { transform: translateX(5px) translateY(-10px); }
        }
    `;
    document.head.appendChild(shakeStyle);
    
    console.log('🌸 Coral Bloom cargado exitosamente! 💄');
});

// Función para cambiar el tema (funcionalidad extra)
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Cargar tema guardado
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
});


