/* ============================================================
   PARALLAX — Subtle mouse parallax for depth layers
   ============================================================ */
function useParallax(selector, intensity) {
  intensity = intensity || 0.02;
  var elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  var mouseX = 0, mouseY = 0;
  var targetX = 0, targetY = 0;
  var raf;

  document.addEventListener('mousemove', function (e) {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function loop() {
    targetX += (mouseX - targetX) * 0.08;
    targetY += (mouseY - targetY) * 0.08;

    elements.forEach(function (el) {
      var depth = parseFloat(el.dataset.depth || 1);
      var dx = targetX * intensity * depth * 40;
      var dy = targetY * intensity * depth * 40;
      el.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0)';
    });
    raf = requestAnimationFrame(loop);
  }
  loop();
}
