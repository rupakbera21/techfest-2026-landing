/* ============================================================
   PREMIUM LIQUID PLASMA (FOREGROUND LAYER)
   Renders a high-end organic shader over the background.
   ============================================================ */
(function() {
  'use strict';

  var canvas = document.getElementById('foregroundCanvas');
  if (!canvas) return;

  var scene = new THREE.Scene();
  var camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 1;

  var renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: false,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Liquid Plasma Shader
  var vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `;

  var fragmentShader = `
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec2 uMouse;
    uniform float uScroll;
    
    varying vec2 vUv;
    
    // Simplex 2D noise
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    float snoise(vec2 v){
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
               -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
      + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
        dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / uResolution.xy;
      
      // Mouse interaction
      vec2 mouseDist = uv - uMouse;
      mouseDist.x *= uResolution.x / uResolution.y; // correct aspect
      float dist = length(mouseDist);
      float gravity = smoothstep(0.4, 0.0, dist);
      
      // Animate fluid with scroll and time
      vec2 pos = uv * 3.0;
      pos.y += uScroll * 0.002;
      
      // Warp the coordinates based on noise
      float n1 = snoise(pos + uTime * 0.2);
      float n2 = snoise(pos + vec2(n1, n1) - uTime * 0.1);
      
      // Add intense gravity warp
      n2 += gravity * 2.0 * sin(uTime * 3.0 - dist * 10.0);
      
      // Base colors (Dark premium glass with cyan/magenta hints)
      vec3 color1 = vec3(0.0, 0.0, 0.02); // Deep dark
      vec3 color2 = vec3(0.0, 0.1, 0.2); // Cyan hint
      vec3 color3 = vec3(0.1, 0.0, 0.1); // Magenta hint
      
      vec3 finalColor = mix(color1, color2, n1);
      finalColor = mix(finalColor, color3, n2);
      
      // Edge glow based on gravity
      finalColor += vec3(0.0, 0.94, 1.0) * gravity * 0.5; // Cyan glow
      
      // Make it mostly transparent, so background particles show through
      // But opaque where the fluid ripples are dense
      float alpha = smoothstep(-0.2, 1.0, n2) * 0.4;
      alpha += gravity * 0.5; // More opaque near mouse
      
      gl_FragColor = vec4(finalColor, alpha * 0.7);
    }
  `;

  var material = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 }
    },
    transparent: true,
    depthWrite: false
  });

  var geometry = new THREE.PlaneGeometry(2, 2);
  var plane = new THREE.Mesh(geometry, material);
  scene.add(plane);

  var mouseX = 0.5;
  var mouseY = 0.5;
  var targetMouseX = 0.5;
  var targetMouseY = 0.5;

  window.addEventListener('mousemove', function(e) {
    targetMouseX = e.clientX / window.innerWidth;
    targetMouseY = 1.0 - (e.clientY / window.innerHeight);
  }, { passive: true });

  window.addEventListener('scroll', function() {
    material.uniforms.uScroll.value = window.scrollY;
  }, { passive: true });

  window.addEventListener('resize', function() {
    renderer.setSize(window.innerWidth, window.innerHeight);
    material.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
  });

  var clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    // Smooth mouse lerp
    mouseX += (targetMouseX - mouseX) * 0.1;
    mouseY += (targetMouseY - mouseY) * 0.1;

    material.uniforms.uTime.value = clock.getElapsedTime();
    material.uniforms.uMouse.value.set(mouseX, mouseY);

    renderer.render(scene, camera);
  }

  animate();

})();
