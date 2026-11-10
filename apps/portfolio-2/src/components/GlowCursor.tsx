'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function GlowCursor() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  const [cursorText, setCursorText] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check fine pointer (mouse / trackpad)
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const glow = glowRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    // GSAP quickTo for 120fps buttery smooth trailing physics
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' });

    const xRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power2.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power2.out' });

    let isVisible = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
        isVisible = true;
      }

      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      if (glow) {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'a, button, input, textarea, [data-cursor], .project-card-item, .project, .service-card'
      );
      if (interactive) {
        const customText = interactive.getAttribute('data-cursor');
        if (customText) {
          setCursorText(customText);
          ring.classList.add('cursor-ring-expanded', 'cursor-has-text');
        } else if (
          interactive.classList.contains('project-card-item') ||
          interactive.classList.contains('project')
        ) {
          setCursorText('CASE STUDY ↗');
          ring.classList.add('cursor-ring-expanded', 'cursor-has-text');
        } else {
          setCursorText('');
          ring.classList.add('cursor-ring-hover');
        }
      }
    };

    const handlePointerOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'a, button, input, textarea, [data-cursor], .project-card-item, .project, .service-card'
      );
      if (interactive) {
        setCursorText('');
        ring.classList.remove('cursor-ring-hover', 'cursor-ring-expanded', 'cursor-has-text');
      }
    };

    const handlePointerDown = () => {
      ring.classList.add('cursor-ring-click');
    };

    const handlePointerUp = () => {
      ring.classList.remove('cursor-ring-click');
    };

    const handleMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
      isVisible = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseover', handlePointerOver, { passive: true });
    document.addEventListener('mouseout', handlePointerOut, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseover', handlePointerOver);
      document.removeEventListener('mouseout', handlePointerOut);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Ambient background glow */}
      <div className="glow" id="glow" ref={glowRef} aria-hidden="true" />

      {/* Awwwards Precision Dual Cursor */}
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        <span className="cursor-ring-label" ref={textRef}>
          {cursorText}
        </span>
      </div>
    </>
  );
}

export default GlowCursor;
