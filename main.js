/* =============================================
   MAROC ÉTERNEL — main.js
   ============================================= */

/* ── NAVBAR : effet au scroll ── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

/* ── BACK TO TOP ── */
function initBackToTop() {
  const btt = document.getElementById('btt');
  if (!btt) return;

  window.addEventListener('scroll', () => {
    btt.classList.toggle('visible', window.scrollY > 400);
  });

  btt.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── MENU MOBILE ── */
function initMobileMenu() {
  const menu   = document.getElementById('mobileMenu');
  const openBtn  = document.querySelector('.hamburger');
  const closeBtn = document.querySelector('.mobile-close');
  if (!menu) return;

  function openMobile()  { menu.classList.add('open');    document.body.style.overflow = 'hidden'; }
  function closeMobile() { menu.classList.remove('open'); document.body.style.overflow = ''; }

  openBtn  && openBtn.addEventListener('click', openMobile);
  closeBtn && closeBtn.addEventListener('click', closeMobile);

  /* Fermer en cliquant sur l'arrière-plan */
  menu.addEventListener('click', e => {
    if (e.target === menu) closeMobile();
  });

  /* Fermer après avoir cliqué un lien */
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMobile);
  });

  /* Fermer avec la touche Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobile();
  });
}

/* ── RÉVÉLATION AU SCROLL (IntersectionObserver) ── */
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target); /* Déclencher une seule fois */
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}

/* ── BOUTONS « RÉSERVER CE CIRCUIT » ── */
function initTourButtons() {
  document.querySelectorAll('.btn-tour').forEach(btn => {
    btn.addEventListener('click', () => {
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ── FORMULAIRE DE CONTACT ── */
function initContactForm() {
  const submitBtn = document.querySelector('.btn-submit');
  if (!submitBtn) return;

  submitBtn.addEventListener('click', () => {
    /* Validation simple */
    const prenom = document.querySelector('input[data-field="prenom"]');
    const email  = document.querySelector('input[data-field="email"]');

    if (prenom && !prenom.value.trim()) {
      prenom.focus();
      prenom.style.borderColor = 'rgba(220,53,69,0.6)';
      setTimeout(() => prenom.style.borderColor = '', 2000);
      return;
    }

    if (email && !email.value.includes('@')) {
      email.focus();
      email.style.borderColor = 'rgba(220,53,69,0.6)';
      setTimeout(() => email.style.borderColor = '', 2000);
      return;
    }

    /* Feedback visuel de succès */
    const original = submitBtn.textContent;
    submitBtn.textContent = '✓ Demande envoyée — Nous vous contactons sous 24h';
    submitBtn.style.background = '#1a5c2e';
    submitBtn.style.color = '#a8f0b8';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = original;
      submitBtn.style.background = '';
      submitBtn.style.color = '';
      submitBtn.disabled = false;
    }, 5000);
  });
}

/* ── NAVIGATION ACTIVE (highlight lien courant) ── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
}

/* ── SMOOTH SCROLL pour tous les liens internes ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initBackToTop();
  initMobileMenu();
  initReveal();
  initTourButtons();
  initContactForm();
  initActiveNav();
  initSmoothScroll();
});