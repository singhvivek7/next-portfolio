'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneFallback } from './SceneFallback';

interface BuiltSculpture {
  group: THREE.Group;
  update: (elapsed: number, cx: number, cy: number, spread: number, pulse?: number) => void;
  updateTheme: (isLight: boolean) => void;
  dispose: () => void;
}

/* ============================================================================
   CHRONOMETER GYRO — Precision Swiss Gimbal Escapement & Dual Core
   ============================================================================ */
function buildChronometerGyro(isLight: boolean): BuiltSculpture {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const metalMat = new THREE.MeshPhysicalMaterial({
    color: isLight ? 0x262626 : 0x1c1c1c,
    metalness: 0.96,
    roughness: 0.16,
    clearcoat: 1.0,
  });
  const silverMat = new THREE.MeshPhysicalMaterial({
    color: isLight ? 0x525252 : 0x999999,
    metalness: 0.92,
    roughness: 0.2,
  });
  const orangeMat = new THREE.MeshPhysicalMaterial({
    color: 0xff6a00,
    emissive: 0xff6a00,
    emissiveIntensity: 0.3,
    metalness: 0.85,
    roughness: 0.15,
  });
  materials.push(metalMat, silverMat, orangeMat);

  // Split octahedral core
  const innerCoreGeo = new THREE.OctahedronGeometry(0.95, 0);
  const innerCore = new THREE.Mesh(innerCoreGeo, orangeMat);
  group.add(innerCore);
  geometries.push(innerCoreGeo);

  const outerCoreGeo = new THREE.OctahedronGeometry(1.35, 0);
  const outerCoreEdges = new THREE.EdgesGeometry(outerCoreGeo);
  outerCoreGeo.dispose();
  const outerCoreMat = new THREE.LineBasicMaterial({ color: isLight ? 0x222222 : 0xd9d9d9 });
  const outerCoreWire = new THREE.LineSegments(outerCoreEdges, outerCoreMat);
  group.add(outerCoreWire);
  geometries.push(outerCoreEdges);
  materials.push(outerCoreMat);

  // 4 Nested Gimbal Rings
  const ringConfigs = [
    { rad: 2.0, tube: 0.045, mat: orangeMat, speed: [0.55, 0.35, 0.2] },
    { rad: 2.65, tube: 0.055, mat: metalMat, speed: [-0.35, 0.5, -0.25] },
    { rad: 3.35, tube: 0.04, mat: silverMat, speed: [0.28, -0.4, 0.3] },
    { rad: 4.1, tube: 0.06, mat: metalMat, speed: [-0.2, -0.28, 0.18] },
  ];

  const rings = ringConfigs.map((cfg, idx) => {
    const rGroup = new THREE.Group();
    const rGeo = new THREE.TorusGeometry(cfg.rad, cfg.tube, 16, 110);
    rGroup.add(new THREE.Mesh(rGeo, cfg.mat));
    geometries.push(rGeo);

    // 4 machined caliper nodes on each ring
    const tickGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
    geometries.push(tickGeo);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      const tick = new THREE.Mesh(tickGeo, idx % 2 === 0 ? orangeMat : silverMat);
      tick.position.set(Math.cos(a) * cfg.rad, Math.sin(a) * cfg.rad, 0);
      rGroup.add(tick);
    }

    rGroup.rotation.set(idx * 0.6, idx * 0.9, 0);
    group.add(rGroup);
    return { group: rGroup, speed: cfg.speed };
  });

  return {
    group,
    update(elapsed, cx, cy, spread, pulse = 0) {
      const effectiveSpread = spread + pulse * 0.24;
      orangeMat.emissiveIntensity = 0.3 + pulse * 1.1;

      innerCore.rotation.y = elapsed * 0.9 + pulse * 0.8;
      innerCore.rotation.x = elapsed * 0.5 + pulse * 0.4;
      innerCore.scale.setScalar(1 + pulse * 0.16);
      outerCoreWire.rotation.y = -elapsed * 0.45 - pulse * 0.4;
      outerCoreWire.rotation.z = elapsed * 0.3;
      outerCoreWire.scale.setScalar(1 + effectiveSpread * 0.18);

      rings.forEach(({ group: rg, speed }, idx) => {
        rg.rotation.x = idx * (0.6 + effectiveSpread * 0.38) + elapsed * speed[0] + cy * 0.25;
        rg.rotation.y = idx * (0.9 + effectiveSpread * 0.28) + elapsed * speed[1] + cx * 0.25;
        rg.rotation.z = elapsed * speed[2];
      });
    },
    updateTheme(light) {
      metalMat.color.set(light ? 0x262626 : 0x1c1c1c);
      silverMat.color.set(light ? 0x525252 : 0x999999);
      outerCoreMat.color.set(light ? 0x222222 : 0xd9d9d9);
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReducedMotion(true);
      return;
    }

    const isMobile = window.innerWidth <= 768;

    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
    } catch {
      setHasWebGL(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 15.5);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Studio Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const keyLight = new THREE.DirectionalLight(0xf5f5f5, 2.6);
    keyLight.position.set(9, 11, 10);
    scene.add(keyLight);
    const orangeRimLight = new THREE.DirectionalLight(0xff6a00, 3.6);
    orangeRimLight.position.set(-10, -5, 6);
    scene.add(orangeRimLight);
    const fillLight = new THREE.PointLight(0x888888, 1.4, 32);
    fillLight.position.set(2, -9, -6);
    scene.add(fillLight);

    // Background Depth Particles (minimal static stardust on mobile for performance)
    const isLightInit = document.documentElement.getAttribute('data-theme') === 'light';
    const particleCount = isMobile ? 350 : 2500;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleBase = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const orangeColor = new THREE.Color('#FF6A00');
    const silverColor = new THREE.Color(isLightInit ? '#444444' : '#D9D9D9');
    const grayColor = new THREE.Color('#777777');

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = 4.5 + Math.random() * 7.8;

      const px = radius * Math.sin(phi) * Math.cos(theta);
      const py = radius * Math.sin(phi) * Math.sin(theta);
      const pz = radius * Math.cos(phi);

      particlePositions[i3] = particleBase[i3] = px;
      particlePositions[i3 + 1] = particleBase[i3 + 1] = py;
      particlePositions[i3 + 2] = particleBase[i3 + 2] = pz;

      const mix = Math.random();
      const col = mix < 0.35 ? orangeColor : mix < 0.72 ? grayColor : silverColor;
      particleColors[i3] = col.r;
      particleColors[i3 + 1] = col.g;
      particleColors[i3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: window.innerWidth < 768 ? 0.028 : 0.022,
      vertexColors: true,
      transparent: true,
      opacity: isLightInit ? 0.5 : 0.68,
      depthWrite: false,
      blending: isLightInit ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mount Chronometer Gyro installation
    const gyro = buildChronometerGyro(isLightInit);
    rootGroup.add(gyro.group);

    // Mouse Interaction & Responsive Viewport Metrics
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let basePosY = 0;
    let xSpan = 3.55;
    let baseScale = 1.02;
    let clickImpulse = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onPointerDown = () => {
      if (isMobile) return;
      clickImpulse = 1;
    };
    if (!isMobile) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
    }

    // Responsive Resize
    const onResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const width = rect.width || window.innerWidth;
      const height = rect.height || window.innerHeight;

      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(1, height);

      if (width < 768) {
        camera.position.z = 15.8;
        basePosY = 2.05;
        xSpan = 0;
        baseScale = 0.66;
      } else if (width < 1200) {
        camera.position.z = 16;
        basePosY = 0;
        xSpan = 2.3;
        baseScale = 0.88;
      } else {
        camera.position.z = 15;
        basePosY = 0;
        xSpan = 3.45;
        baseScale = 1.08;
      }
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(onResize);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    window.addEventListener('resize', onResize, { passive: true });
    onResize();

    // Full-Page GSAP ScrollTrigger Choreography (Desktop) / Simple Opacity Dim (Mobile)
    const scrollState = {
      xFactor: 0.72,
      yOffset: 0,
      zOffset: 0,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      scale: 1.0,
      spread: 0,
      opacity: 1,
    };

    let scrollCtx: gsap.Context | null = null;
    let refreshT1 = 0;
    let refreshT2 = 0;

    const onMobileScroll = () => {
      const y = window.scrollY;
      scrollState.opacity = Math.max(0.16, 1 - y / 340);
      scrollState.yOffset = Math.min(1.8, y * 0.004);
    };

    if (isMobile) {
      onMobileScroll();
      window.addEventListener('scroll', onMobileScroll, { passive: true });
    } else {
      gsap.registerPlugin(ScrollTrigger);
      scrollCtx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.0,
          },
        });

        // Stage 2: About / Philosophy
        tl.to(scrollState, {
          xFactor: -0.9,
          yOffset: -0.3,
          zOffset: -1.3,
          rotX: 0.35,
          rotY: 2.1,
          rotZ: 0.25,
          scale: 0.86,
          spread: 0.45,
          opacity: 0.34,
          duration: 0.18,
        })
          // Stage 3: Experience Timeline
          .to(scrollState, {
            xFactor: 1.08,
            yOffset: 0.25,
            zOffset: -2.4,
            rotX: -0.3,
            rotY: 4.4,
            rotZ: -0.2,
            scale: 0.76,
            spread: 0.8,
            opacity: 0.24,
            duration: 0.2,
          })
          // Stage 4: Selected Projects
          .to(scrollState, {
            xFactor: -1.08,
            yOffset: -0.25,
            zOffset: -2.6,
            rotX: 0.4,
            rotY: 7.0,
            rotZ: 0.3,
            scale: 0.78,
            spread: 0.9,
            opacity: 0.24,
            duration: 0.24,
          })
          // Stage 5: Skills & Technical Repertoire
          .to(scrollState, {
            xFactor: 0.95,
            yOffset: 0.15,
            zOffset: -1.4,
            rotX: -0.2,
            rotY: 9.4,
            rotZ: -0.15,
            scale: 0.88,
            spread: 0.5,
            opacity: 0.3,
            duration: 0.2,
          })
          // Stage 6: Contact & Footer Finale
          .to(scrollState, {
            xFactor: 0.88,
            yOffset: 0.1,
            zOffset: 0.3,
            rotX: 0.15,
            rotY: 11.8,
            rotZ: 0,
            scale: 0.98,
            spread: 0.12,
            opacity: 0.42,
            duration: 0.18,
          });
      });

      refreshT1 = window.setTimeout(() => ScrollTrigger.refresh(), 300);
      refreshT2 = window.setTimeout(() => ScrollTrigger.refresh(), 2200);
    }

    // Observe Dark / Light Theme Switching
    const themeObserver = new MutationObserver(() => {
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      gyro.updateTheme(light);
      particleMat.opacity = light ? 0.5 : 0.68;
      particleMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    // Animation Loop
    const clock = new THREE.Clock();
    let animId = 0;
    let isTabVisible = document.visibilityState !== 'hidden';

    const render = () => {
      if (!isTabVisible) return;
      animId = requestAnimationFrame(render);

      const elapsed = clock.getElapsedTime();

      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      clickImpulse *= 0.91;
      if (clickImpulse < 0.002) clickImpulse = 0;

      rootGroup.position.set(
        scrollState.xFactor * xSpan,
        basePosY + scrollState.yOffset + Math.sin(elapsed * 0.65) * 0.16,
        scrollState.zOffset
      );
      rootGroup.rotation.set(
        scrollState.rotX + currentY * 0.24,
        scrollState.rotY + elapsed * 0.07 + currentX * 0.36,
        scrollState.rotZ
      );
      rootGroup.scale.setScalar(baseScale * scrollState.scale);

      if (containerRef.current) {
        containerRef.current.style.opacity = String(scrollState.opacity);
      }

      const speedFactor = isMobile ? 0.45 : 1;
      gyro.update(elapsed * speedFactor, currentX, currentY, scrollState.spread, clickImpulse);

      if (!isMobile) {
        const pArr = particleGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          const bx = particleBase[i3];
          const by = particleBase[i3 + 1];
          const bz = particleBase[i3 + 2];

          const dx = bx - currentX * 5.5;
          const dy = by + currentY * 4;
          const distSq = dx * dx + dy * dy;
          const wave = distSq < 16 ? (4 - Math.sqrt(distSq)) * 0.14 : 0;

          pArr[i3] = bx + Math.sin(elapsed * 0.35 + bz * 0.4) * 0.12;
          pArr[i3 + 1] = by + Math.cos(elapsed * 0.45 + bx * 0.4) * 0.14 + wave * 0.2;
          pArr[i3 + 2] = bz + Math.sin(elapsed * 0.3 + by * 0.4) * 0.1;
        }
        particleGeo.attributes.position.needsUpdate = true;
        particles.rotation.y = -elapsed * 0.03 + scrollState.rotY * 0.15;
      }

      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      const visible = document.visibilityState !== 'hidden';
      if (visible && !isTabVisible) {
        isTabVisible = true;
        clock.start();
        animId = requestAnimationFrame(render);
      } else if (!visible && isTabVisible) {
        isTabVisible = false;
        cancelAnimationFrame(animId);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    render();

    return () => {
      cancelAnimationFrame(animId);
      if (refreshT1) clearTimeout(refreshT1);
      if (refreshT2) clearTimeout(refreshT2);
      scrollCtx?.revert();
      window.removeEventListener('scroll', onMobileScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
      themeObserver.disconnect();

      gyro.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (reducedMotion || !hasWebGL) {
    return <SceneFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="hero-3d-container"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </div>
  );
}

export default HeroScene;
