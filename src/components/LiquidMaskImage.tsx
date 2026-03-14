import React, { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';

interface LiquidMaskImageProps {
  frontImage: string;
  backImage: string;
  radius?: number;
  size?: number;
  strength?: number;
  returnTime?: number;
  edgeGrain?: number;
  swirl?: number;
  parallaxAmount?: number;
  parallaxSmoothing?: number;
  className?: string;
}

const LiquidMaskImage: React.FC<LiquidMaskImageProps> = ({
  frontImage,
  backImage,
  radius = 40,
  size = 0.3,
  strength = 1.0,
  returnTime = 0.5,
  edgeGrain = 0.05,
  swirl = 2.0,
  parallaxAmount = 20,
  parallaxSmoothing = 0.1,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, active: 0 });
  const parallaxRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    const textureFront = loader.load(frontImage);
    const textureBack = loader.load(backImage);

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uFront: { value: textureFront },
        uBack: { value: textureBack },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uActive: { value: 0.0 },
        uTime: { value: 0.0 },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uSize: { value: size },
        uStrength: { value: strength },
        uSwirl: { value: swirl },
        uGrain: { value: edgeGrain },
        uParallax: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uFront;
        uniform sampler2D uBack;
        uniform vec2 uMouse;
        uniform float uActive;
        uniform float uTime;
        uniform vec2 uResolution;
        uniform float uSize;
        uniform float uStrength;
        uniform float uSwirl;
        uniform float uGrain;
        uniform vec2 uParallax;
        varying vec2 vUv;

        float random(vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
        }

        float noise(vec2 st) {
          vec2 i = floor(st);
          vec2 f = fract(st);
          float a = random(i);
          float b = random(i + vec2(1.0, 0.0));
          float c = random(i + vec2(0.0, 1.0));
          float d = random(i + vec2(1.0, 1.0));
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
        }

        void main() {
          vec2 uv = vUv;
          
          // Aspect correction
          float aspect = uResolution.x / uResolution.y;
          vec2 mouse = uMouse;
          vec2 p = uv - mouse;
          p.x *= aspect;

          // Liquid distortion
          float dist = length(p);
          float angle = atan(p.y, p.x);
          
          float n = noise(uv * 10.0 + uTime * 0.5) * 0.1;
          float swirl = sin(dist * 10.0 - uTime * 2.0 + angle * uSwirl) * 0.02 * uActive;
          
          float maskSize = uSize * uActive;
          float mask = smoothstep(maskSize + 0.1 + n, maskSize - 0.1 - n, dist + swirl);
          
          // Grain effect
          float grain = (random(uv + uTime) - 0.5) * uGrain * mask;
          
          // Parallax UVs
          vec2 uvFront = uv + uParallax * 0.02;
          vec2 uvBack = uv - uParallax * 0.01;

          vec4 colorFront = texture2D(uFront, uvFront);
          vec4 colorBack = texture2D(uBack, uvBack);
          
          vec4 finalColor = mix(colorFront, colorBack, mask * uStrength);
          finalColor.rgb += grain;

          gl_FragColor = finalColor;
        }
      `,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      renderer.setSize(width, height);
      material.uniforms.uResolution.value.set(width, height);
    };

    window.addEventListener('resize', resize);
    resize();

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current.targetX = (e.clientX - rect.left) / rect.width;
      mouseRef.current.targetY = 1.0 - (e.clientY - rect.top) / rect.height;
      mouseRef.current.active = 1.0;

      parallaxRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * parallaxAmount;
      parallaxRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * parallaxAmount;
    };

    const onMouseLeave = () => {
      mouseRef.current.active = 0.0;
      parallaxRef.current.targetX = 0;
      parallaxRef.current.targetY = 0;
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseleave', onMouseLeave);

    let animationFrameId: number;
    const render = (time: number) => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible) return; // Skip rendering when off-screen

      // Smooth mouse movement
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1;

      // Smooth active state (return time)
      const activeSpeed = mouseRef.current.active > 0.5 ? 0.1 : (0.1 / returnTime);
      material.uniforms.uActive.value += (mouseRef.current.active - material.uniforms.uActive.value) * activeSpeed;

      material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
      material.uniforms.uTime.value = time * 0.001;

      // Smooth parallax
      parallaxRef.current.x += (parallaxRef.current.targetX - parallaxRef.current.x) * parallaxSmoothing;
      parallaxRef.current.y += (parallaxRef.current.targetY - parallaxRef.current.y) * parallaxSmoothing;
      material.uniforms.uParallax.value.set(parallaxRef.current.x, parallaxRef.current.y);

      renderer.render(scene, camera);
    };

    // Use IntersectionObserver to pause rendering when off screen
    let isVisible = true;
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0.1 });
    observer.observe(container);

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [frontImage, backImage, size, strength, swirl, edgeGrain, returnTime, parallaxAmount, parallaxSmoothing]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ borderRadius: `${radius}px` }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};

export default LiquidMaskImage;
