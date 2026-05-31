/* ============================================================
   TITLE GLOW — Hero title pulse + shimmer sweep
   ============================================================
   Injects a <style> tag with the glow-pulse keyframe and
   applies it to #heroTitle. Also runs a JS-driven shimmer
   sweep across the gradient text using background-position.
   ============================================================ */
(function () {
  'use strict';

  window.initTitleGlow = function () {
    var title = document.getElementById('heroTitle');
    if (!title) return;

    /* ---- 1. Inject keyframes via <style> ---- */
    var style = document.createElement('style');
    style.id  = 'title-glow-styles';
    style.textContent = [

      /* Main pulse — drop-shadow intensity cycles */
      '@keyframes hero-glow-pulse {',
      '  0%, 100% {',
      '    filter: drop-shadow(0 0 18px rgba(0,245,255,0.35))',
      '            drop-shadow(0 0 55px rgba(0,245,255,0.12));',
      '  }',
      '  50% {',
      '    filter: drop-shadow(0 0 48px rgba(0,245,255,0.85))',
      '            drop-shadow(0 0 110px rgba(0,245,255,0.30))',
      '            drop-shadow(0 0 180px rgba(255,0,204,0.18));',
      '  }',
      '}',

      /* Gradient shimmer sweep — background-size must be > 100% */
      '@keyframes hero-gradient-sweep {',
      '  0%   { background-position: 0%   50%; }',
      '  50%  { background-position: 100% 50%; }',
      '  100% { background-position: 0%   50%; }',
      '}',

      /* Ripple keyframe for magnetic.js click effect */
      '@keyframes magnetic-ripple {',
      '  to { transform: scale(1); opacity: 0; }',
      '}',

      /* Apply to title — respect existing fadeUp via comma-separation */
      '#heroTitle {',
      '  animation:',
      '    fadeUp          0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.35s both,',
      '    hero-gradient-sweep 6s ease-in-out                  1.6s infinite !important;',
      '  background-size: 250% 100% !important;',  /* wider than 100% enables sweep */
      '  will-change: filter, background-position;',
      '}'

    ].join('\n');

    document.head.appendChild(style);

    /* ---- 2. Year line subtle flicker ---- */
    var yearLine = title.querySelector('.hero__year-line');
    if (yearLine) {
      var yearStyle = document.createElement('style');
      yearStyle.textContent = [
        '@keyframes year-flicker {',
        '  0%,96%,100% { opacity:1; }',
        '  97% { opacity:0.4; }',
        '  98% { opacity:1; }',
        '  99% { opacity:0.6; }',
        '}',
        '.hero__year-line {',
        '  animation: year-flicker 8s ease-in-out 3s infinite;',
        '  will-change: opacity;',
        '}'
      ].join('\n');
      document.head.appendChild(yearStyle);
    }

    /* ---- 3. "TECHFEST" scan line sweep element ---- */
    var scanWrap = document.createElement('div');
    scanWrap.setAttribute('aria-hidden', 'true');
    scanWrap.style.cssText = [
      'position:absolute', 'inset:0',
      'pointer-events:none',
      'overflow:hidden',
      'border-radius:4px',
      'z-index:0'
    ].join(';');

    var scanLine = document.createElement('div');
    scanLine.style.cssText = [
      'position:absolute',
      'top:0', 'left:-100%',
      'width:60%', 'height:100%',
      'background:linear-gradient(90deg, transparent, rgba(0,245,255,0.08), transparent)',
      'animation:scan-sweep 4s ease-in-out 2s infinite',
      'will-change:transform'
    ].join(';');

    var scanStyle = document.createElement('style');
    scanStyle.textContent = '@keyframes scan-sweep { 0%{transform:translateX(0)} 100%{transform:translateX(300%)} }';
    document.head.appendChild(scanStyle);

    scanWrap.appendChild(scanLine);

    /* Wrap the title text in a relative container so scan is scoped */
    title.style.position = 'relative';
    title.style.display  = 'inline-block';
    title.appendChild(scanWrap);
  };

})();
