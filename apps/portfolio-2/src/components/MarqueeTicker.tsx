'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface MarqueeTickerProps {
  items?: string[];
  speed?: number;
  direction?: 'left' | 'right';
  className?: string;
}

const DEFAULT_ITEMS = [
  'DISTRIBUTED SYSTEMS ARCHITECTURE',
  'SUB-10MS EDGE ROUTING',
  'NESTJS & NODE.JS MICROSERVICES',
  'NEXT.JS & TYPESCRIPT',
  'MULTI-TENANT RBAC & AUTH',
  'REDIS & KAFKA PIPELINES',
  'HIGH-CONCURRENCY BACKENDS',
  'GRAPH DEBT OPTIMIZATION',
  'HEADLESS WORKER CLUSTERS',
  'AWS & DOCKER INFRASTRUCTURE',
];

export function MarqueeTicker({
  items = DEFAULT_ITEMS,
  speed = 28,
  className = '',
}: MarqueeTickerProps) {
  const tickerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Clone content once for seamless loop
    const totalWidth = track.scrollWidth / 2;
    const duration = totalWidth / speed;

    const tween = gsap.to(track, {
      x: `-=${totalWidth}`,
      duration,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: number) => {
          return parseFloat(String(x)) % totalWidth;
        }),
      },
    });

    const el = tickerRef.current;
    const handleMouseEnter = () => tween.timeScale(0.35);
    const handleMouseLeave = () => tween.timeScale(1);

    if (el) {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      tween.kill();
      if (el) {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [speed]);

  const repeatedItems = [...items, ...items, ...items];

  return (
    <div
      ref={tickerRef}
      className={`marquee-ticker ${className}`}
      aria-label="Capabilities and competencies ticker"
    >
      <div className="marquee-fade marquee-fade-left" />
      <div ref={trackRef} className="marquee-track">
        {repeatedItems.map((item, index) => (
          <span key={index} className="marquee-item">
            <span className="marquee-star" aria-hidden="true">✦</span>
            <span>{item}</span>
          </span>
        ))}
      </div>
      <div className="marquee-fade marquee-fade-right" />
    </div>
  );
}

export default MarqueeTicker;

