/* ============================================================
   COUNT UP — Animated number counter hook
   ============================================================ */
function useCountUp(el, target, suffix, duration) {
  duration = duration || 2000;
  var start = null;
  var startVal = 0;

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function step(timestamp) {
    if (!start) start = timestamp;
    var progress = Math.min((timestamp - start) / duration, 1);
    var current  = Math.floor(easeOutQuart(progress) * (target - startVal) + startVal);
    el.textContent = current + (suffix || '');
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + (suffix || '');
  }

  requestAnimationFrame(step);
}

/* Attach to all [data-countup] elements when they enter view */
function initCountUps() {
  var elements = document.querySelectorAll('[data-countup]');
  if (!elements.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el     = entry.target;
        var target = parseInt(el.dataset.countup, 10);
        var suffix = el.dataset.suffix || '';
        useCountUp(el, target, suffix, 2200);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  elements.forEach(function (el) { observer.observe(el); });
}
