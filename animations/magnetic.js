/* ============================================================
   MAGNETIC — RAF-driven magnetic pull on interactive elements
   ============================================================
   Usage: initMagnetic('.btn', 0.38)
   Reads data-magnetic-strength attr per element for overrides.
   ============================================================ */
(function () {
  'use strict';

  window.initMagnetic = function (selector, defaultStrength) {
    defaultStrength = defaultStrength || 0.38;
    var elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    elements.forEach(function (el) {
      var rect, rafId;
      var targetX = 0, targetY = 0;
      var currentX = 0, currentY = 0;
      var isHovered = false;
      var strength = parseFloat(el.dataset.magneticStrength || defaultStrength);

      /* GPU-hint the element upfront */
      el.style.willChange = 'transform';

      /* ---- Recalculate rect on enter (handles scroll offset) ---- */
      function onEnter() {
        rect = el.getBoundingClientRect();
        isHovered = true;
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      }

      /* ---- Track cursor relative to element centre ---- */
      function onMove(e) {
        if (!rect) return;
        var cx = rect.left + rect.width  / 2;
        var cy = rect.top  + rect.height / 2;
        targetX = (e.clientX - cx) * strength;
        targetY = (e.clientY - cy) * strength;
      }

      /* ---- Spring back on leave ---- */
      function onLeave() {
        isHovered = false;
        targetX = 0;
        targetY = 0;
        /* Let the RAF loop finish lerping to 0, then stop */
      }

      /* ---- Lerp loop (60fps via RAF) ---- */
      function loop() {
        var dx = targetX - currentX;
        var dy = targetY - currentY;

        /* Lerp factor: faster while hovered, spring-back when released */
        var lerpFactor = isHovered ? 0.14 : 0.09;
        currentX += dx * lerpFactor;
        currentY += dy * lerpFactor;

        // Premium 3D Tilt calculation
        var maxTilt = 15;
        var tiltX = isHovered ? -(currentY / (rect.height / 2)) * maxTilt : 0;
        var tiltY = isHovered ? (currentX / (rect.width / 2)) * maxTilt : 0;

        el.style.transform = 'translate3d(' + currentX.toFixed(2) + 'px, ' + currentY.toFixed(2) + 'px, 0) rotateX(' + tiltX.toFixed(2) + 'deg) rotateY(' + tiltY.toFixed(2) + 'deg)';

        /* Stop RAF once movement is negligible and not hovered */
        if (!isHovered && Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
          currentX = 0;
          currentY = 0;
          el.style.transform = 'translate3d(0,0,0) rotateX(0deg) rotateY(0deg)';
          return; /* exits RAF loop */
        }

        rafId = requestAnimationFrame(loop);
      }

      /* ---- Click ripple ---- */
      function onClickRipple(e) {
        var ripple = document.createElement('span');
        var r = el.getBoundingClientRect();
        var size = Math.max(r.width, r.height) * 1.5;
        ripple.style.cssText = [
          'position:absolute',
          'border-radius:50%',
          'pointer-events:none',
          'width:' + size + 'px',
          'height:' + size + 'px',
          'left:' + (e.clientX - r.left - size / 2) + 'px',
          'top:' + (e.clientY - r.top  - size / 2) + 'px',
          'background:rgba(0,245,255,0.18)',
          'transform:scale(0)',
          'animation:magnetic-ripple 0.6s cubic-bezier(0.22,1,0.36,1) forwards'
        ].join(';');
        el.style.overflow = 'hidden';
        el.style.position = el.style.position || 'relative';
        el.appendChild(ripple);
        setTimeout(function () { ripple.remove(); }, 650);
      }

      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mousemove',  onMove);
      el.addEventListener('mouseleave', onLeave);
      el.addEventListener('click',      onClickRipple);
    });
  };

})();
