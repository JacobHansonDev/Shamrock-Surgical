(function () {
  'use strict';

  // ---------- Navbar Scroll Effect ----------
  const navbar = document.getElementById('navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Init

  // ---------- Mobile Menu Toggle ----------
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Close menu on link click
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---------- Intersection Observers for Scroll Animations ----------
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, observerOptions);

  // Select all elements to animate
  const animElements = document.querySelectorAll('.anim-fade-up, .anim-fade-in');
  animElements.forEach(el => observer.observe(el));

  // ---------- Contact Form Handling ----------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Clear previous status
      formStatus.classList.add('hidden');
      formStatus.classList.remove('success', 'error');

      const submitBtn = contactForm.querySelector('.btn-submit');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoader = submitBtn.querySelector('.btn-loader');

      // Basic Validation
      const inputs = contactForm.querySelectorAll('[required]');
      let valid = true;
      inputs.forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#b91c1c';
        } else {
          input.style.borderColor = '';
        }
      });

      if (!valid) {
        formStatus.textContent = 'Please fill out all required fields.';
        formStatus.className = 'form-status error';
        formStatus.classList.remove('hidden');
        return;
      }

      // Enter loading state
      submitBtn.disabled = true;
      if (btnText) btnText.style.display = 'none';
      if (btnLoader) btnLoader.classList.remove('hidden');
      btnLoader.style.display = 'inline-block';

      // Simulate network request
      setTimeout(() => {
        submitBtn.disabled = false;
        if (btnText) btnText.style.display = 'inline-block';
        if (btnLoader) {
          btnLoader.classList.add('hidden');
          btnLoader.style.display = 'none';
        }

        formStatus.textContent = 'Thank you for reaching out! A member of our team will be in touch shortly.';
        formStatus.className = 'form-status success';
        formStatus.classList.remove('hidden');

        contactForm.reset();
      }, 1500);
    });

    // Clear error border on input
    contactForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.style.borderColor = '';
      });
    });
  }

  // ---------- Shamrock Heartbeat Particles ----------
  const modelWrapper = document.querySelector('.model-wrapper');
  if (modelWrapper) {
    modelWrapper.style.position = 'relative';

    function spawnShamrocks() {
      // Spawn 3-6 shamrocks per beat
      const count = Math.floor(Math.random() * 4) + 3;
      for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'shamrock-particle';
        particle.textContent = '☘'; 
        
        // Random outward trajectory
        const angle = Math.random() * Math.PI * 2;
        const distance = 160 + Math.random() * 120; // travel 160px to 280px
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        // Random rotation spin
        const rot = (Math.random() - 0.5) * 500; 

        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.setProperty('--rot', `${rot}deg`);

        modelWrapper.appendChild(particle);

        // Remove from DOM after CSS animation completes (1.2s + padding)
        setTimeout(() => particle.remove(), 1300);
      }
    }

    // Set heartbeat interval to match the CSS animation (1500ms)
    setInterval(spawnShamrocks, 1500);
    // Initial spawn
    setTimeout(spawnShamrocks, 100);
  }

})();
