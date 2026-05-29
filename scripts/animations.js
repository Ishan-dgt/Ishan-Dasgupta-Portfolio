/* ============================================================
   ISHAN DASGUPTA PORTFOLIO — animations.js
   Scroll observer · Typed text · Counters · Skill bars · Parallax
   ============================================================ */

(function () {
  'use strict';

  /* ===== TYPED TEXT ===== */
  const roles = [
    'Data Analyst',
    'Business Analyst',
    'ML Engineer',
    'Power BI Developer',
    'SQL Specialist',
    'IT Consultant'
  ];

  const typedEl = document.getElementById('typed-text');
  if (typedEl) {
    let roleIdx = 0, charIdx = 0, deleting = false;

    function typeLoop() {
      const current = roles[roleIdx];
      if (!deleting) {
        typedEl.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(typeLoop, 2000);
          return;
        }
        setTimeout(typeLoop, 80);
      } else {
        typedEl.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx  = (roleIdx + 1) % roles.length;
          setTimeout(typeLoop, 350);
          return;
        }
        setTimeout(typeLoop, 40);
      }
    }
    setTimeout(typeLoop, 1200);
  }

  /* ===== INTERSECTION OBSERVER FACTORY ===== */
  function createObserver(threshold = 0.15, rootMargin = '0px 0px -60px 0px') {
    return new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible', 'aos-animate');
          /* Don't unobserve — keep animate class */
        }
      });
    }, { threshold, rootMargin });
  }

  const sectionObserver = createObserver(0.1);

  /* ===== AOS ELEMENTS ===== */
  const obs = createObserver(0.12);
  document.querySelectorAll('[data-aos]').forEach(el => obs.observe(el));

  /* Section eyebrows & titles */
  document.querySelectorAll('.section-eyebrow, .section-title').forEach(el => {
    sectionObserver.observe(el);
  });

  /* ===== TIMELINE ITEMS ===== */
  document.querySelectorAll('.timeline-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.15}s`;
    sectionObserver.observe(el);
  });

  /* ===== SKILL BARS ===== */
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.skill-bar');
        bars.forEach(bar => {
          const w = bar.getAttribute('data-width') || 0;
          bar.style.width = w + '%';
          bar.classList.add('animated');
        });
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.skill-category').forEach(cat => barObserver.observe(cat));

  /* ===== COUNTER ANIMATION ===== */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const start = performance.now();

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value    = Math.floor(easeOutCubic(progress) * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.about-counter-val').forEach(animateCounter);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });

  const aboutCounters = document.querySelector('.about-counters');
  if (aboutCounters) counterObserver.observe(aboutCounters);

  /* ===== PARALLAX ===== */
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  function updateParallax() {
    const scrollY = window.scrollY;

    /* Hero orb gentle parallax */
    const orbWrap = document.querySelector('.hero-orb-wrap');
    if (orbWrap) {
      orbWrap.style.transform = `translateY(${scrollY * 0.08}px)`;
    }

    /* Background blobs */
    document.querySelectorAll('.bg-blob-1').forEach(b => {
      b.style.transform = `translate(${scrollY * -0.04}px, ${scrollY * 0.04}px)`;
    });
    document.querySelectorAll('.bg-blob-2').forEach(b => {
      b.style.transform = `translate(${scrollY * 0.03}px, ${scrollY * -0.03}px)`;
    });

    ticking = false;
  }

  /* ===== ACTIVE NAV HIGHLIGHT ===== */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => navObserver.observe(s));

  /* ===== GLOWING SCAN LINES ON CARDS ===== */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });

  /* ===== SCROLL PROGRESS BAR ===== */
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const winH = document.documentElement.scrollHeight - window.innerHeight;
      const pct  = winH > 0 ? (window.scrollY / winH) * 100 : 0;
      progressBar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ===== BACK TO TOP VISIBILITY ===== */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
  }

  /* ===== VANILLA TILT INIT ===== */
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max:          8,
      speed:        400,
      glare:        true,
      'max-glare':  0.12,
      perspective:  1200
    });
  }

  /* ===== STAGGER CARD REVEAL ===== */
  function staggerReveal(selector, delayStep = 0.1) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const siblings = entry.target.closest(selector + '-wrap, .projects-grid, .skills-grid, .about-counters, .social-icons')?.querySelectorAll(selector) || [];
          const idx = Array.from(siblings).indexOf(entry.target);
          entry.target.style.transitionDelay = `${idx * delayStep}s`;
          entry.target.classList.add('aos-animate');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(selector).forEach(el => observer.observe(el));
  }

  staggerReveal('.project-card', 0.12);
  staggerReveal('.skill-category', 0.08);
  staggerReveal('.social-icon', 0.06);

  /* ===== FOOTER & SOCIAL REVEAL ===== */
  sectionObserver.observe(document.querySelector('#social') || document.body);

  /* ===== MOBILE SAFE VIEWPORT ===== */
  function setVH() {
    document.documentElement.style.setProperty('--vh', window.innerHeight * 0.01 + 'px');
  }
  setVH();
  window.addEventListener('resize', setVH);

})();
