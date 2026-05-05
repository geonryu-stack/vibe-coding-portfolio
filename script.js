// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close menu when a link is tapped (mobile)
mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (mainNav.classList.contains('open')) {
            mainNav.classList.remove('open');
            menuToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
});

// Close menu when resizing back to desktop
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth > 980 && mainNav.classList.contains('open')) {
            mainNav.classList.remove('open');
            menuToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }, 120);
});

// Subtle mascot wobble extra: respond to mouse on desktop
const teeth = document.querySelector('.teeth-character');
if (teeth && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 8;
        const y = (e.clientY / window.innerHeight - 0.5) * 6;
        teeth.style.setProperty('transform', `translate(${x}px, ${y}px)`);
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Reveal sections + cards on scroll
const revealTargets = document.querySelectorAll(
    '.section-head, .about-card, .timeline-item, .skill-card, .case, .contact-card, .stat'
);
revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => io.observe(el));
} else {
    revealTargets.forEach(el => el.classList.add('in'));
}

// Stat counter animation
const formatNum = (val, isFloat) => {
    if (isFloat) return val.toFixed(2);
    return Math.round(val).toLocaleString();
};

const animateCount = (el) => {
    const targetAttr = el.getAttribute('data-target') || el.getAttribute('data-count');
    const target = parseFloat(targetAttr);
    if (Number.isNaN(target)) return;
    const isFloat = targetAttr.includes('.');
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = formatNum(target * eased, isFloat);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = formatNum(target, isFloat);
    };

    requestAnimationFrame(step);
};

const statNums = document.querySelectorAll('.stat-num');
if (statNums.length && 'IntersectionObserver' in window) {
    const statIO = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                statIO.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => statIO.observe(el));
} else {
    statNums.forEach(animateCount);
}

// Header backdrop on scroll
const header = document.querySelector('.site-header');
if (header) {
    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}
