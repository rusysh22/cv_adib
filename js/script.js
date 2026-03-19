/* ============================================================
   CV Portfolio – Interactivity
   Vanilla JS – No dependencies
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Elements ----
  const navbar       = document.getElementById('navbar');
  const hamburger    = document.getElementById('hamburger');
  const navLinks     = document.getElementById('navLinks');
  const navOverlay   = document.getElementById('navOverlay');
  const themeToggle  = document.getElementById('themeToggle');
  const themeIcon    = document.getElementById('themeIcon');
  const sections     = document.querySelectorAll('section[id]');
  const navItems     = document.querySelectorAll('.nav-links a[href^="#"]');
  const reveals      = document.querySelectorAll('.reveal');

  // ============================================================
  // 1. DARK / LIGHT THEME TOGGLE
  // ============================================================
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
  }

  // ============================================================
  // 2. MOBILE HAMBURGER MENU
  // ============================================================
  hamburger.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', closeMenu);

  // Close menu when a nav link is clicked
  navItems.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  function toggleMenu() {
    navLinks.classList.toggle('open');
    navOverlay.classList.toggle('show');
    navbar.classList.toggle('nav-open');
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    navOverlay.classList.remove('show');
    navbar.classList.remove('nav-open');
  }

  // ============================================================
  // 3. NAVBAR SCROLL EFFECT (shrink on scroll)
  // ============================================================
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // ============================================================
  // 4. ACTIVE NAV LINK HIGHLIGHT (Intersection Observer)
  // ============================================================
  const sectionObserverOptions = {
    root: null,
    rootMargin: '-40% 0px -60% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, sectionObserverOptions);

  sections.forEach(sec => sectionObserver.observe(sec));

  // ============================================================
  // 5. SCROLL REVEAL ANIMATION (Intersection Observer)
  // ============================================================
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  }, revealObserverOptions);

  reveals.forEach(el => revealObserver.observe(el));

  // ============================================================
  // 6. SMOOTH SCROLL WITH OFFSET (for fixed navbar)
  // ============================================================
  navItems.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offsetTop = target.offsetTop - 70;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });

});
