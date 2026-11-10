'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface LenisInstance {
  scrollTo: (target: number, opts?: { immediate?: boolean; duration?: number }) => void;
  on?: (event: string, cb: (e: { scroll: number; limit: number; progress: number }) => void) => () => void;
  off?: (event: string, cb: (e: { scroll: number; limit: number; progress: number }) => void) => void;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const indicatorRef = useRef<SVGCircleElement | null>(null);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    let lastVisible = false;

    const applyProgress = (scrollTop: number, limit: number) => {
      const ratio = limit > 0 ? Math.min(1, Math.max(0, scrollTop / limit)) : 0;
      const offset = circumference * (1 - ratio);

      if (indicatorRef.current) {
        indicatorRef.current.style.strokeDashoffset = String(offset);
      }

      const shouldShow = scrollTop > 360;
      if (shouldShow !== lastVisible) {
        lastVisible = shouldShow;
        setVisible(shouldShow);
      }
    };

    const updateFromWindow = () => {
      const scrollTop = window.scrollY;
      const docLimit = document.documentElement.scrollHeight - window.innerHeight;
      applyProgress(scrollTop, docLimit);
    };

    const onLenisScroll = (e: { scroll: number; limit: number }) => {
      applyProgress(e.scroll, e.limit);
    };

    updateFromWindow();
    window.addEventListener('scroll', updateFromWindow, { passive: true });
    window.addEventListener('resize', updateFromWindow, { passive: true });

    // Attach directly to Lenis for sub-frame synced scroll progress if active.
    // Check immediately and once after parent SmoothScroll useEffect runs.
    let boundLenis: LenisInstance | undefined;
    let unsubscribeLenis: (() => void) | void;

    const attachLenis = () => {
      if (boundLenis) return;
      const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;
      if (lenis?.on) {
        boundLenis = lenis;
        unsubscribeLenis = lenis.on('scroll', onLenisScroll);
      }
    };

    attachLenis();
    const rafId = window.requestAnimationFrame(attachLenis);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateFromWindow);
      window.removeEventListener('resize', updateFromWindow);
      if (typeof unsubscribeLenis === 'function') {
        unsubscribeLenis();
      } else if (boundLenis?.off) {
        boundLenis.off('scroll', onLenisScroll);
      }
    };
  }, [circumference]);

  const handleScrollTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;

    if (lenis) {
      lenis.scrollTo(0, prefersReduced ? { immediate: true } : { duration: 1.15 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll back to top"
      title="Back to top"
      className={`back-to-top-btn magnetic ${visible ? 'is-visible' : ''}`}
    >
      <svg
        className="progress-ring"
        width="46"
        height="46"
        viewBox="0 0 46 46"
        aria-hidden="true"
      >
        <circle
          className="progress-track"
          cx="23"
          cy="23"
          r={radius}
          fill="none"
          strokeWidth="1.5"
        />
        <circle
          ref={indicatorRef}
          className="progress-indicator"
          cx="23"
          cy="23"
          r={radius}
          fill="none"
          strokeWidth="1.5"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          strokeLinecap="round"
        />
      </svg>

      <span className="arrow-wrap">
        <ArrowUp size={16} />
      </span>

      <style jsx>{`
        .back-to-top-btn {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 90;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: var(--panel);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: none;
          padding: 0;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--fg);
          opacity: 0;
          visibility: hidden;
          transform: translateY(14px) scale(0.92);
          transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
            visibility 0.3s ease, color 0.2s ease, box-shadow 0.25s ease, background 0.3s ease;
          box-shadow: var(--shadow-card);
        }

        .back-to-top-btn.is-visible {
          opacity: 1;
          visibility: visible;
          transform: translateY(0) scale(1);
        }

        .back-to-top-btn:hover {
          color: var(--orange);
          box-shadow: 0 12px 32px rgba(255, 106, 0, 0.16);
        }

        .progress-ring {
          position: absolute;
          inset: 0;
          transform: rotate(-90deg);
          pointer-events: none;
        }

        .progress-track {
          stroke: var(--line);
        }

        .progress-indicator {
          stroke: var(--orange);
          will-change: stroke-dashoffset;
        }

        .arrow-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease;
        }

        .back-to-top-btn:hover .arrow-wrap {
          transform: translateY(-2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .back-to-top-btn,
          .arrow-wrap {
            transition: none;
          }
        }

        @media (max-width: 768px) {
          .back-to-top-btn {
            bottom: 1.25rem;
            right: 1.25rem;
          }
        }
      `}</style>
    </button>
  );
}

export default BackToTop;
