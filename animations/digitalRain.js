/* ============================================================
   DIGITAL RAIN — Circuit/data-stream canvas overlay
   ============================================================
   Creates a <canvas id="rainCanvas"> injected between the
   Three.js particle canvas (z-index:-1) and page content (z-index:1).
   Uses a dedicated RAF loop separate from Three.js.
   ============================================================ */
(function () {
  'use strict';

  /* ---- Config ---- */
  var CFG = {
    fontSize:       13,
    baseOpacity:    0.045,   /* column base alpha */
    mouseRadius:    180,     /* px — cursor influence zone */
    mouseBoost:     0.22,    /* extra alpha near cursor */
    speedMin:       0.4,
    speedMax:       1.1,
    columnGap:      22,      /* px between columns */
    /* Circuit-cybernetic char set */
    chars: '01アイウエオカキクケコ∆≈╔╗╚╝═║┼01101001ABCDEF><{}[]01'.split('')
  };

  /* ---- State ---- */
  var canvas, ctx, cols, drops, speeds, opacities;
  var mouse = { x: -9999, y: -9999 };
  var W, H, rafId;
  var frameCount = 0;

  /* ---- Build canvas ---- */
  function createCanvas() {
    canvas = document.createElement('canvas');
    canvas.id = 'rainCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = [
      'position:fixed',
      'top:0', 'left:0',
      'width:100%', 'height:100%',
      'z-index:0',          /* above Three.js (-1), below content (1) */
      'pointer-events:none',
      'will-change:transform' /* compositing hint */
    ].join(';');

    /* Insert after the Three.js canvas */
    var heroCanvas = document.getElementById('heroCanvas');
    if (heroCanvas && heroCanvas.parentNode) {
      heroCanvas.parentNode.insertBefore(canvas, heroCanvas.nextSibling);
    } else {
      document.body.insertBefore(canvas, document.body.firstChild);
    }

    ctx = canvas.getContext('2d', { alpha: true });
  }

  /* ---- Resize ---- */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    initColumns();
  }

  /* ---- Init column data ---- */
  function initColumns() {
    cols     = Math.floor(W / CFG.columnGap);
    drops    = [];
    speeds   = [];
    opacities = [];

    for (var i = 0; i < cols; i++) {
      drops[i]    = Math.random() * -H;               /* start above screen */
      speeds[i]   = CFG.speedMin + Math.random() * (CFG.speedMax - CFG.speedMin);
      opacities[i] = CFG.baseOpacity * (0.5 + Math.random() * 0.5);
    }
  }

  /* ---- Draw one frame ---- */
  function draw() {
    frameCount++;

    /* Fade trails — semi-transparent black wipe */
    ctx.fillStyle = 'rgba(5, 8, 16, 0.18)';
    ctx.fillRect(0, 0, W, H);

    ctx.font = CFG.fontSize + 'px "Courier New", monospace';

    for (var i = 0; i < cols; i++) {
      var x   = i * CFG.columnGap + CFG.columnGap / 2;
      var y   = drops[i];

      /* Mouse proximity boost */
      var dx   = x - mouse.x;
      var dy   = y - mouse.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var boost = dist < CFG.mouseRadius
        ? CFG.mouseBoost * (1 - dist / CFG.mouseRadius)
        : 0;

      var alpha = Math.min(1, opacities[i] + boost);

      /* Randomise between cyan and magenta accent (10% magenta) */
      var isMagenta = Math.random() < 0.06;
      var r = isMagenta ? 255 : 0;
      var g = isMagenta ? 0   : 245;
      var b = isMagenta ? 204 : 255;

      ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';

      /* Leading character brighter */
      var leadAlpha = Math.min(1, alpha * 3.5);
      ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + leadAlpha + ')';
      var char = CFG.chars[Math.floor(Math.random() * CFG.chars.length)];
      ctx.fillText(char, x, y);

      /* Trail characters at dimmer alpha */
      ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
      /* Advance drop */
      drops[i] += speeds[i] * CFG.fontSize;

      /* Reset when off screen — random restart position */
      if (drops[i] > H + CFG.fontSize * 2) {
        drops[i] = Math.random() * -H * 0.5;
        speeds[i] = CFG.speedMin + Math.random() * (CFG.speedMax - CFG.speedMin);
      }
    }
  }

  /* ---- RAF loop ---- */
  function loop() {
    draw();
    rafId = requestAnimationFrame(loop);
  }

  /* ---- Keep rain visible across entire page as user scrolls ---- */
  function onScroll() {
    canvas.style.opacity = 1;
  }

  /* ---- Public init ---- */
  window.initDigitalRain = function () {
    createCanvas();
    resize();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    document.addEventListener('mousemove', function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    /* Pause when tab is hidden — saves CPU */
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(loop);
      }
    });

    loop();
  };

})();
