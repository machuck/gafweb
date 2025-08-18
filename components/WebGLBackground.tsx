'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useScroll } from 'framer-motion';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uResolution;
  uniform sampler2D uTexture;
  varying vec2 vUv;
  
  // Rotation function
  mat2 rotate(float angle) {
    float s = sin(angle);
    float c = cos(angle);
    return mat2(c, -s, s, c);
  }
  
  // Philip Popoff-inspired spiral effect
  vec2 spiralDistortion(vec2 uv, float time, float scroll) {
    vec2 center = vec2(0.5);
    
    // Dynamic center movement
    center.x += sin(time * 0.3) * 0.1;
    center.y += cos(time * 0.2) * 0.1;
    
    vec2 delta = uv - center;
    float dist = length(delta);
    float angle = atan(delta.y, delta.x);
    
    // Spiral twist effect - key to the animation
    float twist = dist * 8.0 + time * 1.5 + scroll * 2.0;
    angle += sin(twist) * 0.5;
    
    // Zoom effect based on scroll
    float zoom = 1.0 + scroll * 0.3 + sin(time * 0.5) * 0.1;
    dist *= zoom;
    
    // Rotate the entire pattern
    vec2 rotated = rotate(time * 0.2 + scroll * 0.1) * vec2(cos(angle) * dist, sin(angle) * dist);
    
    return center + rotated;
  }
  
  // Generate procedural pattern (fallback if texture doesn't load)
  vec3 generatePattern(vec2 uv, float time, float scroll) {
    vec2 distorted = spiralDistortion(uv, time, scroll);
    
    // Create geometric patterns inspired by Xie Caomin
    float pattern1 = sin(distorted.x * 15.0) * sin(distorted.y * 15.0);
    float pattern2 = sin(length(distorted - 0.5) * 25.0 - time * 3.0);
    float pattern3 = cos(distorted.x * 8.0 + time) * sin(distorted.y * 8.0 + time * 0.7);
    
    // Combine patterns with stronger intensity
    float combined = pattern1 * 0.6 + pattern2 * 0.5 + pattern3 * 0.4;
    
    // Create more visible metallic color scheme
    vec3 baseColor = vec3(0.05, 0.08, 0.12);
    vec3 patternColor = vec3(0.4, 0.45, 0.5);
    vec3 color = baseColor + combined * patternColor;
    
    // Add stronger highlights
    float highlight = smoothstep(0.5, 1.0, abs(combined));
    color += highlight * vec3(0.7, 0.75, 0.8);
    
    return color;
  }
  
  void main() {
    vec2 uv = vUv;
    
    // Apply spiral distortion to UV coordinates
    vec2 distortedUV = spiralDistortion(uv, uTime, uScroll);
    
    // Sample texture with distortion
    vec4 tex = texture2D(uTexture, distortedUV);
    
    // Generate procedural pattern
    vec3 pattern = generatePattern(uv, uTime, uScroll);
    
    // Always show the animated pattern prominently
    vec3 color = pattern;
    
    // Blend in texture if it exists and has meaningful content
    if (tex.a > 0.5 && (tex.r + tex.g + tex.b) > 0.3) {
      color = mix(pattern, tex.rgb * 0.6, 0.3); // Mix 70% pattern, 30% texture
    }
    
    // Add vignette for depth
    float vignette = 1.0 - length(uv - 0.5) * 1.2;
    color *= vignette;
    
    // Enhance contrast and darkness
    color = pow(color, vec3(1.3));
    color *= 0.8; // Darken overall
    
    // Add subtle film grain
    float noise = fract(sin(dot(uv + uTime * 0.001, vec2(12.9898, 78.233))) * 43758.5453);
    color += (noise - 0.5) * 0.03;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

function Background() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { scrollYProgress } = useScroll();
  const { viewport } = useThree();
  
  // Load Xie Caomin artwork texture
  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(
      '/artworks/xie-caomin-spiral.webp',
      // onLoad
      (loadedTexture) => {
        console.log('Texture loaded successfully');
        loadedTexture.wrapS = THREE.RepeatWrapping;
        loadedTexture.wrapT = THREE.RepeatWrapping;
      },
      // onProgress
      undefined,
      // onError
      (error) => {
        console.error('Error loading texture:', error);
      }
    );
    return tex;
  }, []);
  
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uTexture: { value: texture },
    }),
    [texture]
  );
  
  useFrame((state) => {
    if (meshRef.current) {
      uniforms.uTime.value = state.clock.getElapsedTime();
      uniforms.uScroll.value = scrollYProgress.get();
      uniforms.uResolution.value.set(viewport.width, viewport.height);
      
      // Debug log every few seconds
      if (Math.floor(state.clock.getElapsedTime()) % 3 === 0 && state.clock.getElapsedTime() % 1 < 0.1) {
        console.log('Shader animating - time:', uniforms.uTime.value.toFixed(2), 'scroll:', uniforms.uScroll.value.toFixed(2));
      }
    }
  });
  
  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

export default function WebGLBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 50 }}
        style={{ background: '#000000' }}
        dpr={[1, 2]}
      >
        <Background />
      </Canvas>
    </div>
  );
}