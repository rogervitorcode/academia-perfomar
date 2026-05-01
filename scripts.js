// PERFORMAR ACADEMY - INTERACTIVITY LOGIC

// ── Hero Carousel ──────────────────────────────────────────
function initHeroCarousel() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-item');
    if (slides.length === 0) return;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    setInterval(nextSlide, 5000);
}

// ── Mobile Menu ────────────────────────────────────────────
function initMobileMenu() {
    const menuBtn = document.querySelector('button.md\\:hidden');
    const navLinks = document.querySelector('ul.hidden.md\\:flex');

    menuBtn?.addEventListener('click', () => {
        navLinks.classList.toggle('hidden');
        navLinks.classList.toggle('flex');
        navLinks.classList.toggle('flex-col');
        navLinks.classList.toggle('absolute');
        navLinks.classList.toggle('top-full');
        navLinks.classList.toggle('left-0');
        navLinks.classList.toggle('right-0');
        navLinks.classList.toggle('bg-black-base');
        navLinks.classList.toggle('p-6');
        navLinks.classList.toggle('border-b');
        navLinks.classList.toggle('border-red-brand/30');
    });
}

// ── FAQ Toggle ─────────────────────────────────────────────
function toggleFaq(btn) {
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector('i');

    answer.classList.toggle('hidden');
    icon.classList.toggle('fa-plus');
    icon.classList.toggle('fa-minus');
}

// ── Athletes Carousel ──────────────────────────────────────
function initAthletesCarousel() {
    const carousel  = document.getElementById('athletes-carousel');
    const track     = document.getElementById('athletes-track');
    if (!track || !carousel) return;

    const cards     = Array.from(track.children);
    const dots      = document.querySelectorAll('.athlete-dot');
    const prevBtn   = document.getElementById('athletes-prev');
    const nextBtn   = document.getElementById('athletes-next');
    const total     = cards.length;
    let   current   = 0;
    let   autoTimer = null;

    function getPerView() {
        if (window.innerWidth >= 1024) return 3;
        if (window.innerWidth >= 768)  return 2;
        return 1;
    }

    function setup() {
        const perView   = getPerView();
        // Usa a largura do container (overflow-hidden) como base
        const container = track.parentElement;
        const cardWidth = container.offsetWidth / perView;

        // Define a largura exata de cada card em px
        cards.forEach(c => {
            c.style.width    = cardWidth + 'px';
            c.style.minWidth = cardWidth + 'px';
            c.style.maxWidth = cardWidth + 'px';
        });

        // Reposiciona sem animação
        track.style.transition = 'none';
        moveToIndex(current, false);
        // Reativa a animação no próximo frame
        requestAnimationFrame(() => {
            track.style.transition = 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    }

    function moveToIndex(idx, animate = true) {
        const perView   = getPerView();
        const maxIdx    = Math.max(0, total - perView);
        current         = Math.max(0, Math.min(idx, maxIdx));

        // Calcula o deslocamento em px baseado na largura real do card
        const cardWidthPx = cards[0] ? cards[0].offsetWidth : 0;
        const offsetPx    = cardWidthPx * current;

        if (!animate) {
            const prev = track.style.transition;
            track.style.transition = 'none';
            track.style.transform  = `translateX(-${offsetPx}px)`;
            requestAnimationFrame(() => { track.style.transition = prev; });
        } else {
            track.style.transform = `translateX(-${offsetPx}px)`;
        }

        // Atualiza dots
        dots.forEach((d, i) => {
            const isActive     = i === current;
            d.style.width      = isActive ? '2.5rem' : '1rem';
            d.style.background = isActive ? '#C0001A' : 'rgba(200,200,200,0.2)';
        });

        // Atualiza botões (desabilita visualmente nos extremos)
        if (prevBtn) prevBtn.style.opacity = current === 0 ? '0.3' : '1';
        if (nextBtn) nextBtn.style.opacity = current >= maxIdx ? '0.3' : '1';
    }

    function startAuto() {
        stopAuto();
        autoTimer = setInterval(() => {
            const perView = getPerView();
            const maxIdx  = Math.max(0, total - perView);
            moveToIndex(current >= maxIdx ? 0 : current + 1);
        }, 6000);
    }

    function stopAuto() {
        if (autoTimer) clearInterval(autoTimer);
    }

    // Botões
    prevBtn?.addEventListener('click', () => {
        moveToIndex(current - 1);
        startAuto(); // reinicia o timer
    });
    nextBtn?.addEventListener('click', () => {
        moveToIndex(current + 1);
        startAuto();
    });

    // Dots
    dots.forEach((dot, i) => dot.addEventListener('click', () => {
        moveToIndex(i);
        startAuto();
    }));

    // Resize: recalcula tudo
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            setup();
        }, 150);
    });

    // Touch/Swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
        stopAuto();
    }, { passive: true });
    track.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            moveToIndex(diff > 0 ? current + 1 : current - 1);
        }
        startAuto();
    }, { passive: true });

    // Inicializa
    setup();
    startAuto();
}

// Initialize all when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initHeroCarousel();
    initMobileMenu();
    initAthletesCarousel();
});
