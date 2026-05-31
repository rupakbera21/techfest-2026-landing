/* ============================================================
   MAIN — App bootstrap, DOM rendering, interaction handlers
   ============================================================ */
(function () {
  'use strict';

  // ---- Render helpers ----
  function svg(id, cls) {
    return '<svg class="' + (cls || 'icon') + '" aria-hidden="true"><use href="assets/icons/sprite.svg#' + id + '"/></svg>';
  }

  // ---- Render Events ----
  function renderEvents() {
    var grid = document.getElementById('eventsGrid');
    if (!grid) return;
    grid.innerHTML = EVENTS.map(function (ev) {
      return '<article class="glass-card event-card reveal" data-category="' + ev.category + '" id="' + ev.id + '">' +
        '<span class="badge badge--cyan event-card__category">' + ev.category + '</span>' +
        '<h3 class="event-card__title">' + ev.title + '</h3>' +
        '<p class="event-card__desc">' + ev.desc + '</p>' +
        '<div class="event-card__meta">' +
          '<span>' + svg('icon-users') + ' ' + ev.team + '</span>' +
          '<span class="event-card__prize">' + ev.prize + '</span>' +
          '<div class="event-card__arrow">' + svg('icon-arrow-right') + '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  // ---- Events filter ----
  function initEventFilters() {
    var filterBtns = document.querySelectorAll('.events__filter-btn');
    var cards      = document.querySelectorAll('.event-card');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.dataset.filter;
        cards.forEach(function (card) {
          if (cat === 'All' || card.dataset.category === cat) {
            card.removeAttribute('data-hidden');
            card.style.display = '';
          } else {
            card.setAttribute('data-hidden', '');
            card.style.display = 'none';
          }
        });
        // Re-trigger reveal for now-visible cards
        useScrollObserver('.event-card:not([data-hidden])');
      });
    });
  }

  // ---- Render Speakers ----
  function renderSpeakers() {
    var track = document.getElementById('speakersTrack');
    if (!track) return;
    track.innerHTML = SPEAKERS.map(function (sp) {
      return '<article class="glass-card speaker-card">' +
        '<div class="holo-ring">' +
          '<div class="speaker-card__portrait" style="border-color:' + sp.color + ';color:' + sp.color + '">' + sp.initials + '</div>' +
        '</div>' +
        '<div>' +
          '<div class="speaker-card__name">' + sp.name + '</div>' +
          '<div class="speaker-card__role">' + sp.role + '</div>' +
          '<div class="speaker-card__org text-cyan">' + sp.org + '</div>' +
        '</div>' +
        '<p class="speaker-card__topic">' + sp.topic + '</p>' +
      '</article>';
    }).join('');
  }

  // ---- Speaker nav buttons ----
  function initSpeakerNav() {
    var track  = document.getElementById('speakersTrack');
    var btnL   = document.getElementById('speakerPrev');
    var btnR   = document.getElementById('speakerNext');
    if (!track || !btnL || !btnR) return;
    var scrollAmt = 296;
    btnL.addEventListener('click', function () { track.scrollBy({ left: -scrollAmt, behavior: 'smooth' }); });
    btnR.addEventListener('click', function () { track.scrollBy({ left:  scrollAmt, behavior: 'smooth' }); });
  }

  // ---- Render Timeline ----
  function renderTimeline() {
    var track = document.getElementById('timelineTrack');
    if (!track) return;
    track.innerHTML = TIMELINE.map(function (item, i) {
      return '<div class="timeline-item" id="tl-' + i + '">' +
        '<div class="timeline-item__dot"></div>' +
        '<time class="timeline-item__date">' + item.date + '</time>' +
        '<div class="timeline-item__body glass-card" style="padding:1.5rem">' +
          '<h4 class="timeline-item__title' + (item.highlight ? ' text-gradient' : '') + '">' + item.title + '</h4>' +
          '<p class="timeline-item__desc">' + item.desc + '</p>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  // ---- Render Sponsors ----
  function renderSponsors() {
    function makeTrack(list, cls) {
      var html = list.concat(list).map(function (s) {
        return '<div class="sponsor-logo">' + s.name + '</div>';
      }).join('');
      return '<div class="sponsor-marquee__track ' + (cls || '') + '">' + html + '</div>';
    }
    var title  = document.getElementById('sponsorTitle');
    var gold   = document.getElementById('sponsorGold');
    var silver = document.getElementById('sponsorSilver');
    if (title)  title.innerHTML  = makeTrack(SPONSORS.title);
    if (gold)   gold.innerHTML   = makeTrack(SPONSORS.gold);
    if (silver) silver.innerHTML = makeTrack(SPONSORS.silver, 'sponsor-marquee__track--slow');
  }

  // ---- Render Stats ----
  function renderStats() {
    var aboutStats = document.getElementById('aboutStats');
    if (aboutStats) {
      aboutStats.innerHTML = STATS.map(function (s) {
        return '<div class="glass-card stat-chip">' +
          '<span class="stat-chip__value" data-countup="' + s.value + '" data-suffix="' + s.suffix + '">0' + s.suffix + '</span>' +
          '<span class="stat-chip__label">' + s.label + '</span>' +
        '</div>';
      }).join('');
    }
  }

  // ---- Render About Features ----
  function renderAboutFeatures() {
    var grid = document.getElementById('aboutFeatures');
    if (!grid) return;
    grid.innerHTML = ABOUT_FEATURES.map(function (f) {
      return '<div class="glass-card about__feature reveal">' +
        '<div class="about__feature-icon">' + svg(f.icon) + '</div>' +
        '<div class="about__feature-title">' + f.title + '</div>' +
        '<p class="about__feature-desc">' + f.desc + '</p>' +
      '</div>';
    }).join('');
  }

  // ---- Mobile nav ----
  function initMobileNav() {
    var toggle  = document.getElementById('navToggle');
    var menu    = document.getElementById('mobileMenu');
    var links   = menu ? menu.querySelectorAll('a') : [];
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Active nav on scroll ----
  function initNavHighlight() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.navbar__links a');
    window.addEventListener('scroll', function () {
      var current = '';
      sections.forEach(function (sec) {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
      });
      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
      });
    }, { passive: true });
  }

  // ---- Init stagger delays ----
  function initStaggerDelays() {
    document.querySelectorAll('[data-stagger]').forEach(function (container) {
      Array.from(container.children).forEach(function (child, i) {
        child.style.setProperty('--delay', (i * 100) + 'ms');
      });
    });
  }

  // ---- Bootstrap ----
  document.addEventListener('DOMContentLoaded', function () {
    renderStats();
    renderEvents();
    renderAboutFeatures();
    renderSpeakers();
    renderTimeline();
    renderSponsors();
    initEventFilters();
    initSpeakerNav();
    initMobileNav();
    initNavHighlight();
    initStaggerDelays();
    initCountUps();

    // IntersectionObserver reveals
    useScrollObserver('.reveal');
    useScrollObserver('.timeline-item', { threshold: 0.2 });

    // GSAP animations
    initScrollAnimations();

    // Parallax on hero elements
    useParallax('[data-depth]', 0.015);
  });

})();
