/* ============================================================
   SECTION TRANSITIONS — Cinematic 3D transitions between
   each major section, all scrub-linked to scroll position.
   ============================================================ */
window.initSectionTransitions = function () {
  'use strict';

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  /* ============================================================
     1. HERO → ABOUT: Zoom-through / Rush Effect
     The hero content scales up and fades as if flying past you,
     while About section rises from below with perspective tilt.
     ============================================================ */
  (function heroToAbout() {
    var heroContent = document.querySelector('.hero__content');
    var aboutSection = document.getElementById('about');
    if (!heroContent || !aboutSection) return;
    gsap.to('#hero', {
      opacity: 0,
      scale: 1.5, // Apple-style zoom out
      filter: 'blur(10px)',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true
      }
    });

    /* About section perspective entrance */
    var aboutContainer = aboutSection.querySelector('.container');
    if (aboutContainer) {
      gsap.fromTo(aboutContainer,
        {
          scale: 0.8,
          opacity: 0,
          y: 100
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: aboutSection,
            start: 'top 95%',
            end: 'top 20%',
            scrub: true
          }
        }
      );
    }
  })();

  /* ============================================================
     2. ABOUT → EVENTS: 3D Cards Fly-In from Depth
     Event cards emerge from different z-depths with rotation,
     creating a scattered-to-grid assembly effect.
     ============================================================ */
  (function aboutToEvents() {
    var eventsGrid = document.getElementById('eventsGrid');
    if (!eventsGrid) return;

    /* Wait for cards to be rendered by main.js */
    setTimeout(function () {
      var cards = eventsGrid.querySelectorAll('.event-card');
      if (!cards.length) return;

      cards.forEach(function (card, i) {
        /* Give each card a unique 3D entrance */
        var xFrom   = (i % 2 === 0 ? -1 : 1) * (30 + Math.random() * 40);
        var rotYFrom = (i % 2 === 0 ? -1 : 1) * (8 + Math.random() * 12);
        var rotXFrom = 5 + Math.random() * 10;
        var zFrom    = -100 - Math.random() * 150;

        gsap.fromTo(card,
          {
            x: xFrom,
            rotationY: rotYFrom,
            rotationX: rotXFrom,
            z: zFrom,
            opacity: 0,
            transformPerspective: 800
          },
          {
            x: 0,
            rotationY: 0,
            rotationX: 0,
            z: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 55%',
              scrub: true,
              invalidateOnRefresh: true
            }
          }
        );
      });

      /* Events section header 3D perspective tilt */
      var eventsHeader = document.querySelector('#events .section__header');
      if (eventsHeader) {
        gsap.fromTo(eventsHeader,
          {
            rotationX: 8,
            y: 50,
            opacity: 0,
            transformPerspective: 1000,
            transformOrigin: 'center bottom'
          },
          {
            rotationX: 0,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#events',
              start: 'top 85%',
              end: 'top 45%',
              scrub: true
            }
          }
        );
      }
    }, 500);
  })();

  /* ============================================================
     3. EVENTS → SPEAKERS: Depth-of-Field Camera Move
     Speaker cards slide in from the right with a 3D
     perspective rotation, like a camera panning.
     ============================================================ */
  (function eventsToSpeakers() {
    var speakersSection = document.getElementById('speakers');
    if (!speakersSection) return;

    /* Speaker section container tilts in */
    var speakerContainer = speakersSection.querySelector('.container');
    if (speakerContainer) {
      gsap.fromTo(speakerContainer,
        {
          rotationY: -6,
          x: -60,
          opacity: 0,
          transformPerspective: 1200,
          transformOrigin: 'right center'
        },
        {
          rotationY: 0,
          x: 0,
          opacity: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: speakersSection,
            start: 'top 85%',
            end: 'top 35%',
            scrub: true
          }
        }
      );
    }

    /* Individual speaker cards with staggered 3D entrance */
    setTimeout(function () {
      var speakerCards = document.querySelectorAll('.speaker-card');
      speakerCards.forEach(function (card, i) {
        gsap.fromTo(card,
          {
            rotationY: 25,
            x: 100,
            z: -80,
            opacity: 0,
            transformPerspective: 800
          },
          {
            rotationY: 0,
            x: 0,
            z: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 60%',
              scrub: true,
              invalidateOnRefresh: true
            }
          }
        );
      });
    }, 500);
  })();

  /* ============================================================
     4. SPEAKERS → TIMELINE: 3D Unfold Effect
     Timeline items unfold from a folded plane, as if a
     paper is unfolding down the page.
     ============================================================ */
  (function speakersToTimeline() {
    var timelineSection = document.getElementById('timeline');
    if (!timelineSection) return;

    /* Timeline header drops in with rotation */
    var tlHeader = timelineSection.querySelector('.section__header');
    if (tlHeader) {
      gsap.fromTo(tlHeader,
        {
          rotationX: -15,
          y: 60,
          opacity: 0,
          transformPerspective: 1000,
          transformOrigin: 'center top'
        },
        {
          rotationX: 0,
          y: 0,
          opacity: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineSection,
            start: 'top 80%',
            end: 'top 40%',
            scrub: true
          }
        }
      );
    }

    /* Timeline items unfold one by one */
    setTimeout(function () {
      var items = document.querySelectorAll('.timeline-item');
      items.forEach(function (item, i) {
        gsap.fromTo(item,
          {
            rotationX: -45,
            y: 30,
            opacity: 0,
            transformPerspective: 800,
            transformOrigin: 'top center'
          },
          {
            rotationX: 0,
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.2)',
            scrollTrigger: {
              trigger: item,
              start: 'top 92%',
              end: 'top 60%',
              scrub: true,
              invalidateOnRefresh: true
            }
          }
        );
      });

      /* Timeline progress line glow intensifies */
      var progressLine = document.querySelector('.timeline__line-progress');
      if (progressLine) {
        gsap.to(progressLine, {
          boxShadow: '0 0 20px rgba(0,245,255,0.8), 0 0 40px rgba(0,245,255,0.4)',
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline__track',
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: true
          }
        });
      }
    }, 500);
  })();

  /* ============================================================
     5. TIMELINE → SPONSORS: Logo Grid Assembly
     Sponsor logos scatter from random 3D positions and
     assemble into their grid layout.
     ============================================================ */
  (function timelineToSponsors() {
    var sponsorsSection = document.getElementById('sponsors');
    if (!sponsorsSection) return;

    /* Section header perspective drop */
    var spHeader = sponsorsSection.querySelector('.section__header');
    if (spHeader) {
      gsap.fromTo(spHeader,
        {
          scale: 0.85,
          y: 40,
          opacity: 0,
          rotationX: 10,
          transformPerspective: 1000
        },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          rotationX: 0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sponsorsSection,
            start: 'top 85%',
            end: 'top 50%',
            scrub: true
          }
        }
      );
    }

    /* Sponsor logos fly in from random 3D positions */
    setTimeout(function () {
      var logos = document.querySelectorAll('.sponsor-logo');
      logos.forEach(function (logo, i) {
        var xFrom = (Math.random() - 0.5) * 200;
        var yFrom = (Math.random() - 0.5) * 100;
        var rotFrom = (Math.random() - 0.5) * 30;

        gsap.fromTo(logo,
          {
            x: xFrom,
            y: yFrom,
            rotation: rotFrom,
            opacity: 0,
            scale: 0.6
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: logo,
              start: 'top 95%',
              end: 'top 70%',
              scrub: true,
              invalidateOnRefresh: true
            }
          }
        );
      });
    }, 500);
  })();

  /* ============================================================
     6. REGISTER CTA — Punch-In Effect
     The register band scales up dramatically with a glow pulse.
     ============================================================ */
  (function registerPunchIn() {
    var registerSection = document.getElementById('register');
    if (!registerSection) return;

    var registerContainer = registerSection.querySelector('.container');
    if (registerContainer) {
      gsap.fromTo(registerContainer,
        {
          scale: 0.8,
          opacity: 0,
          y: 60,
          rotationX: 8,
          transformPerspective: 1000,
          transformOrigin: 'center center'
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          rotationX: 0,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: registerSection,
            start: 'top 85%',
            end: 'top 40%',
            scrub: true
          }
        }
      );
    }
  })();

  /* ============================================================
     7. GLOBAL — Smooth section fade layer
     Each section gently fades slightly as it leaves viewport,
     creating depth between sections.
     ============================================================ */
  (function sectionFade() {
    document.querySelectorAll('section[id]').forEach(function (section) {
      if (section.id === 'hero') return; // hero has its own fade

      gsap.fromTo(section,
        { opacity: 0.3 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            end: 'top 40%',
            scrub: true,
            invalidateOnRefresh: true
          }
        }
      );
    });
  })();

  /* ============================================================
     8. KINETIC TYPOGRAPHY — Text Stroke Fill
     Trigger the text stroke fill effect when headers enter view.
     ============================================================ */
  (function textFillTrigger() {
    var strokeTexts = document.querySelectorAll('.text-stroke-fill');
    strokeTexts.forEach(function(el) {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        onEnter: function() { el.classList.add('fill-active'); },
        onLeaveBack: function() { el.classList.remove('fill-active'); }
      });
    });
  })();

};
