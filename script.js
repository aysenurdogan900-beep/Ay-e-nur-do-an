/* === NAVBAR: scroll effect + hamburger === */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
});

hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* === SCROLL REVEAL with staggered delay === */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || '0');
            setTimeout(() => {
                entry.target.classList.add('visible');
                // Trigger bar fill animations when their card becomes visible
                entry.target.querySelectorAll('.skill-fill, .lang-fill').forEach(bar => {
                    bar.style.width = bar.dataset.width + '%';
                });
            }, delay);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Also trigger bar fills if already visible on load
document.querySelectorAll('.skill-fill, .lang-fill').forEach(bar => {
    const card = bar.closest('.reveal');
    if (card && card.classList.contains('visible')) {
        bar.style.width = bar.dataset.width + '%';
    }
});

/* === HERO PARTICLES === */
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const colors = ['#6c63ff', '#f5a623', '#2dd4bf', '#9b59b6', '#ffffff'];
    const count = 40;

    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            --dur: ${6 + Math.random() * 8}s;
            --delay: ${Math.random() * 6}s;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            width: ${1 + Math.random() * 3}px;
            height: ${1 + Math.random() * 3}px;
        `;
        container.appendChild(p);
    }
}
createParticles();

/* === CONTACT FORM === */
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');
const submitBtn = document.getElementById('submit-btn');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simulate sending
        const btnText = submitBtn.querySelector('.btn-text');
        btnText.textContent = 'Gönderiliyor...';
        submitBtn.disabled = true;

        setTimeout(() => {
            form.reset();
            btnText.textContent = 'Mesaj Gönder';
            submitBtn.disabled = false;
            successMsg.classList.add('show');
            setTimeout(() => successMsg.classList.remove('show'), 5000);
        }, 1400);
    });
}

/* === ACTIVE NAV LINK on scroll === */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link:not(.nav-cta)');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinkEls.forEach(link => {
                link.classList.toggle(
                    'active',
                    link.getAttribute('href') === `#${entry.target.id}`
                );
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

sections.forEach(sec => sectionObserver.observe(sec));

/* === FOOTER YEAR === */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* === SMOOTH TILT on glass cards (desktop only) === */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.glass').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-2px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}
