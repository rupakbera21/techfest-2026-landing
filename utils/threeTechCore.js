/* ============================================================
   PREMIUM TECH CORE (SHATTERING 3D MONOLITH)
   Replaces cheap background noise with a high-end 3D centerpiece.
   ============================================================ */
(function() {
  'use strict';

  var canvas = document.getElementById('sceneCanvas');
  if (!canvas) return;

  var scene = new THREE.Scene();
  // We want a deep, premium dark background color (optional, as CSS body is dark)
  scene.background = new THREE.Color(0x020205);
  scene.fog = new THREE.FogExp2(0x020205, 0.02);

  var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  var renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: false,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  /* --- Premium Lighting --- */
  var ambient = new THREE.AmbientLight(0xffffff, 1.5); // Brighter ambient
  scene.add(ambient);

  var dirLight = new THREE.DirectionalLight(0x00f5ff, 4); // Cyan pop
  dirLight.position.set(10, 20, 10);
  scene.add(dirLight);

  var dirLight2 = new THREE.DirectionalLight(0xff0055, 4); // Magenta pop
  dirLight2.position.set(-10, -20, 10);
  scene.add(dirLight2);

  var pointLight = new THREE.PointLight(0xffffff, 4, 100);
  pointLight.position.set(0, 0, 5);
  scene.add(pointLight);

  /* --- Glass/Metal Material --- */
  var material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    emissive: 0x111122, // Slight inner glow so it's never pitch black
    emissiveIntensity: 0.5,
    metalness: 0.6, // Less metallic, more glass
    roughness: 0.1,
    transmission: 0.9, // highly transparent glass
    ior: 2.0, // High index of refraction for diamond-like light bending
    thickness: 2.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });

  /* --- Geometry Setup (The Tech Core) --- */
  // We will build a complex shape using InstancedMesh
  // We scatter small shards along the vertices of a Torus Knot
  var coreGeo = new THREE.TorusKnotGeometry(8, 2.5, 100, 16);
  var posAttribute = coreGeo.attributes.position;
  var count = posAttribute.count;

  // We don't need all vertices, let's pick 800 random ones
  var shardCount = 800;
  var shardGeo = new THREE.TetrahedronGeometry(0.4);
  var instancedMesh = new THREE.InstancedMesh(shardGeo, material, shardCount);
  scene.add(instancedMesh);

  // Store data for each shard
  var shards = [];
  var dummy = new THREE.Object3D();

  for (var i = 0; i < shardCount; i++) {
    var vIndex = Math.floor(Math.random() * count);
    var vx = posAttribute.getX(vIndex);
    var vy = posAttribute.getY(vIndex);
    var vz = posAttribute.getZ(vIndex);

    // Initial shape (Torus Knot)
    var origin = new THREE.Vector3(vx, vy, vz);
    
    // Target shape (Shattered / Dispersed in a massive cloud)
    var target = new THREE.Vector3(
      (Math.random() - 0.5) * 100,
      (Math.random() - 0.5) * 100,
      (Math.random() - 0.5) * 100
    );

    // Initial rotation and random spin speeds
    var rot = new THREE.Euler(Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI);
    var spin = new THREE.Vector3((Math.random()-0.5)*0.02, (Math.random()-0.5)*0.02, (Math.random()-0.5)*0.02);

    shards.push({
      origin: origin,
      target: target,
      rot: rot,
      spin: spin
    });

    // Initialize position
    dummy.position.copy(origin);
    dummy.rotation.copy(rot);
    dummy.updateMatrix();
    instancedMesh.setMatrixAt(i, dummy.matrix);
  }

  instancedMesh.instanceMatrix.needsUpdate = true;

  /* --- Mouse & Scroll Interaction --- */
  var mouseX = 0, mouseY = 0;
  var targetMouseX = 0, targetMouseY = 0;
  var scrollProgress = 0;
  var targetScrollProgress = 0;

  window.addEventListener('mousemove', function(e) {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('scroll', function() {
    // Calculate scroll progress (0 at top, 1 at bottom of hero)
    // We want the shatter effect to happen as we scroll past the hero
    var y = window.scrollY;
    var vh = window.innerHeight;
    var p = y / vh; 
    targetScrollProgress = Math.max(0, Math.min(1, p));
  }, { passive: true });

  window.addEventListener('resize', function() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  var group = new THREE.Group();
  scene.add(group);
  group.add(instancedMesh);

  /* --- Animation Loop --- */
  function animate() {
    requestAnimationFrame(animate);

    // Lerp inputs
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;
    scrollProgress += (targetScrollProgress - scrollProgress) * 0.05; // Smooth shatter

    // Rotate the entire core slowly, and slightly with mouse
    group.rotation.x += 0.002;
    group.rotation.y += 0.003;
    group.rotation.x += mouseY * 0.01;
    group.rotation.y += mouseX * 0.01;

    // Update each shard based on scrollProgress
    for (var i = 0; i < shardCount; i++) {
      var s = shards[i];
      
      // Interpolate position between origin (TorusKnot) and target (Shatter cloud)
      dummy.position.lerpVectors(s.origin, s.target, scrollProgress);
      
      // Add continuous spin
      s.rot.x += s.spin.x;
      s.rot.y += s.spin.y;
      s.rot.z += s.spin.z;
      
      // Increase spin drastically when shattering
      if (scrollProgress > 0.1) {
         s.rot.x += s.spin.x * scrollProgress * 5;
         s.rot.y += s.spin.y * scrollProgress * 5;
      }

      dummy.rotation.copy(s.rot);
      dummy.updateMatrix();
      instancedMesh.setMatrixAt(i, dummy.matrix);
    }
    
    instancedMesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }

  animate();

})();
