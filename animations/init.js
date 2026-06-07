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
       0. LENIS SMOOTH SCROLL (Fluidy Design)
    ====================================================== */
    if (typeof Lenis !== 'undefined') {
      var lenis = new Lenis({
        autoRaf: true,
        lerp: 0.15, // Higher lerp = faster/snappier response
        wheelMultiplier: 1.5, // Scroll further per wheel tick
        smoothWheel: true,
      });

      // Sync Lenis with GSAP ScrollTrigger
      if (typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(function(time) {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      }
    }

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

        /* 3D-enhanced stat chips */
        initCardTilt('.stat-chip', {
          maxTilt:      4,
          glareOpacity: 0.05,
          scale:        1.01,
          perspective:  600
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

      var cursorRing = document.createElement('div');
      var cursorDot  = document.createElement('div');
      
      cursorRing.id = 'cursorRing';
      cursorDot.id  = 'cursorDot';
      cursorRing.setAttribute('aria-hidden', 'true');
      cursorDot.setAttribute('aria-hidden', 'true');

      var baseStyle = 'position:fixed; top:0; left:0; border-radius:50%; pointer-events:none; z-index:9999; will-change:transform; mix-blend-mode:difference;';
      
      cursorRing.style.cssText = baseStyle + 'width:40px; height:40px; border:1px solid #fff; transition:width 0.2s, height 0.2s;';
      cursorDot.style.cssText  = baseStyle + 'width:8px; height:8px; background:#fff;';

      document.body.appendChild(cursorRing);
      document.body.appendChild(cursorDot);

      var mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      var posRing = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      var posDot  = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      var isHovering = false;

      document.addEventListener('mousemove', function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { passive: true });

      // Hover effects
      var interactives = document.querySelectorAll('a, button, .glass-card');
      interactives.forEach(function(el) {
        el.addEventListener('mouseenter', function() {
          isHovering = true;
          cursorRing.style.width = '80px';
          cursorRing.style.height = '80px';
          cursorRing.style.background = 'rgba(255,255,255,0.1)';
        });
        el.addEventListener('mouseleave', function() {
          isHovering = false;
          cursorRing.style.width = '40px';
          cursorRing.style.height = '40px';
          cursorRing.style.background = 'transparent';
        });
      });

      function renderCursor() {
        // Fluid interpolation (lerp)
        posRing.x += (mouse.x - posRing.x) * 0.15;
        posRing.y += (mouse.y - posRing.y) * 0.15;
        posDot.x += (mouse.x - posDot.x) * 0.3; // Dot is faster
        posDot.y += (mouse.y - posDot.y) * 0.3;

        var ringOffset = isHovering ? 40 : 20;
        cursorRing.style.transform = 'translate3d(' + (posRing.x - ringOffset) + 'px, ' + (posRing.y - ringOffset) + 'px, 0)';
        cursorDot.style.transform  = 'translate3d(' + (posDot.x - 4) + 'px, ' + (posDot.y - 4) + 'px, 0)';
        
        requestAnimationFrame(renderCursor);
      }
      requestAnimationFrame(renderCursor);
    })();

    /* ======================================================
       10. 3D INTERACTIVE OBJECTS
       Mark sections with data attributes for 3D transitions
    ====================================================== */
    (function init3DAttributes() {
      var sections = document.querySelectorAll('section[id]');
      sections.forEach(function (section) {
        section.setAttribute('data-3d-enter', 'true');
      });

      /* Add perspective containers to section content */
      document.querySelectorAll('.section .container').forEach(function (container) {
        container.classList.add('perspective-container');
      });

      /* Add depth shadow to glass cards */
      document.querySelectorAll('.glass-card').forEach(function (card) {
        card.classList.add('depth-shadow');
      });
    })();

    /* ======================================================
       11. 3D EVENT CARD HOVER ENHANCEMENT
       Enhanced 3D hover effect with dynamic lighting
    ====================================================== */
    (function init3DCardHover() {
      setTimeout(function () {
        document.querySelectorAll('.event-card').forEach(function (card) {
          card.addEventListener('mouseenter', function () {
            if (typeof gsap !== 'undefined') {
              gsap.to(card, {
                z: 20,
                boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(0,245,255,0.15)',
                duration: 0.4,
                ease: 'power2.out'
              });
            }
          });
          card.addEventListener('mouseleave', function () {
            if (typeof gsap !== 'undefined') {
              gsap.to(card, {
                z: 0,
                boxShadow: 'var(--glass-shadow)',
                duration: 0.4,
                ease: 'power2.out'
              });
            }
          });
        });
      }, 600);
    })();

    /* ======================================================
       12. INITIALISE 3D SECTION TRANSITIONS
    ====================================================== */
    setTimeout(function() {
      if (typeof window.initScrollDepth === 'function') window.initScrollDepth();
      if (typeof window.initSectionTransitions === 'function') window.initSectionTransitions();
    }, 100);

  }); /* end onReady */

})();
