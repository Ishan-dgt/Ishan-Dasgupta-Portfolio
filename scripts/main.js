/* ============================================================
   ISHAN DASGUPTA PORTFOLIO — main.js
   Loader · Navbar · Mobile menu · Contact form · Misc UI
   ============================================================ */

(function () {
  'use strict';

  /* ===== LOADER ===== */
  const loader   = document.getElementById('loader');
  const pctEl    = document.getElementById('loader-pct');
  const loadText = document.querySelector('.loader-text');

  const phases = [
    { pct: 18,  text: 'LOADING ASSETS...' },
    { pct: 42,  text: 'BUILDING 3D ENVIRONMENT...' },
    { pct: 65,  text: 'COMPILING PROJECTS...' },
    { pct: 82,  text: 'INITIALISING UI...' },
    { pct: 96,  text: 'ALMOST READY...' },
    { pct: 100, text: 'WELCOME.' }
  ];

  let phaseIdx = 0;
  let currentPct = 0;

  function runLoader() {
    if (phaseIdx >= phases.length) return;
    const { pct, text } = phases[phaseIdx++];

    if (loadText) loadText.textContent = text;

    const interval = setInterval(() => {
      if (currentPct >= pct) { clearInterval(interval); setTimeout(runLoader, 180); return; }
      currentPct++;
      if (pctEl) pctEl.textContent = currentPct + '%';
    }, 22);
  }
  runLoader();

  /* Hide loader */
  const hideDelay = window.innerWidth < 768 ? 2200 : 2600;
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (!loader) return;
      loader.style.opacity    = '0';
      loader.style.transition = 'opacity 0.8s ease';
      setTimeout(() => {
        loader.style.display = 'none';
        document.body.style.overflow = 'visible';
        /* Trigger hero entrance after loader hides */
        document.querySelectorAll('.hero-text, .hero-visual').forEach(el => {
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
      }, 820);
    }, hideDelay);
  });

  /* Fallback: hide loader after 4s even if load never fires */
  setTimeout(() => {
    if (loader && loader.style.display !== 'none') {
      loader.style.opacity = '0';
      loader.style.transition = 'opacity 0.6s ease';
      setTimeout(() => { loader.style.display = 'none'; }, 640);
    }
  }, 4200);

  /* ===== NAVBAR SCROLL STATE ===== */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  /* ===== MOBILE MENU ===== */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose= document.getElementById('mobile-close');

  function openMobile() {
    mobileMenu?.classList.add('open');
    hamburger?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  window.closeMobile = function () {
    mobileMenu?.classList.remove('open');
    hamburger?.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger?.addEventListener('click', () => {
    mobileMenu?.classList.contains('open') ? closeMobile() : openMobile();
  });
  mobileClose?.addEventListener('click', closeMobile);

  /* Close on backdrop click */
  mobileMenu?.addEventListener('click', e => {
    if (e.target === mobileMenu) closeMobile();
  });

  /* Close on ESC */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobile();
  });

  /* ===== SMOOTH SCROLL for anchor links ===== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '72'
      );
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ===== CONTACT FORM ===== */
  const form    = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');

  window.submitForm = function (e) {
    e.preventDefault();
    if (!form) return;

    const name    = document.getElementById('f-name')?.value.trim();
    const email   = document.getElementById('f-email')?.value.trim();
    const message = document.getElementById('f-message')?.value.trim();

    /* Validation */
    if (!name || !email || !message) {
      showFormMsg('Please fill in all required fields.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormMsg('Please enter a valid email address.', 'error');
      return;
    }

    /* Submit button state */
    const btn = form.querySelector('.form-submit');
    if (btn) {
      btn.disabled        = true;
      btn.innerHTML       = '<i class="fas fa-spinner fa-spin"></i> SENDING...';
    }

    /* Simulate async (replace with fetch to your endpoint / EmailJS / Formspree) */
    setTimeout(() => {
      showFormMsg('✓ Message sent successfully! I\'ll get back to you soon.', 'success');
      form.reset();
      if (btn) {
        btn.disabled  = false;
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> SEND MESSAGE';
      }
    }, 1600);
  };

  function showFormMsg(text, type) {
    if (!formMsg) return;
    formMsg.textContent  = text;
    formMsg.className    = 'form-msg ' + type;
    formMsg.style.display= 'block';
    setTimeout(() => { formMsg.style.display = 'none'; }, 6000);
  }

  /* ===== GSAP SCROLL ANIMATIONS ===== */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    /* Section titles zoom-from-blur */
    gsap.utils.toArray('.section-title').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 36, filter: 'blur(6px)' },
        {
          opacity: 1, y: 0, filter: 'blur(0px)',
          duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    /* Hero badge & greeting */
    if (document.querySelector('.hero-badge')) {
      gsap.from('.hero-badge', { opacity: 0, y: 20, duration: 0.7, delay: 0.4, ease: 'power2.out' });
      gsap.from('.hero-greeting', { opacity: 0, y: 20, duration: 0.7, delay: 0.6, ease: 'power2.out' });
    }

    /* Project cards stagger */
    gsap.utils.toArray('.project-card').forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 48, rotationY: -5 },
        {
          opacity: 1, y: 0, rotationY: 0,
          duration: 0.85, ease: 'power3.out',
          delay: i * 0.12,
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    /* Experience card slide-in */
    gsap.utils.toArray('.exp-card').forEach(card => {
      gsap.fromTo(card,
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0,
          duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    /* Contact links stagger */
    gsap.utils.toArray('.contact-link-item').forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0,
          duration: 0.6, ease: 'power2.out',
          delay: i * 0.08,
          scrollTrigger: {
            trigger: item,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    /* About card */
    const aboutCard = document.querySelector('.about-card');
    if (aboutCard) {
      gsap.fromTo(aboutCard,
        { opacity: 0, scale: 0.92, rotationY: -8 },
        {
          opacity: 1, scale: 1, rotationY: 0,
          duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutCard,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    /* Social icons bounce */
    gsap.utils.toArray('.social-icon').forEach((icon, i) => {
      gsap.fromTo(icon,
        { opacity: 0, y: 30, scale: 0.7 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.6, ease: 'back.out(1.6)',
          delay: i * 0.07,
          scrollTrigger: {
            trigger: icon,
            start: 'top 92%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }

  /* ===== KEYBOARD ACCESSIBILITY ===== */
  document.addEventListener('keydown', e => {
    if (e.key === 'Tab') document.body.classList.add('keyboard-nav');
  });
  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
  });

  /* ===== DETECT TOUCH for tilt disable ===== */
  if (window.matchMedia('(hover: none)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(el => {
      if (el._vanillaTilt) el._vanillaTilt.destroy();
    });
  }

  /* ===== ADD BACKGROUND BLOBS ===== */
  const blobHTML = `
    <div class="bg-blob bg-blob-1"></div>
    <div class="bg-blob bg-blob-2"></div>
    <div class="bg-blob bg-blob-3"></div>
  `;
  document.body.insertAdjacentHTML('afterbegin', blobHTML);

  /* ===== PERFORMANCE: Pause Three.js when not visible ===== */
  /* Handled in three-bg.js via visibilitychange */

  /* ===== PREFERS-REDUCED-MOTION warning ===== */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    console.info('Portfolio: Reduced motion mode active — animations minimised.');
  }

  console.log(
    '%c ISHAN DASGUPTA PORTFOLIO ',
    'background: linear-gradient(135deg, #00f5ff, #7c3aed); color: #000; font-weight: bold; font-size: 14px; padding: 6px 12px; border-radius: 4px;'
  );
  console.log('%c Built with Three.js · GSAP · Vanilla JS ', 'color: #94a3b8; font-size: 11px;');

})();
