// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
let dark = false;

themeToggle.addEventListener('click', () => {
  dark = !dark;
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeToggle.textContent = dark ? '☀️' : '🌙';
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
// Close on link click
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== NAVBAR SHADOW ON SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 10 ? '0 4px 24px rgba(0,0,0,0.08)' : '';
});

// ===== COUNTDOWN — Target: 25 April 2026, 00:00:00 IST =====
// IST = UTC+5:30, so we specify explicit UTC time: 25 Apr 2026 00:00:00 IST = 24 Apr 2026 18:30:00 UTC
const launchDate = new Date('2026-04-24T18:30:00Z');

function pad(n) { return String(n).padStart(2, '0'); }

function setFlip(id, val) {
  const el = document.getElementById(id);
  const formatted = pad(val);
  if (el.textContent !== formatted) {
    el.classList.add('flip');
    setTimeout(() => el.classList.remove('flip'), 150);
    el.textContent = formatted;
  }
}

function updateCountdown() {
  const now  = new Date();
  const diff = launchDate - now;

  if (diff <= 0) {
    ['cDays','cHours','cMins','cSecs'].forEach(id => {
      document.getElementById(id).textContent = '00';
    });
    return;
  }

  setFlip('cDays',  Math.floor(diff / 864e5));
  setFlip('cHours', Math.floor((diff % 864e5) / 36e5));
  setFlip('cMins',  Math.floor((diff % 36e5) / 6e4));
  setFlip('cSecs',  Math.floor((diff % 6e4) / 1e3));
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===== REGISTER INTEREST FORM (Hero card) =====
function handleRegister(e) {
  e.preventDefault();
  const btn = document.getElementById('regBtn');
  const email = document.getElementById('regEmail');

  btn.textContent = '✓ You\'re on the list!';
  btn.style.background = 'linear-gradient(135deg,#059669,#10b981)';
  btn.disabled = true;
  email.value = '';

  setTimeout(() => {
    btn.textContent = 'Register Interest →';
    btn.style.background = '';
    btn.disabled = false;
  }, 5000);
}

// ===== CTA FORM (Bottom section) =====
function handleCTA(e) {
  e.preventDefault();
  const btn   = document.getElementById('ctaBtn');
  const email = document.getElementById('ctaEmail');
  const msg   = document.getElementById('ctaSuccess');

  btn.textContent = '✓ Registered!';
  btn.disabled    = true;
  email.value     = '';
  msg.textContent = '🎉 Great! You\'ll get first access on 25th April 2026.';

  setTimeout(() => {
    btn.textContent = 'Get Early Access →';
    btn.disabled    = false;
    msg.textContent = '';
  }, 6000);
}

// ===== CAROUSEL DOTS =====
const dots = document.querySelectorAll('.carousel-dots .dot');
let currentDot = 0;
setInterval(() => {
  dots[currentDot].classList.remove('active');
  currentDot = (currentDot + 1) % dots.length;
  dots[currentDot].classList.add('active');
}, 3500);

// ===== INTERSECTION OBSERVER — fade-in on scroll =====
const observerOpts = { threshold: 0.12 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

document.querySelectorAll(
  '.mentor-card, .module-card, .agenda-item, .event-card, .review-card, .ambs-step, .feature-card'
).forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});
