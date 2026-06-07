window.SingularityShaders = {
  vertexShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uScroll;
    
    attribute float aSize;
    attribute vec3 aVelocity;
    
    varying float vDistance;
    varying vec3 vColor;
    
    void main() {
      // Base position
      vec3 pos = position;
      
      // Orbiting logic around the singularity core
      float r = length(pos.xy);
      float angle = atan(pos.y, pos.x);
      
      // Spin faster near the center
      angle += uTime * (1.0 / (r + 0.1)) * 0.5;
      
      // Calculate new position
      pos.x = r * cos(angle);
      pos.y = r * sin(angle);
      
      // Mouse attraction (gravity well)
      vec3 mouseWorld = vec3((uMouse.x - 0.5) * 10.0, -(uMouse.y - 0.5) * 10.0, 0.0);
      float distToMouse = distance(pos.xy, mouseWorld.xy);
      vec3 dirToMouse = normalize(mouseWorld - pos);
      
      // Pull particles toward the mouse if close enough
      float gravity = smoothstep(5.0, 0.0, distToMouse);
      pos += dirToMouse * gravity * 2.0 * sin(uTime + r);
      
      // Wiggle
      pos.z += sin(uTime * 2.0 + pos.x) * 0.5;
      
      // Final projection
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      
      // Size attenuation based on distance
      gl_PointSize = aSize * (10.0 / -mvPosition.z);
      
      // Varyings for fragment shader
      vDistance = r;
      
      // Color interpolation: Cyan core, Magenta edges
      vec3 colorCyan = vec3(0.0, 0.94, 1.0); // #00f0ff
      vec3 colorMagenta = vec3(1.0, 0.0, 0.33); // #ff0055
      vec3 colorPurple = vec3(0.54, 0.17, 0.89); // #8a2be2
      
      float mixFactor = smoothstep(0.0, 4.0, r);
      vec3 tempColor = mix(colorCyan, colorPurple, mixFactor);
      vColor = mix(tempColor, colorMagenta, smoothstep(3.0, 8.0, r));
    }
  `,

  fragmentShader: `
    uniform float uTime;
    varying float vDistance;
    varying vec3 vColor;
    
    void main() {
      // Make particles circular with a soft edge
      vec2 coord = gl_PointCoord - vec2(0.5);
      float dist = length(coord);
      
      if (dist > 0.5) discard;
      
      float alpha = smoothstep(0.5, 0.2, dist);
      
      // Twinkling effect
      alpha *= 0.5 + 0.5 * sin(uTime * 3.0 + vDistance * 10.0);
      
      gl_FragColor = vec4(vColor, alpha);
    }
  `
};
