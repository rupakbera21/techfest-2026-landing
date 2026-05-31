/* ============================================================
   INIT — Master animation bootstrap
   ============================================================
   - Respects prefers-reduced-motion (full bypass)
   - Initialises all modules in dependency order
   - Defers heavy work until DOMContentLoaded
   ============================================================ */
(function () {
  'use strict';

  /* ---- Reduced-motion guard ---- */
  var reducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Wait for DOM + a brief idle tick ---- */
  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      /* Already loaded — defer one frame so main.js renders first */
      requestAnimationFrame(fn);
    }
  }

  onReady(function () {

    /* ======================================================
       If user prefers reduced motion — only apply opacity
       fades, skip transform-heavy effects.
    ====================================================== */
    if (reducedMotion) {
      /* Ensure reveals still work via simple opacity */
      document.querySelectorAll('.reveal,.timeline-item').forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return; /* skip all motion modules */
    }

    /* ======================================================
       1. TITLE GLOW
       First — no DOM queries needed except #heroTitle
    ====================================================== */
    if (typeof initTitleGlow === 'function') {
      initTitleGlow();
    }

    /* ======================================================
       2. DIGITAL RAIN
       Inject canvas before content layers are measured
    ====================================================== */
    if (typeof initDigitalRain === 'function') {
      initDigitalRain();
    }

    /* ======================================================
       3. MAGNETIC — Buttons sitewide
    ====================================================== */
    if (typeof initMagnetic === 'function') {
      /* Buttons — moderate pull */
      initMagnetic('.btn--primary', 0.40);
      initMagnetic('.btn--glass',   0.35);
      initMagnetic('.btn--outline', 0.30);

      /* Speaker nav arrows — strong pull (small targets) */
      initMagnetic('.speaker-nav-btn', 0.55);

      /* Social icons in footer */
      initMagnetic('.social-btn', 0.50);
    }

    /* ======================================================
       4. CARD TILT
       Deferred slightly so cards are rendered by main.js first
    ====================================================== */
    setTimeout(function () {
      if (typeof initCardTilt === 'function') {
        /* Event cards — full 3D tilt */
        initCardTilt('.event-card', {
          maxTilt:      7,
          glareOpacity: 0.10,
          scale:        1.025,
          perspective:  900
        });

        /* Speaker cards — gentler tilt (portrait-focused) */
        initCardTilt('.speaker-card', {
          maxTilt:      5,
          glareOpacity: 0.08,
          scale:        1.02,
          perspective:  800
        });

        /* About feature cards */
        initCardTilt('.about__feature', {
          maxTilt:      6,
          glareOpacity: 0.07,
          scale:        1.015,
          perspective:  700
        });
      }
    }, 400); /* 400ms delay ensures dynamic cards are rendered */

    /* ======================================================
       5. ENHANCED STAGGER ENTRANCE (via GSAP if available)
    ====================================================== */
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {

      /* Event cards — dramatic stagger */
      ScrollTrigger.create({
        trigger: '#eventsGrid',
        start:   'top 85%',
        once:    true,
        onEnter: function () {
          var cards = document.querySelectorAll('.event-card');
          gsap.fromTo(cards,
            { opacity: 0, y: 50, scale: 0.94, rotationX: 8 },
            {
              opacity: 1, y: 0, scale: 1, rotationX: 0,
              duration:  0.65,
              stagger:   0.08,
              ease:      'power3.out',
              clearProps: 'rotationX'
            }
          );
        }
      });

      /* Speaker carousel — slide in from right */
      ScrollTrigger.create({
        trigger: '#speakersTrack',
        start:   'top 88%',
        once:    true,
        onEnter: function () {
          var cards = document.querySelectorAll('.speaker-card');
          gsap.fromTo(cards,
            { opacity: 0, x: 60 },
            { opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
          );
        }
      });

      /* About feature cards — scale-up */
      ScrollTrigger.create({
        trigger: '#aboutFeatures',
        start:   'top 85%',
        once:    true,
        onEnter: function () {
          var feats = document.querySelectorAll('.about__feature');
          gsap.fromTo(feats,
            { opacity: 0, y: 30, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.4)' }
          );
        }
      });

      /* Sponsor logos — fade in sequence */
      ScrollTrigger.create({
        trigger: '#sponsors',
        start:   'top 85%',
        once:    true,
        onEnter: function () {
          var logos = document.querySelectorAll('.sponsor-logo');
          gsap.fromTo(logos,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out' }
          );
        }
      });

      /* Register CTA band — punch in */
      ScrollTrigger.create({
        trigger: '#register',
        start:   'top 80%',
        once:    true,
        onEnter: function () {
          var registerTitle = document.querySelector('#registerTitle');
          if (registerTitle) {
            gsap.fromTo(registerTitle,
              { opacity: 0, scale: 0.92, y: 30 },
              { opacity: 1, scale: 1,    y: 0, duration: 0.9, ease: 'power4.out' }
            );
          }
        }
      });
    }

    /* ======================================================
       6. NAVBAR — Active link underline morphing
    ====================================================== */
    (function initNavIndicator() {
      var links = document.querySelectorAll('.navbar__links a');
      links.forEach(function (link) {
        link.addEventListener('mouseenter', function () {
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(link, { '--underline-w': '0%' }, { '--underline-w': '100%', duration: 0.3, ease: 'power2.out' });
          }
        });
      });
    })();

    /* ======================================================
       7. HERO STAT CHIPS — Floating micro-animation
    ====================================================== */
    setTimeout(function () {
      var chips = document.querySelectorAll('#heroStats .stat-chip');
      chips.forEach(function (chip, i) {
        chip.style.willChange   = 'transform';
        chip.style.animation    = 'float ' + (3.5 + i * 0.4) + 's ease-in-out ' + (i * 0.3) + 's infinite';
      });
    }, 1500); /* after countup starts */

    /* ======================================================
       8. SCROLL PROGRESS INDICATOR
    ====================================================== */
    (function initScrollProgress() {
      var bar = document.createElement('div');
      bar.id  = 'scrollProgress';
      bar.setAttribute('aria-hidden', 'true');
      bar.style.cssText = [
        'position:fixed', 'top:0', 'left:0',
        'height:2px', 'width:0%',
        'background:linear-gradient(90deg, #00f5ff, #ff00cc)',
        'z-index:9999',
        'will-change:width',
        'pointer-events:none',
        'box-shadow:0 0 8px rgba(0,245,255,0.6)'
      ].join(';');
      document.body.appendChild(bar);

      window.addEventListener('scroll', function () {
        var doc  = document.documentElement;
        var pct  = (window.scrollY / (doc.scrollHeight - doc.clientHeight)) * 100;
        bar.style.width = pct.toFixed(2) + '%';
      }, { passive: true });
    })();

    /* ======================================================
       9. CURSOR GLOW TRAIL
    ====================================================== */
    (function initCursorGlow() {
      /* Only on desktop */
      if (window.matchMedia('(hover: none)').matches) return;

      var dot = document.createElement('div');
      dot.id  = 'cursorGlow';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.cssText = [
        'position:fixed',
        'width:320px', 'height:320px',
        'border-radius:50%',
        'background:radial-gradient(circle, rgba(0,245,255,0.055) 0%, transparent 70%)',
        'pointer-events:none',
        'z-index:0',
        'transform:translate(-50%,-50%)',
        'will-change:left,top',
        'transition:left 0.12s ease-out, top 0.12s ease-out'
      ].join(';');
      document.body.appendChild(dot);

      document.addEventListener('mousemove', function (e) {
        dot.style.left = e.clientX + 'px';
        dot.style.top  = e.clientY + 'px';
      }, { passive: true });
    })();

  }); /* end onReady */

})();
