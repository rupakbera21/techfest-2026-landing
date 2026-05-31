/* ============================================================
   SCROLL OBSERVER — IntersectionObserver utility hook
   ============================================================ */
function useScrollObserver(selector, options) {
  var defaults = { threshold: 0.15, rootMargin: '0px 0px -60px 0px' };
  var opts = Object.assign({}, defaults, options || {});
  var elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, opts);

  elements.forEach(function (el) { observer.observe(el); });
  return observer;
}
