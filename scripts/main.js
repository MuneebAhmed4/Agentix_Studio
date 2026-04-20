/**
 * Agentix Studio — Main JavaScript
 * Handles: scroll animations, navbar, mobile menu,
 *          counter animations, particles, form validation
 */

'use strict';

// ── DOM Ready ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initRevealAnimations();
  initParticles();
  initCounters();
  initContactForm();
  initSmoothScrollLinks();
  initProcessStepHighlight();
});

// ══════════════════════════════════════════════════════════
// NAVBAR — sticky with scroll class
// ══════════════════════════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const currentScroll = window.scrollY;
        if (currentScroll > 60) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ══════════════════════════════════════════════════════════
// MOBILE MENU
// ══════════════════════════════════════════════════════════
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  if (!toggle || !menu) return;

  let isOpen = false;

  toggle.addEventListener('click', () => {
    isOpen = !isOpen;
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-hidden', String(!isOpen));

    if (isOpen) {
      menu.classList.add('open');
      animateHamburger(toggle, true);
    } else {
      menu.classList.remove('open');
      animateHamburger(toggle, false);
    }
  });

  // Close on nav link click
  menu.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false;
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
      animateHamburger(toggle, false);
    });
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      isOpen = false;
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
      animateHamburger(toggle, false);
      toggle.focus();
    }
  });
}

function animateHamburger(btn, open) {
  const spans = btn.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
}

// ══════════════════════════════════════════════════════════
// REVEAL ANIMATIONS (Intersection Observer)
// ══════════════════════════════════════════════════════════
function initRevealAnimations() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Add stagger for grid children
        const siblings = entry.target.parentElement?.querySelectorAll('.reveal');
        if (siblings && siblings.length > 1) {
          let delay = 0;
          siblings.forEach((sib, i) => {
            if (sib === entry.target) delay = i * 80;
          });
          entry.target.style.transitionDelay = `${delay}ms`;
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
}

// ══════════════════════════════════════════════════════════
// PARTICLES
// ══════════════════════════════════════════════════════════
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const PARTICLE_COUNT = 25;
  const colors = [
    'rgba(124,58,237,0.7)',
    'rgba(6,182,212,0.6)',
    'rgba(168,85,247,0.5)',
    'rgba(59,130,246,0.5)',
  ];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');

    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;
    const color = colors[Math.floor(Math.random() * colors.length)];

    Object.assign(p.style, {
      left: `${x}%`,
      width: `${size}px`,
      height: `${size}px`,
      background: color,
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
    });

    container.appendChild(p);
  }
}

// ══════════════════════════════════════════════════════════
// COUNTER ANIMATIONS
// ══════════════════════════════════════════════════════════
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1800;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }

  requestAnimationFrame(update);
}

// ══════════════════════════════════════════════════════════
// CONTACT FORM VALIDATION & SUBMISSION
// ══════════════════════════════════════════════════════════
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('form-submit');
  const successEl = document.getElementById('formSuccess');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    clearErrors();

    // Validate
    const isValid = validateForm(form);
    if (!isValid) return;

    // Simulate submission
    setLoadingState(submitBtn, true);

    try {
      await simulateApiCall(1500);
      // Show success
      form.style.display = 'none';
      successEl.removeAttribute('hidden');
      successEl.style.display = 'flex';
    } catch (err) {
      console.error('Form submission error:', err);
      setLoadingState(submitBtn, false);
    }
  });

  // Live validation on blur
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => {
      validateField(field);
    });
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        validateField(field);
      }
    });
  });
}

function validateForm(form) {
  const fields = [
    { id: 'fname', label: 'First name' },
    { id: 'lname', label: 'Last name' },
    { id: 'email', label: 'Email', type: 'email' },
    { id: 'service', label: 'Service' },
    { id: 'message', label: 'Message', minLength: 20 },
  ];

  let isValid = true;
  fields.forEach(({ id, label, type, minLength }) => {
    const el = document.getElementById(id);
    if (!el) return;

    const val = el.value.trim();
    let error = '';

    if (!val) {
      error = `${label} is required.`;
    } else if (type === 'email' && !isValidEmail(val)) {
      error = 'Please enter a valid email address.';
    } else if (minLength && val.length < minLength) {
      error = `Please provide more detail (minimum ${minLength} characters).`;
    }

    if (error) {
      showFieldError(id, error);
      isValid = false;
    }
  });

  return isValid;
}

function validateField(field) {
  const id = field.id;
  const val = field.value.trim();
  let error = '';

  if (field.hasAttribute('required') && !val) {
    error = 'This field is required.';
  } else if (field.type === 'email' && val && !isValidEmail(val)) {
    error = 'Please enter a valid email address.';
  }

  if (error) {
    showFieldError(id, error);
    return false;
  } else {
    clearFieldError(id);
    return true;
  }
}

function showFieldError(id, message) {
  const field = document.getElementById(id);
  const errorEl = document.getElementById(`${id}-error`);
  if (field) field.classList.add('error');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
}

function clearFieldError(id) {
  const field = document.getElementById(id);
  const errorEl = document.getElementById(`${id}-error`);
  if (field) field.classList.remove('error');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => {
    el.textContent = '';
    el.classList.remove('visible');
  });
  document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setLoadingState(btn, isLoading) {
  const text = btn.querySelector('.btn-text');
  const loading = btn.querySelector('.btn-loading');
  btn.disabled = isLoading;
  if (text) text.hidden = isLoading;
  if (loading) loading.hidden = !isLoading;
}

function simulateApiCall(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ══════════════════════════════════════════════════════════
// SMOOTH SCROLL for anchor links
// ══════════════════════════════════════════════════════════
function initSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navbarHeight = document.getElementById('navbar')?.offsetHeight ?? 80;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });
}

// ══════════════════════════════════════════════════════════
// ACTIVE NAV LINK on scroll
// ══════════════════════════════════════════════════════════
function initProcessStepHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.4,
  });

  sections.forEach(section => observer.observe(section));

  // Add active nav link style
  const style = document.createElement('style');
  style.textContent = `.nav-link.active { color: var(--text-primary) !important; } .nav-link.active::after { width: 100% !important; }`;
  document.head.appendChild(style);
}

// ══════════════════════════════════════════════════════════
// SERVICE CARD hover tilt effect
// ══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.service-card, .portfolio-card, .testi-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      card.style.transform = `translateY(-4px) rotateX(${-y}deg) rotateY(${x}deg)`;
      card.style.transformStyle = 'preserve-3d';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transformStyle = '';
    });
  });
});

// ══════════════════════════════════════════════════════════
// Progress bar at top of page
// ══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  const bar = document.createElement('div');
  Object.assign(bar.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    height: '2px',
    width: '0%',
    background: 'linear-gradient(90deg, #7C3AED, #06B6D4)',
    zIndex: '9999',
    transition: 'width 0.1s linear',
    pointerEvents: 'none',
  });
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = Math.min((scrolled / maxScroll) * 100, 100);
    bar.style.width = `${pct}%`;
  }, { passive: true });
});
