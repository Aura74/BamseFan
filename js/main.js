/* ============================================
   BAMSE FAN SIDA - Main JavaScript
   Animations, interactions, and magic!
   ============================================ */

// Shared state
let lenis = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isLite = () => document.documentElement.getAttribute('data-perf') === 'lite';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initLenis();
    initAOS();
    initSwiper();
    initNavbar();
    initParticles();
    initSmoothScroll();
    initBackToTop();
    initParallax();
    initThemeToggle();
    initPerfToggle();
    initScrollProgress();
    initGallery();
    initNewsletter();
});

/* ---------- Lenis Smooth Scroll ---------- */
function initLenis() {
    if (prefersReducedMotion || isLite() || typeof Lenis === 'undefined') return;

    lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

/* ---------- AOS (Animate On Scroll) ---------- */
function initAOS() {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: prefersReducedMotion || isLite()
    });
}

/* ---------- Swiper Carousel ---------- */
function initSwiper() {
    new Swiper('.adventures-swiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 24
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30
            }
        },
        grabCursor: true,
        effect: 'slide'
    });
}

/* ---------- Navbar ---------- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = navLinks.querySelectorAll('a');

    // Scroll effect
    let lastScroll = 0;
    const handleScroll = () => {
        const currentScroll = window.scrollY;
        navbar.classList.toggle('scrolled', currentScroll > 80);
        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active link tracking
    const sections = document.querySelectorAll('section[id], header[id]');
    const observerOptions = {
        rootMargin: '-20% 0px -70% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                links.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/* ---------- Floating Particles ---------- */
function initParticles() {
    if (prefersReducedMotion || isLite()) return;

    const container = document.getElementById('particles-container');
    const particleTypes = ['particle-leaf', 'particle-honey', 'particle-star'];
    const maxParticles = 15;
    let activeParticles = 0;

    function createParticle() {
        if (activeParticles >= maxParticles) return;

        const particle = document.createElement('div');
        const type = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        particle.className = `particle ${type}`;

        // Random start position at the top
        const startX = Math.random() * window.innerWidth;
        particle.style.left = `${startX}px`;
        particle.style.top = '-20px';

        container.appendChild(particle);
        activeParticles++;

        // Animate the particle
        const duration = 6000 + Math.random() * 8000;
        const drift = (Math.random() - 0.5) * 200;
        const rotation = Math.random() * 720 - 360;

        const animation = particle.animate([
            {
                transform: `translate(0, 0) rotate(0deg)`,
                opacity: 0
            },
            {
                opacity: 0.7,
                offset: 0.1
            },
            {
                opacity: 0.7,
                offset: 0.8
            },
            {
                transform: `translate(${drift}px, ${window.innerHeight + 40}px) rotate(${rotation}deg)`,
                opacity: 0
            }
        ], {
            duration,
            easing: 'linear'
        });

        animation.onfinish = () => {
            particle.remove();
            activeParticles--;
        };
    }

    // Spawn particles periodically
    setInterval(createParticle, 800);

    // Create a few initial particles
    for (let i = 0; i < 5; i++) {
        setTimeout(createParticle, i * 300);
    }
}

/* ---------- Smooth Scroll ---------- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                const offset = 70; // Account for fixed navbar
                if (lenis) {
                    lenis.scrollTo(target, { offset: -offset });
                } else {
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            }
        });
    });
}

/* ---------- Back to Top ---------- */
function initBackToTop() {
    const btn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
        if (lenis) {
            lenis.scrollTo(0);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

/* ---------- Theme toggle (Dag / Kväll) ---------- */
function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });
}

/* ---------- Performance mode toggle (Standard / Lätt) ---------- */
function initPerfToggle() {
    const btn = document.getElementById('perfToggle');
    if (!btn) return;

    const sync = () => {
        const lite = isLite();
        btn.classList.toggle('active', lite);
        btn.title = lite ? 'Prestandaläge: Lätt' : 'Prestandaläge: Standard';
    };
    sync();

    btn.addEventListener('click', () => {
        if (isLite()) {
            document.documentElement.removeAttribute('data-perf');
            localStorage.setItem('bamse:perfMode', 'standard');
        } else {
            document.documentElement.setAttribute('data-perf', 'lite');
            localStorage.setItem('bamse:perfMode', 'lite');
        }
        sync();
        // Reload so heavy modules (Lenis/particles) re-evaluate cleanly
        location.reload();
    });
}

/* ---------- Scroll progress bar ---------- */
function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    const update = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = pct + '%';
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
}

/* ---------- Gallery + Lightbox ---------- */
function initGallery() {
    const grid = document.getElementById('galleryGrid');
    const lightbox = document.getElementById('lightbox');
    if (!grid || !lightbox) return;

    const img = document.getElementById('lightboxImg');
    const caption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const items = Array.from(grid.querySelectorAll('.gallery-item'));
    let current = 0;

    function show(i) {
        current = (i + items.length) % items.length;
        const el = items[current];
        img.src = el.dataset.full;
        img.alt = el.querySelector('img')?.alt || '';
        caption.textContent = el.dataset.caption || '';
    }

    function open(i) {
        show(i);
        lightbox.classList.add('open');
        if (lenis) lenis.stop();
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function close() {
        lightbox.classList.remove('open');
        if (lenis) lenis.start();
        document.body.style.overflow = '';
    }

    items.forEach((el, i) => {
        el.addEventListener('click', () => open(i));
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
        });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => show(current - 1));
    nextBtn.addEventListener('click', () => show(current + 1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') show(current - 1);
        else if (e.key === 'ArrowRight') show(current + 1);
    });
}

