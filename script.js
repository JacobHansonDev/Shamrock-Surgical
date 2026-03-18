/* ============================================
   SHAMROCK SURGICAL — Landing Page Scripts
   ============================================ */

(function () {
  'use strict';

  // ---------- DOM References ----------
  const navbar = document.getElementById('navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const sections = document.querySelectorAll('.section');

  // ---------- Navbar Scroll Effect ----------
  function handleNavScroll() {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ---------- Mobile Menu Toggle ----------
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Active Nav Link on Scroll ----------
  function setActiveLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  // ---------- Back to Top ----------
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---------- Scroll-triggered Fade-in ----------
  function initScrollAnimations() {
    const animTargets = document.querySelectorAll(
      '.about-card, .product-card, .stat, .contact-info-card, .contact-form, .products-cta'
    );

    animTargets.forEach((el) => el.classList.add('fade-in'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    animTargets.forEach((el) => observer.observe(el));
  }

  initScrollAnimations();

  // ---------- Animated Stat Counters ----------
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const duration = 1800;
          const start = performance.now();

          function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased);

            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          }

          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  animateCounters();

  // ---------- Contact Form ----------
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous errors
    contactForm.querySelectorAll('.error').forEach((el) => el.classList.remove('error'));
    formStatus.hidden = true;

    // Validation
    const firstName = contactForm.firstName;
    const lastName = contactForm.lastName;
    const email = contactForm.email;
    const subject = contactForm.subject;
    const message = contactForm.message;
    const errors = [];

    if (!firstName.value.trim()) {
      firstName.classList.add('error');
      errors.push('First name is required');
    }
    if (!lastName.value.trim()) {
      lastName.classList.add('error');
      errors.push('Last name is required');
    }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add('error');
      errors.push('Valid email is required');
    }
    if (!subject.value) {
      subject.classList.add('error');
      errors.push('Please select a subject');
    }
    if (!message.value.trim()) {
      message.classList.add('error');
      errors.push('Message is required');
    }

    if (errors.length > 0) {
      formStatus.hidden = false;
      formStatus.className = 'form-status error-msg';
      formStatus.textContent = errors[0];
      return;
    }

    // Simulate submission
    const submitBtn = contactForm.querySelector('.btn-submit');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    submitBtn.disabled = true;
    btnText.hidden = true;
    btnLoader.hidden = false;

    setTimeout(() => {
      submitBtn.disabled = false;
      btnText.hidden = false;
      btnLoader.hidden = true;

      formStatus.hidden = false;
      formStatus.className = 'form-status success';
      formStatus.textContent =
        'Thank you for reaching out! A member of our team will be in touch shortly.';

      contactForm.reset();
    }, 1500);
  });

  // Clear field errors on input
  contactForm.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      field.classList.remove('error');
    });
  });
})();
