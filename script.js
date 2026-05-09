// === Navbar shadow on scroll ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 8);
});

// === Mobile menu toggle ===
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// === Reveal on scroll ===
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// === Animated counters ===
const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const start = performance.now();
    const format = (n) => target >= 1000 ? n.toLocaleString('es-ES') : n.toString();

    const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = format(Math.floor(eased * target));
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = format(target);
    };
    requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// === Live heart rate simulation ===
const heartRateEl = document.getElementById('heartRate');
if (heartRateEl) {
    setInterval(() => {
        const variation = Math.floor(Math.random() * 7) - 3;
        const newRate = Math.max(65, Math.min(82, 72 + variation));
        heartRateEl.textContent = newRate;
    }, 1500);
}

// === Reservation form ===
const form = document.getElementById('reserveForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input').value.trim();
    if (!email) return;

    formMsg.textContent = '✓ ¡Gracias! Te enviaremos los detalles a ' + email;
    formMsg.style.color = '#dbeafe';
    form.reset();

    setTimeout(() => { formMsg.textContent = ''; }, 6000);
});
