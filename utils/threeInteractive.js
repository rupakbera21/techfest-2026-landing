/* ============================================================
   THREE INTERACTIVE — Advanced Singularity Core (WebGL Shader)
   Cinematic scroll-linked camera and particle physics.
   ============================================================ */
(function () {
  'use strict';

  if (typeof THREE === 'undefined' || typeof window.SingularityShaders === 'undefined') return;

  var canvas = document.getElementById('sceneCanvas');
  if (!canvas) return;

  var scene    = new THREE.Scene();
  var camera   = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 3000);
  camera.position.z = 800;

  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  /* ---- Shared state ---- */
  var mouse     = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
  var scrollY   = 0;
  var docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  var animFrame = null;
  var clock     = new THREE.Clock();

  /* ============================================================
     THE SINGULARITY CORE (Shader-driven Particle Swarm)
     ============================================================ */
  var PARTICLE_COUNT = 8000;
  
  var geometry = new THREE.BufferGeometry();
  var positions = new Float32Array(PARTICLE_COUNT * 3);
  var sizes = new Float32Array(PARTICLE_COUNT);
  var velocities = new Float32Array(PARTICLE_COUNT * 3);

  for (var i = 0; i < PARTICLE_COUNT; i++) {
    // Generate particles in a galactic disc formation
    var radius = Math.random() * Math.random() * 800 + 10; 
    var angle = Math.random() * Math.PI * 2;
    var height = (Math.random() - 0.5) * (1500 / (radius + 10)); // thicker in middle

    positions[i * 3 + 0] = radius * Math.cos(angle);
    positions[i * 3 + 1] = radius * Math.sin(angle);
    positions[i * 3 + 2] = height;

    sizes[i] = Math.random() * 20.0 + 5.0;

    velocities[i * 3 + 0] = (Math.random() - 0.5) * 0.2;
    velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.2;
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.2;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aVelocity', new THREE.BufferAttribute(velocities, 3));

  var uniforms = {
    uTime:   { value: 0.0 },
    uMouse:  { value: new THREE.Vector2(0.5, 0.5) },
    uScroll: { value: 0.0 }
  };

  var material = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: window.SingularityShaders.vertexShader,
    fragmentShader: window.SingularityShaders.fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  var particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);

  /* ============================================================
     AMBIENT STARFIELD (Background Depth)
     ============================================================ */
  var starGeo = new THREE.BufferGeometry();
  var starCount = 3000;
  var starPos = new Float32Array(starCount * 3);
  for(var i=0; i<starCount; i++) {
    starPos[i*3] = (Math.random() - 0.5) * 4000;
    starPos[i*3+1] = (Math.random() - 0.5) * 4000;
    starPos[i*3+2] = (Math.random() - 0.5) * 4000 - 1000;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  var starMat = new THREE.PointsMaterial({
    color: 0x888888,
    size: 2,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending
  });
  var stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  /* ============================================================
     EVENT LISTENERS
     ============================================================ */
  document.addEventListener('mousemove', function (e) {
    mouse.targetX = e.clientX / window.innerWidth;
    mouse.targetY = e.clientY / window.innerHeight;
  }, { passive: true });

  window.addEventListener('scroll', function () {
    scrollY = window.scrollY;
    docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }, { passive: true });

  window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  });

  /* ============================================================
     ANIMATION LOOP
     ============================================================ */
  function animate() {
    animFrame = requestAnimationFrame(animate);
    var t = clock.getElapsedTime();
    var prog = scrollY / docHeight; // 0..1

    // Lerp mouse
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    // Update Shader Uniforms
    uniforms.uTime.value = t;
    uniforms.uMouse.value.set(mouse.x, mouse.y);
    uniforms.uScroll.value = prog;

    // Slowly rotate entire system
    particleSystem.rotation.z = t * 0.02 + prog * 2.0;
    particleSystem.rotation.x = Math.sin(t * 0.1) * 0.2 + 0.3;
    
    stars.rotation.y = t * 0.005;

    // Cinematic Camera Movement linked to Scroll
    // Start far out, dive deep into the singularity core as user scrolls
    var targetZ = 800 - (prog * 1800); 
    camera.position.z += (targetZ - camera.position.z) * 0.08;
    
    // Parallax mouse drift
    camera.position.x += ((mouse.x - 0.5) * 100 - camera.position.x) * 0.05;
    camera.position.y += (-(mouse.y - 0.5) * 100 - camera.position.y) * 0.05;
    
    camera.lookAt(0, 0, -200);

    renderer.render(scene, camera);
  }

  animate();

})();
