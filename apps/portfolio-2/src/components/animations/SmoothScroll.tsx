'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Respect user's motion preference and keep native touch scroll on mobile
    const isMobileOrTouch =
      window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      isMobileOrTouch
    ) {
      if (!window.location.hash) {
        window.scrollTo(0, 0);
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });

    // Synchronize Lenis scroll position with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Handle anchor clicks smoothly with Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#')) {
        if (href === '#home') {
          e.preventDefault();
          lenis.scrollTo(0);
          return;
        }
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          lenis.scrollTo(el as HTMLElement, { offset: -70 });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Check for initial URL hash on mount; otherwise anchor cleanly at Hero top
    if (window.location.hash) {
      setTimeout(() => {
        const initialEl = document.querySelector(window.location.hash);
        if (initialEl) {
          lenis.scrollTo(initialEl as HTMLElement, { immediate: true, offset: -70 });
        }
      }, 300);
    } else {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true });
    }

    // Make lenis globally available for smooth anchor navigation
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return <>{children}</>;
}

export default SmoothScroll;

