'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const ROBOT_QUIPS = [
  'BEEP // PATROLLING',
  'SYSTEMS NOMINAL',
  'READY TO BUILD',
  'COFFEE?',
  '200 OK',
] as const;

export function PetRobot() {
  const dockRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hopTriggerRef = useRef<() => void>(() => {});
  const hoverStateRef = useRef(false);
  const [isReady, setIsReady] = useState(false);
  const [quip, setQuip] = useState<string | null>(null);
  const quipIndexRef = useRef(0);
  const quipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const dock = dockRef.current;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!dock || !canvas || !wrap) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'default',
      });
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0.25, 4.6);
    camera.lookAt(0, 0, 0);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x2a2a30, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(3.5, 5, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd9d9d9, 0.9);
    fillLight.position.set(-4, 1.5, 3);
    scene.add(fillLight);

    const orangeRim = new THREE.DirectionalLight(0xff6a00, 1.6);
    orangeRim.position.set(-3, 2.5, -4);
    scene.add(orangeRim);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let loadedRoot: THREE.Object3D | null = null;
    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(
      '/models/robot.glb',
      (gltf) => {
        if (disposed) return;

        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const normScale = 2.05 / maxDim;

        model.scale.setScalar(normScale);
        model.position.set(
          -center.x * normScale,
          -center.y * normScale,
          -center.z * normScale
        );

        pivot.add(model);
        loadedRoot = model;
        setIsReady(true);
      },
      undefined,
      () => {
        // Ignore if asset fails to load
      }
    );

    const updateSize = () => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(wrap);

    // Patrol & expressive walk-cycle state
    let pointerClientX = window.innerWidth * 0.5;
    let pointerClientY = window.innerHeight * 0.5;
    let currentYaw = 0.25;
    let currentPitch = 0;
    let currentRoll = 0;
    let hopProgress = 0;
    let spinBonus = 0;

    let walkX = 0;
    let walkDir = 1; // 1 = walking right, -1 = walking left
    let walkPhase = 0;
    let isWalking = !reducedMotion;
    let stateTimer = 4.5;

    const getMaxWalkX = () => {
      const reserveRight = window.innerWidth < 768 ? 165 : 230;
      return Math.max(0, window.innerWidth - reserveRight);
    };

    hopTriggerRef.current = () => {
      hopProgress = 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerClientX = e.clientX;
      pointerClientY = e.clientY;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const clock = new THREE.Clock();
    let animId = 0;
    let isTabVisible = document.visibilityState !== 'hidden';

    const render = () => {
      if (!isTabVisible || disposed) return;
      animId = requestAnimationFrame(render);

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const maxX = getMaxWalkX();
      const isHovered = hoverStateRef.current;

      // Alternate smoothly between patrolling and pausing to look around
      if (!reducedMotion && !isHovered && hopProgress === 0 && maxX > 40) {
        stateTimer -= dt;
        if (stateTimer <= 0) {
          isWalking = !isWalking;
          stateTimer = isWalking ? 4 + Math.random() * 3.5 : 2.2 + Math.random() * 1.4;
        }
      }

      const activelyWalking = isWalking && !isHovered && hopProgress === 0 && !reducedMotion && maxX > 40;

      if (activelyWalking) {
        const speed = window.innerWidth < 768 ? 36 : 52;
        walkX += walkDir * speed * dt;
        walkPhase += dt * 7.8;

        if (walkX >= maxX) {
          walkX = maxX;
          walkDir = -1;
          isWalking = false;
          stateTimer = 2.0;
        } else if (walkX <= 0) {
          walkX = 0;
          walkDir = 1;
          isWalking = false;
          stateTimer = 2.0;
        }
      } else {
        walkX = Math.min(walkX, maxX);
      }

      dock.style.setProperty('--walk-x', `${walkX.toFixed(1)}px`);

      // Compute target orientation (face walking direction when moving, or look at cursor when paused)
      let targetYaw = 0.2;
      let targetPitch = 0;
      let targetRoll = 0;
      let stepBobY = 0;

      if (activelyWalking) {
        targetYaw = walkDir > 0 ? 1.05 : -1.05;
        targetPitch = 0.08;
        targetRoll = Math.sin(walkPhase) * 0.13;
        stepBobY = Math.abs(Math.sin(walkPhase)) * 0.16;
      } else {
        const rect = wrap.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (pointerClientX - cx) / Math.max(1, window.innerWidth);
        const dy = (pointerClientY - cy) / Math.max(1, window.innerHeight);

        targetYaw = THREE.MathUtils.clamp(dx * 0.95, -0.7, 0.7);
        targetPitch = THREE.MathUtils.clamp(dy * 0.45, -0.3, 0.32);
        targetRoll = reducedMotion ? 0 : Math.sin(elapsed * 1.35) * 0.04;
        stepBobY = reducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.065;
      }

      currentYaw += (targetYaw - currentYaw) * 0.09;
      currentPitch += (targetPitch - currentPitch) * 0.08;
      currentRoll += (targetRoll - currentRoll) * 0.14;

      let hopY = 0;
      if (hopProgress > 0) {
        hopProgress = Math.max(0, hopProgress - dt * 1.9);
        const phase = 1 - hopProgress;
        hopY = Math.sin(phase * Math.PI) * 0.42;
        spinBonus = phase * Math.PI * 2;
        if (hopProgress === 0) spinBonus = 0;
      }

      pivot.position.y = stepBobY + hopY;
      pivot.rotation.y = currentYaw + spinBonus;
      pivot.rotation.x = currentPitch;
      pivot.rotation.z = currentRoll;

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
      disposed = true;
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      if (quipTimerRef.current) {
        window.clearTimeout(quipTimerRef.current);
      }

      if (loadedRoot) {
        loadedRoot.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
          if (mesh.material) {
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => m.dispose());
          }
        });
      }
      renderer.dispose();
    };
  }, []);

  const handleClick = () => {
    hopTriggerRef.current();
    const nextQuip = ROBOT_QUIPS[quipIndexRef.current % ROBOT_QUIPS.length];
    quipIndexRef.current += 1;
    setQuip(nextQuip);

    if (quipTimerRef.current) {
      window.clearTimeout(quipTimerRef.current);
    }
    quipTimerRef.current = window.setTimeout(() => {
      setQuip(null);
    }, 2100);
  };

  return (
    <div ref={dockRef} className={`pet-robot-dock ${isReady ? 'is-ready' : ''}`}>
      {quip && (
        <div className="robot-quip-pill" role="status" aria-live="polite">
          <span className="quip-dot" aria-hidden="true" />
          <span>{quip}</span>
        </div>
      )}

      <button
        ref={wrapRef}
        type="button"
        className="pet-robot-btn"
        data-cursor="BOOP!"
        onMouseEnter={() => {
          hoverStateRef.current = true;
        }}
        onMouseLeave={() => {
          hoverStateRef.current = false;
        }}
        onClick={handleClick}
        aria-label="Interactive walking 3D robot companion"
        title="Click me!"
      >
        <span className="robot-floor-glow" aria-hidden="true" />
        <canvas ref={canvasRef} className="robot-canvas" />
      </button>

      <style jsx>{`
        .pet-robot-dock {
          position: fixed;
          bottom: 1.15rem;
          left: 1.5rem;
          z-index: 40;
          display: flex;
          flex-direction: column;
          align-items: center;
          pointer-events: none;
          opacity: 0;
          translate: var(--walk-x, 0px) 0;
          transform: translateY(14px) scale(0.92);
          transition: opacity 0.6s ease 0.2s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.2s;
          will-change: translate;
        }

        .pet-robot-dock.is-ready {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .robot-quip-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          margin-bottom: -0.25rem;
          padding: 0.28rem 0.65rem;
          border-radius: 999px;
          background: var(--panel-glass);
          border: 1px solid rgba(255, 106, 0, 0.42);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          font-family: var(--mono, monospace);
          font-size: 0.66rem;
          letter-spacing: 0.08em;
          white-space: nowrap;
          color: var(--fg);
          box-shadow: var(--shadow-card);
          animation: quipIn 0.22s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }

        .quip-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--orange);
          box-shadow: 0 0 8px var(--orange);
        }

        .pet-robot-btn {
          position: relative;
          width: 120px;
          height: 126px;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
          pointer-events: auto;
          transition: transform 0.25s ease;
        }

        .pet-robot-btn:hover {
          transform: translateY(-3px) scale(1.04);
        }

        .robot-floor-glow {
          position: absolute;
          left: 50%;
          bottom: 10px;
          width: 68px;
          height: 14px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 106, 0, 0.28) 0%,
            rgba(255, 106, 0, 0) 72%
          );
          filter: blur(4px);
          pointer-events: none;
        }

        .robot-canvas {
          width: 100%;
          height: 100%;
          display: block;
          pointer-events: none;
        }

        @keyframes quipIn {
          from {
            opacity: 0;
            transform: translateY(6px) scale(0.94);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 768px) {
          .pet-robot-dock {
            bottom: 0.85rem;
            left: 0.65rem;
          }

          .pet-robot-btn {
            width: 88px;
            height: 94px;
          }

          .robot-floor-glow {
            width: 50px;
          }
        }
      `}</style>
    </div>
  );
}

export default PetRobot;
