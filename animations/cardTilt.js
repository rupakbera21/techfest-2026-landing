/* ============================================================
   CARD TILT — 3D perspective tilt + glare overlay
   ============================================================
   Usage: initCardTilt('.event-card', { maxTilt: 8, glareOpacity: 0.12 })
   Non-destructive: adds a glare child, uses inline transform only.
   ============================================================ */
(function () {
  'use strict';

  window.initCardTilt = function (selector, options) {
    options = Object.assign({
      maxTilt:      8,      /* max rotation degrees */
      perspective:  900,    /* CSS perspective (px) */
      glareOpacity: 0.12,   /* peak glare alpha */
      scale:        1.03,   /* subtle scale-up on hover */
      lerpFactor:   0.12    /* smoothing (lower = smoother/slower) */
    }, options || {});

    var cards = document.querySelectorAll(selector);
    if (!cards.length) return;

    cards.forEach(function (card) {
      var rect;
      var targetRX = 0, targetRY = 0;
      var currentRX = 0, currentRY = 0;
      var isHovered = false;
      var rafId;
      var glare;

      /* ---- GPU hint ---- */
      card.style.willChange = 'transform';
      card.style.transformStyle = 'preserve-3d';

      /* ---- Inject glare overlay ---- */
      glare = document.createElement('div');
      glare.setAttribute('aria-hidden', 'true');
      glare.style.cssText = [
        'position:absolute', 'inset:0',
        'border-radius:inherit',
        'pointer-events:none',
        'opacity:0',
        'transition:opacity 0.35s ease',
        'z-index:2',
        'background:radial-gradient(circle at 50% 50%, rgba(0,245,255,' + options.glareOpacity + '), transparent 65%)',
        'mix-blend-mode:screen'
      ].join(';');
      card.style.position = card.style.position || 'relative';
      card.appendChild(glare);

      /* ---- RAF lerp loop ---- */
      function loop() {
        var dX = targetRX - currentRX;
        var dY = targetRY - currentRY;
        var f  = isHovered ? options.lerpFactor : 0.08;

        currentRX += dX * f;
        currentRY += dY * f;

        card.style.transform = [
          'perspective(' + options.perspective + 'px)',
          'rotateX(' + currentRX.toFixed(3) + 'deg)',
          'rotateY(' + currentRY.toFixed(3) + 'deg)',
          'scale3d(' + (isHovered ? options.scale : 1) + ',' + (isHovered ? options.scale : 1) + ',1)'
        ].join(' ');

        /* Stop when back to neutral and not hovered */
        if (!isHovered && Math.abs(dX) < 0.02 && Math.abs(dY) < 0.02) {
          currentRX = 0; currentRY = 0;
          card.style.transform = '';
          return;
        }
        rafId = requestAnimationFrame(loop);
      }

      /* ---- Mouse enter ---- */
      card.addEventListener('mouseenter', function () {
        rect = card.getBoundingClientRect();
        isHovered = true;
        glare.style.opacity = '1';
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      });

      /* ---- Mouse move ---- */
      card.addEventListener('mousemove', function (e) {
        if (!rect) return;
        var x  = e.clientX - rect.left;
        var y  = e.clientY - rect.top;
        var cx = rect.width  / 2;
        var cy = rect.height / 2;
        var nx = (x - cx) / cx; /* -1 to 1 */
        var ny = (y - cy) / cy; /* -1 to 1 */

        targetRY =  nx * options.maxTilt;
        targetRX = -ny * options.maxTilt;

        /* Move glare highlight to cursor */
        var px = (x / rect.width  * 100).toFixed(1);
        var py = (y / rect.height * 100).toFixed(1);
        glare.style.background = 'radial-gradient(circle at ' + px + '% ' + py + '%, rgba(0,245,255,' + options.glareOpacity + '), transparent 65%)';
      });

      /* ---- Mouse leave ---- */
      card.addEventListener('mouseleave', function () {
        isHovered = false;
        targetRX  = 0;
        targetRY  = 0;
        glare.style.opacity = '0';
      });
    });
  };

})();
