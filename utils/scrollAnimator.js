/* ============================================================
   SCROLL ANIMATOR — GSAP ScrollTrigger orchestration
   ============================================================ */
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // ---- Navbar scroll state ----
  ScrollTrigger.create({
    start: 'top -80',
    onEnter:      function () { document.getElementById('navbar').classList.add('scrolled'); },
    onLeaveBack:  function () { document.getElementById('navbar').classList.remove('scrolled'); }
  });

  // ---- Timeline progress line ----
  var progressLine = document.querySelector('.timeline__line-progress');
  if (progressLine) {
    gsap.to(progressLine, {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.timeline__track',
        start: 'top 75%',
        end:   'bottom 30%',
        scrub: 1
      }
    });
  }

  // ---- Stagger reveals with GSAP (enhanced over pure CSS) ----
  gsap.utils.toArray('[data-gsap-stagger]').forEach(function (container) {
    var children = container.children;
    gsap.fromTo(children,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 82%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // ---- Hero title clip-path reveal ----
  var heroTitle = document.querySelector('.hero__title');
  if (heroTitle) {
    gsap.from(heroTitle, {
      clipPath: 'inset(0 100% 0 0)',
      opacity: 0,
      duration: 1.4,
      ease: 'power4.out',
      delay: 0.3
    });
  }

  // ---- About section left/right reveals ----
  var aboutLeft  = document.querySelector('.about__text');
  var aboutRight = document.querySelector('.about__stats');
  if (aboutLeft) {
    gsap.from(aboutLeft, {
      x: -60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: aboutLeft, start: 'top 80%' }
    });
  }
  if (aboutRight) {
    gsap.from(aboutRight, {
      x: 60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: aboutRight, start: 'top 80%' }
    });
  }

  // ---- Section headers scale in ----
  gsap.utils.toArray('.section__header').forEach(function (el) {
    gsap.from(el, {
      opacity: 0, y: 30, scale: 0.97, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  // ---- Speaker cards horizontal slide ----
  var speakerCards = document.querySelectorAll('.speaker-card');
  speakerCards.forEach(function (card, i) {
    gsap.from(card, {
      opacity: 0, x: 30, duration: 0.6, delay: i * 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: '.speakers__track', start: 'top 85%' }
    });
  });

  // ---- Sponsor marquee pause on hover ----
  document.querySelectorAll('.sponsor-marquee__track').forEach(function (track) {
    track.addEventListener('mouseenter', function () {
      track.style.animationPlayState = 'paused';
    });
    track.addEventListener('mouseleave', function () {
      track.style.animationPlayState = 'running';
    });
  });
}
