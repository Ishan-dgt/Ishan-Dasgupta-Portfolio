/* ============================================================
   ISHAN DASGUPTA PORTFOLIO — cursor.js
   Custom magnetic cursor with hover states
   ============================================================ */

(function () {
  'use strict';

  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');
  if (!cursor || !cursorRing) return;

  /* Detect touch — hide cursor on touch devices */
  if (window.matchMedia('(hover: none)').matches) {
    cursor.style.display     = 'none';
    cursorRing.style.display = 'none';
    return;
  }

  let cx = -100, cy = -100;
  let rx = -100, ry = -100;

  function onMouseMove(e) {
    cx = e.clientX;
    cy = e.clientY;
  }
  document.addEventListener('mousemove', onMouseMove);

  /* Dot follows immediately; ring lags */
  function renderCursor() {
    rx += (cx - rx) * 0.13;
    ry += (cy - ry) * 0.13;

    cursor.style.left     = cx + 'px';
    cursor.style.top      = cy + 'px';
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';

    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  /* ---------- HOVER STATES ---------- */
  const INTERACTIVE = 'a, button, .glass-card, .nav-cta, .btn-primary, .btn-secondary, .project-link, .social-icon, .contact-link-item, .skill-tag, .tech-tag, .hamburger, .mobile-close';

  let hovered = false;

  document.addEventListener('mouseover', e => {
    if (e.target.closest(INTERACTIVE)) {
      if (hovered) return;
      hovered = true;
      cursor.style.width      = '18px';
      cursor.style.height     = '18px';
      cursor.style.background = 'var(--purple2)';
      cursor.style.boxShadow  = '0 0 14px var(--purple2), 0 0 28px rgba(168,85,247,0.5)';
      cursorRing.style.width  = '52px';
      cursorRing.style.height = '52px';
      cursorRing.style.borderColor = 'rgba(168,85,247,0.45)';
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(INTERACTIVE)) {
      hovered = false;
      cursor.style.width      = '10px';
      cursor.style.height     = '10px';
      cursor.style.background = 'var(--cyan)';
      cursor.style.boxShadow  = '0 0 14px var(--cyan), 0 0 28px rgba(0,245,255,0.4)';
      cursorRing.style.width  = '34px';
      cursorRing.style.height = '34px';
      cursorRing.style.borderColor = 'rgba(0,245,255,0.45)';
    }
  });

  /* Click ripple */
  document.addEventListener('mousedown', () => {
    cursor.style.transform     = 'translate(-50%,-50%) scale(0.6)';
    cursorRing.style.transform = 'translate(-50%,-50%) scale(0.8)';
  });
  document.addEventListener('mouseup', () => {
    cursor.style.transform     = 'translate(-50%,-50%) scale(1)';
    cursorRing.style.transform = 'translate(-50%,-50%) scale(1)';
  });

  /* Hide when leaving window */
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity     = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity     = '1';
    cursorRing.style.opacity = '1';
  });

  /* ---------- MAGNETIC EFFECT on buttons ---------- */
  const magneticEls = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta, .social-icon');

  magneticEls.forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect     = el.getBoundingClientRect();
      const centerX  = rect.left + rect.width  / 2;
      const centerY  = rect.top  + rect.height / 2;
      const dx = (e.clientX - centerX) * 0.22;
      const dy = (e.clientY - centerY) * 0.22;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });

})();
