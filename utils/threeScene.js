/* ============================================================
   THREE SCENE — Particle field hero background
   ============================================================ */
(function () {
  'use strict';

  var scene, camera, renderer, particles, animFrame;
  var mouse = { x: 0, y: 0 };
  var windowHalf = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  var PARTICLE_COUNT = 3500;
  var canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  // ---- Scene setup ----
  scene  = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 350;

  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // ---- Particle geometry ----
  var positions = new Float32Array(PARTICLE_COUNT * 3);
  var colors    = new Float32Array(PARTICLE_COUNT * 3);
  var sizes     = new Float32Array(PARTICLE_COUNT);
  var velocities = [];
  var basePositions = [];

  var cColor = new THREE.Color('#00f5ff');
  var mColor = new THREE.Color('#ff00cc');
  var pColor = new THREE.Color('#7b2fff');

  for (var i = 0; i < PARTICLE_COUNT; i++) {
    var i3 = i * 3;
    var isGrid = i < PARTICLE_COUNT * 0.4;

    var x, y, z;
    if (isGrid) {
      // Circuit-grid arrangement
      var col = Math.floor(i / 20);
      var row = i % 20;
      x = (col - 35) * 18 + (Math.random() - 0.5) * 6;
      y = (row - 10) * 22 + (Math.random() - 0.5) * 6;
      z = (Math.random() - 0.5) * 80;
    } else {
      // Random scatter (depth nebula)
      var r = 240 + Math.random() * 120;
      var theta = Math.random() * Math.PI * 2;
      var phi   = Math.acos(2 * Math.random() - 1);
      x = r * Math.sin(phi) * Math.cos(theta);
      y = r * Math.sin(phi) * Math.sin(theta);
      z = (Math.random() - 0.5) * 200;
    }

    positions[i3]     = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;
    basePositions.push(x, y, z);

    velocities.push(
      (Math.random() - 0.5) * 0.04,
      (Math.random() - 0.5) * 0.04,
      (Math.random() - 0.5) * 0.02
    );

    // Color distribution: 60% cyan, 25% magenta, 15% purple
    var roll = Math.random();
    var c = roll < 0.6 ? cColor : roll < 0.85 ? mColor : pColor;
    colors[i3]     = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;

    sizes[i] = isGrid ? (Math.random() * 2 + 1) : (Math.random() * 1.2 + 0.3);
  }

  var geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size',     new THREE.BufferAttribute(sizes, 1));

  // ---- Shader material ----
  var material = new THREE.ShaderMaterial({
    uniforms: {
      uTime:       { value: 0.0 },
      uMouse:      { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: renderer.getPixelRatio() }
    },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform float uPixelRatio;

      void main() {
        vColor = color;
        vec3 pos = position;

        // Gentle drift animation
        pos.x += sin(uTime * 0.4 + position.y * 0.01) * 2.0;
        pos.y += cos(uTime * 0.35 + position.x * 0.01) * 1.5;
        pos.z += sin(uTime * 0.25 + position.x * 0.008) * 1.0;

        // Mouse repulsion
        vec2 mouseWorld = uMouse * 350.0;
        float dist = distance(pos.xy, mouseWorld);
        float repulse = smoothstep(80.0, 0.0, dist);
        vec2 dir = normalize(pos.xy - mouseWorld + vec2(0.001));
        pos.xy += dir * repulse * 35.0;

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = size * uPixelRatio * (280.0 / -mvPos.z);
      }
    `,
    fragmentShader: `
      varying vec3 vColor;

      void main() {
        vec2 xy = gl_PointCoord - vec2(0.5);
        float r = length(xy);
        if (r > 0.5) discard;

        // Soft glowing disc
        float alpha = 1.0 - smoothstep(0.1, 0.5, r);
        float core  = 1.0 - smoothstep(0.0, 0.15, r);
        vec3 finalColor = mix(vColor * 0.6, vColor, core);
        gl_FragColor = vec4(finalColor, alpha * 0.85);
      }
    `,
    transparent: true,
    vertexColors: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // ---- Mouse tracking ----
  document.addEventListener('mousemove', function (e) {
    mouse.x = (e.clientX - windowHalf.x) / windowHalf.x;
    mouse.y = -(e.clientY - windowHalf.y) / windowHalf.y;
  });

  // ---- Touch support ----
  document.addEventListener('touchmove', function (e) {
    var t = e.touches[0];
    mouse.x = (t.clientX - windowHalf.x) / windowHalf.x;
    mouse.y = -(t.clientY - windowHalf.y) / windowHalf.y;
  }, { passive: true });

  // ---- Resize handler ----
  window.addEventListener('resize', function () {
    windowHalf.x = window.innerWidth / 2;
    windowHalf.y = window.innerHeight / 2;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ---- Scroll fade ----
  var heroSection = document.getElementById('hero');
  var scrollY = 0;
  window.addEventListener('scroll', function () {
    scrollY = window.scrollY;
  }, { passive: true });

  // ---- Animation loop ----
  var clock = new THREE.Clock();
  function animate() {
    animFrame = requestAnimationFrame(animate);
    var t = clock.getElapsedTime();

    material.uniforms.uTime.value  = t;
    material.uniforms.uMouse.value.set(mouse.x, mouse.y);

    // Slow camera drift
    camera.position.x += (mouse.x * 8 - camera.position.x) * 0.04;
    camera.position.y += (mouse.y * 6 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);

    // Fade out as user scrolls past hero
    var heroH = heroSection ? heroSection.offsetHeight : window.innerHeight;
    var fade  = Math.max(0, 1 - (scrollY / (heroH * 0.6)));
    renderer.domElement.style.opacity = fade;

    renderer.render(scene, camera);
  }
  animate();

  // ---- Cleanup on page hide ----
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      cancelAnimationFrame(animFrame);
    } else {
      animate();
    }
  });

})();
