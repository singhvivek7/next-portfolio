'use client';

import { useEffect, useState } from 'react';

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  useEffect(() => {
    const getLenis = () =>
      (
        window as unknown as {
          __lenis?: {
            stop: () => void;
            start: () => void;
            scrollTo: (target: number, opts?: { immediate?: boolean }) => void;
          };
        }
      ).__lenis;

    // Ensure fresh page loads without an explicit section hash land on the Hero section
    if (!window.location.hash && !window.location.search.includes('no-preloader')) {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      }
    }

    // If reduced motion, mobile screen, or bypass param, finish immediately
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth <= 768 ||
      window.location.search.includes('no-preloader')
    ) {
      setIsLoaded(true);
      setIsUnmounted(true);
      onComplete?.();
      return;
    }

    // Lock scroll & Lenis while preloader curtain covers the screen
    document.body.style.overflow = 'hidden';
    const initialLenis = getLenis();
    if (initialLenis) {
      initialLenis.stop();
    }

    let isDone = false;
    const duration = 1100;
    const start = performance.now();

    const finish = () => {
      if (isDone) return;
      isDone = true;
      setProgress(100);

      // Re-anchor to hero right before curtain parts if no explicit hash
      if (!window.location.hash) {
        window.scrollTo(0, 0);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { immediate: true });
      }

      setTimeout(() => {
        setIsLoaded(true);
        document.body.style.overflow = '';
        const lenis = getLenis();
        if (lenis) lenis.start();
        onComplete?.();

        // Wait full 850ms for curtain transition to finish before unmounting
        setTimeout(() => {
          setIsUnmounted(true);
        }, 900);
      }, 100);
    };

    const update = (now: number) => {
      if (isDone) return;
      const elapsed = now - start;
      const pct = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (pct < 100) {
        requestAnimationFrame(update);
      } else {
        finish();
      }
    };

    const animFrame = requestAnimationFrame(update);
    const safetyTimer = setTimeout(finish, 1500);

    return () => {
      cancelAnimationFrame(animFrame);
      clearTimeout(safetyTimer);
      document.body.style.overflow = '';
      const lenis = getLenis();
      if (lenis) lenis.start();
    };
  }, [onComplete]);

  if (isUnmounted) return null;

  return (
    <div
      className={`preloader-screen ${isLoaded ? 'preloader-exit' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader-curtain preloader-curtain-top" />
      <div className="preloader-curtain preloader-curtain-bottom" />

      <div className={`preloader-content ${isLoaded ? 'preloader-content-fade' : ''}`}>
        <div className="preloader-brand">
          <span className="preloader-name">VIVEK SINGH</span>
          <span className="preloader-status-dot" />
          <span className="preloader-role">PORTFOLIO · 2026</span>
        </div>

        <div className="preloader-counter-wrap">
          <span className="preloader-counter">{String(progress).padStart(3, '0')}</span>
          <span className="preloader-unit">%</span>
        </div>

        <div className="preloader-bar-bg">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="preloader-footer">
          <span>DISTRIBUTED SYSTEMS · BACKEND ARCHITECTURE</span>
        </div>
      </div>

      <style jsx>{`
        .preloader-screen {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: all;
        }

        .preloader-screen.preloader-exit {
          pointer-events: none;
        }

        .preloader-curtain {
          position: absolute;
          left: 0;
          width: 100%;
          height: 50%;
          background: var(--bg);
          transition: transform 0.85s cubic-bezier(0.77, 0, 0.175, 1);
          z-index: 1;
        }

        .preloader-curtain-top {
          top: 0;
          transform-origin: top;
        }

        .preloader-curtain-bottom {
          bottom: 0;
          transform-origin: bottom;
        }

        .preloader-exit .preloader-curtain-top {
          transform: translateY(-100%);
        }

        .preloader-exit .preloader-curtain-bottom {
          transform: translateY(100%);
        }

        .preloader-content {
          position: relative;
          z-index: 2;
          width: min(600px, 86vw);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          color: var(--fg);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .preloader-content-fade {
          opacity: 0;
          transform: scale(0.96);
        }

        .preloader-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--mono, monospace);
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          color: var(--muted);
        }

        .preloader-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--orange);
          box-shadow: 0 0 10px var(--orange);
          animation: pulse 1.2s infinite ease-in-out;
        }

        .preloader-counter-wrap {
          display: flex;
          align-items: baseline;
          gap: 0.35rem;
        }

        .preloader-counter {
          font-size: clamp(3.5rem, 9vw, 6.5rem);
          font-weight: 800;
          letter-spacing: -0.05em;
          line-height: 0.9;
          font-variant-numeric: tabular-nums;
          font-family: var(--display, var(--sans));
          color: var(--fg);
        }

        .preloader-unit {
          font-family: var(--mono, monospace);
          font-size: 1.5rem;
          color: var(--orange);
          font-weight: 600;
        }

        .preloader-bar-bg {
          width: 100%;
          height: 2px;
          background: var(--line);
          border-radius: 1px;
          overflow: hidden;
        }

        .preloader-bar-fill {
          height: 100%;
          background: var(--orange);
          transition: width 0.1s linear;
        }

        .preloader-footer {
          display: flex;
          justify-content: space-between;
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--muted);
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.9);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
}

export default Preloader;
