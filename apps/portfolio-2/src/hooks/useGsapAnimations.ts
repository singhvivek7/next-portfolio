'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useGsapAnimations() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      document.querySelectorAll<HTMLElement>('.reveal, .hero-content, .top').forEach((e) => {
        e.style.opacity = '1';
        e.style.transform = 'none';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Top Navigation Entrance
      gsap.fromTo(
        '.top',
        { y: -25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
      );

      // Hero content staggered entrance
      gsap.fromTo(
        '.hero .reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.1,
        }
      );

      // Scroll reveals on subsequent sections
      const targets = gsap.utils.toArray<HTMLElement>(
        '.head, .project, .service-card, .engagement-banner, .role, .portrait, .about-grid > div, .metric-grid > div, .skill-grid > div, .contact-main'
      );

      targets.forEach((el) => {
        if (el.closest('.hero')) return;

        gsap.fromTo(
          el,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // Parallax scrub on section numbers & kicker titles
      const kickers = gsap.utils.toArray<HTMLElement>('.kicker b');
      kickers.forEach((kicker) => {
        gsap.to(kicker, {
          x: 12,
          scrollTrigger: {
            trigger: kicker,
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: 1.2,
          },
        });
      });

      // Subtle parallax scrub on hero headline stroke text
      gsap.to('.stroke', {
        x: 24,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.hero-content', {
        y: 70,
        opacity: 0.4,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Magnetic Elements Physics (Buttons, Icons, Cards)
      if (window.matchMedia('(pointer: fine)').matches) {
        const magneticElements = document.querySelectorAll<HTMLElement>('.magnetic');

        magneticElements.forEach((elem) => {
          const xTo = gsap.quickTo(elem, 'x', { duration: 0.35, ease: 'power2.out' });
          const yTo = gsap.quickTo(elem, 'y', { duration: 0.35, ease: 'power2.out' });

          const handleMouseMove = (e: MouseEvent) => {
            const rect = elem.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (e.clientX - centerX) * 0.38;
            const deltaY = (e.clientY - centerY) * 0.38;

            xTo(deltaX);
            yTo(deltaY);
          };

          const handleMouseLeave = () => {
            gsap.to(elem, {
              x: 0,
              y: 0,
              duration: 0.6,
              ease: 'elastic.out(1.1, 0.4)',
            });
          };

          elem.addEventListener('mousemove', handleMouseMove);
          elem.addEventListener('mouseleave', handleMouseLeave);
        });
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);
}

export default useGsapAnimations;