/* ---------- Newsletter (demo stub) ---------- */
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    const input = document.getElementById('newsletterEmail');
    const note = document.getElementById('newsletterNote');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = input.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

        if (!valid) {
            note.textContent = 'Oj! Kontrollera e-postadressen och försök igen.';
            note.style.color = '#FFCDD2';
            input.focus();
            return;
        }

        note.textContent = 'Tack! Du är anmäld (demo – ingen e-post skickas).';
        note.style.color = '';
        form.reset();
    });
}

/* ---------- Parallax Effects ---------- */
function initParallax() {
    if (prefersReducedMotion || isLite()) return;

    const hero = document.querySelector('.hero');
    const sun = document.querySelector('.sun');
    const sunRays = document.querySelector('.sun-rays');
    const clouds = document.querySelectorAll('.cloud');
    const bee = document.getElementById('heroBee');

    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;
        const heroHeight = hero ? hero.offsetHeight : 0;

        if (scrollY < heroHeight) {
            const progress = scrollY / heroHeight;

            if (sun) {
                sun.style.transform = `translateY(${scrollY * 0.3}px) scale(${1 + progress * 0.1})`;
            }
            if (sunRays) {
                sunRays.style.transform = `translateY(${scrollY * 0.3}px) rotate(${scrollY * 0.1}deg)`;
            }
            if (bee) {
                bee.style.transform = `translateY(${scrollY * 0.15}px)`;
            }
        }

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });
}

/* ---------- Honey Jar Easter Egg ---------- */
(function initEasterEgg() {
    const honeyJar = document.querySelector('.honey-jar-icon');
    if (!honeyJar) return;

    let clicks = 0;

    honeyJar.addEventListener('click', () => {
        clicks++;

        if (clicks >= 3) {
            clicks = 0;
            createHoneyExplosion(honeyJar);
        }
    });

    function createHoneyExplosion(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 20; i++) {
            const drop = document.createElement('div');
            drop.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                width: ${8 + Math.random() * 12}px;
                height: ${10 + Math.random() * 14}px;
                background: ${Math.random() > 0.5 ? '#F5C518' : '#D4A017'};
                border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
                pointer-events: none;
                z-index: 10000;
            `;
            document.body.appendChild(drop);

            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 100 + Math.random() * 150;
            const dx = Math.cos(angle) * velocity;
            const dy = Math.sin(angle) * velocity - 50;

            drop.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${dx}px, ${dy + 200}px) scale(0)`, opacity: 0 }
            ], {
                duration: 800 + Math.random() * 400,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => drop.remove();
        }

        // Add a fun message
        const msg = document.createElement('div');
        msg.textContent = 'DUNDERHONUNG!';
        msg.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY - 30}px;
            transform: translate(-50%, -50%);
            font-family: 'Fredoka One', cursive;
            font-size: 2rem;
            color: #D4A017;
            text-shadow: 2px 2px 0 #8B4513;
            pointer-events: none;
            z-index: 10001;
        `;
        document.body.appendChild(msg);

        msg.animate([
            { transform: 'translate(-50%, -50%) scale(0) rotate(-10deg)', opacity: 0 },
            { transform: 'translate(-50%, -50%) scale(1.2) rotate(5deg)', opacity: 1, offset: 0.3 },
            { transform: 'translate(-50%, -150%) scale(0.8) rotate(0deg)', opacity: 0 }
        ], {
            duration: 1500,
            easing: 'ease-out'
        }).onfinish = () => msg.remove();
    }
})();

/* ---------- Character Cards Touch Support ---------- */
(function initCardTouch() {
    // On mobile, allow tap to flip character cards
    if ('ontouchstart' in window) {
        document.querySelectorAll('.character-card').forEach(card => {
            card.addEventListener('click', function () {
                // Remove flipped state from other cards
                document.querySelectorAll('.character-card').forEach(c => {
                    if (c !== card) c.classList.remove('touch-flipped');
                });
                this.classList.toggle('touch-flipped');
            });
        });

        // Add CSS for touch flip
        const style = document.createElement('style');
        style.textContent = `
            .character-card.touch-flipped .character-card-inner {
                transform: rotateY(180deg);
            }
        `;
        document.head.appendChild(style);
    }
})();

/* ---------- Scroll-triggered Counter Animation ---------- */
(function initCounters() {
    const yearEl = document.querySelectorAll('.timeline-year');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    yearEl.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${i * 0.15}s`;
        observer.observe(el);
    });
})();

/* ---------- Dynamic greeting based on time of day ---------- */
(function initDynamicGreeting() {
    const tagline = document.querySelector('.hero-tagline');
    if (!tagline) return;

    const hour = new Date().getHours();
    let greeting = '';

    if (hour >= 5 && hour < 12) {
        greeting = 'God morgon! ';
    } else if (hour >= 12 && hour < 17) {
        greeting = 'God eftermiddag! ';
    } else if (hour >= 17 && hour < 22) {
        greeting = 'God kväll! ';
    } else {
        greeting = 'God natt! ';
    }

    tagline.textContent = greeting + tagline.textContent;
})();
