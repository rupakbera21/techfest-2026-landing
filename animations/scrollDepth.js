/* ============================================================
   SCROLL DEPTH — Multi-layer parallax depth system
   Creates floating particle planes and 3D grid that shift
   with scroll for a sense of depth through the page.
   ============================================================ */
window.initScrollDepth = function () {
  'use strict';

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  /* ---- Reduced motion check ---- */
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  /* ============================================================
     1. Floating Parallax Orbs (CSS-based depth particles)
     ============================================================ */
  var orbContainer = document.createElement('div');
  orbContainer.className = 'depth-layer';
  orbContainer.setAttribute('aria-hidden', 'true');
  orbContainer.id = 'depthOrbs';
  document.body.insertBefore(orbContainer, document.body.firstChild);

  var orbColors  = ['cyan', 'magenta', 'purple'];
  var NUM_ORBS   = 18;
  var orbs       = [];

  for (var i = 0; i < NUM_ORBS; i++) {
    var orb  = document.createElement('div');
    var size = 4 + Math.random() * 8;
    var colorName = orbColors[i % 3];
    orb.className = 'parallax-particle parallax-particle--' + colorName;
    orb.style.width  = size + 'px';
    orb.style.height = size + 'px';
    orb.style.left   = Math.random() * 100 + '%';
    orb.style.top    = Math.random() * 100 + '%';
    orb.style.opacity = '0';
    orbContainer.appendChild(orb);

    orbs.push({
      el:    orb,
      speed: 0.2 + Math.random() * 0.8,  // parallax speed multiplier
      x:     parseFloat(orb.style.left),
      baseTop: parseFloat(orb.style.top),
      drift: (Math.random() - 0.5) * 40,  // horizontal drift
      size:  size
    });
  }

  /* Fade in orbs after initial load */
  setTimeout(function () {
    orbs.forEach(function (o, idx) {
      gsap.to(o.el, {
        opacity: 0.15 + Math.random() * 0.35,
        duration: 1.5,
        delay: idx * 0.08,
        ease: 'power2.out'
      });
    });
  }, 800);

  /* Scroll-driven parallax for orbs */
  window.addEventListener('scroll', function () {
    var sy = window.scrollY;
    orbs.forEach(function (o) {
      var yOffset = sy * o.speed * -0.15;
      var xDrift  = Math.sin(sy * 0.002 + o.drift) * o.drift * 0.5;
      o.el.style.transform = 'translate(' + xDrift.toFixed(1) + 'px, ' + yOffset.toFixed(1) + 'px)';
    });
  }, { passive: true });

  /* ============================================================
     2. 3D Perspective Grid (floor-like grid)
     ============================================================ */
  var grid = document.createElement('div');
  grid.className = 'grid-3d';
  grid.setAttribute('aria-hidden', 'true');
  grid.id = 'perspectiveGrid';
  document.body.insertBefore(grid, document.body.firstChild);

  /* Grid scroll animation — subtle rotation shift */
  gsap.to(grid, {
    rotateX: 55,
    opacity: 0.08,
    ease: 'none',
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 2
    }
  });

  /* ============================================================
     3. Glow Orbs (large ambient lighting) per section
     ============================================================ */
  var sections = document.querySelectorAll('section[id]');

  sections.forEach(function (section) {
    /* Create 2 glow orbs per section */
    for (var g = 0; g < 2; g++) {
      var glow = document.createElement('div');
      glow.className = 'glow-orb glow-orb--' + orbColors[g % 3];
      glow.setAttribute('aria-hidden', 'true');
      glow.style.width  = (250 + Math.random() * 200) + 'px';
      glow.style.height = glow.style.width;
      glow.style.left   = (g === 0 ? -10 + Math.random() * 30 : 60 + Math.random() * 30) + '%';
      glow.style.top    = (20 + Math.random() * 60) + '%';
      glow.style.opacity = '0';
      section.style.position = 'relative';
      section.appendChild(glow);

      /* Fade in with scroll */
      gsap.to(glow, {
        opacity: 0.6,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse'
        }
      });

      /* Floating animation */
      gsap.to(glow, {
        y: g === 0 ? -30 : 20,
        x: g === 0 ? 15 : -10,
        duration: 4 + g * 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    }
  });

  /* ============================================================
     4. Section Depth Transition Lines
     ============================================================ */
  sections.forEach(function (section, idx) {
    if (idx === 0) return; // skip hero

    var divider = document.createElement('div');
    divider.className = 'section-divider-3d';
    divider.setAttribute('aria-hidden', 'true');
    section.parentNode.insertBefore(divider, section);

    gsap.from(divider, {
      scaleX: 0,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: divider,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });
  });

};
