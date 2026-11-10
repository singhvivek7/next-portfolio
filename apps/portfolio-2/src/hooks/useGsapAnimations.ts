'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useGsapAnimations() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      document.querySelectorAll<HTMLElement>('.reveal, .navbar-top').forEach((e) => {
        e.style.opacity = '1';
        e.style.transform = 'none';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const hasNoPreloader = window.location.search.includes('no-preloader');
    const heroDelay = hasNoPreloader ? 0.1 : 1.15;

    const ctx = gsap.context(() => {
      // 1. Navbar Entrance synced with preloader curtain reveal
      gsap.fromTo(
        '.navbar-top',
        { y: -30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: heroDelay,
          clearProps: 'transform,opacity',
        }
      );

      // 2. Hero Content Staggered Entrance synced with preloader curtain reveal
      // Use opacity/scale on Hero display lines so scroll parallax owns `y` exclusively (no snap on first scroll)
      gsap.fromTo(
        '.hero-fullscreen .reveal',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          delay: heroDelay + 0.05,
        }
      );

      // 3. Scroll reveals on subsequent editorial sections
      const revealTargets = gsap.utils.toArray<HTMLElement>(
        '.head, .company-block, .education-block, .project-card-item, .skills-category-row, .contact-editorial-main, .about-statement-col'
      );

      revealTargets.forEach((el) => {
        if (el.closest('.hero-fullscreen')) return;

        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
              once: true,
            },
          }
        );
      });

      // Fade-in reveal for .about-pillars-col separately so scrub parallax owns its `y` cleanly
      gsap.fromTo(
        '.about-pillars-col',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-pillars-col',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );

      // 4. Multi-Layer Parallax Storytelling (Responsive via gsap.matchMedia)
      const mm = gsap.matchMedia();

      // Desktop & Tablet Multi-Plane Depth Parallax
      mm.add('(min-width: 769px)', () => {
        // Vertical depth parallax per layer (explicit y: 0 start + immediateRender: false prevents initial snap)
        gsap.fromTo(
          '.hero-name-solid',
          { y: 0 },
          {
            y: -36,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: '.hero-fullscreen',
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          '.hero-name-outline',
          { y: 0 },
          {
            y: -16,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: '.hero-fullscreen',
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          '.hero-role-kicker',
          { y: 0 },
          {
            y: -45,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: '.hero-fullscreen',
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );

        // About Section: Two-speed asymmetric columns
        gsap.fromTo(
          '.about-pillars-col',
          { y: 28 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-editorial-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        // Experience Section: Subtle depth offset on education cards
        gsap.utils.toArray<HTMLElement>('.education-card').forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 22 + i * 12 },
            {
              y: -(14 + i * 6),
              ease: 'none',
              scrollTrigger: {
                trigger: '.education-grid',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.1,
              },
            }
          );
        });

        // Projects Section: Inner blueprint artwork glides inside viewport frame
        gsap.utils.toArray<HTMLElement>('.card-visual-container > div').forEach((art) => {
          gsap.fromTo(
            art,
            { y: 26, scale: 1.02 },
            {
              y: -26,
              scale: 0.98,
              ease: 'none',
              scrollTrigger: {
                trigger: art.closest('.project-card-item'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        });

        // Skills Section: Left category title glides subtly vs right skill pills
        gsap.utils.toArray<HTMLElement>('.skills-category-row .category-meta').forEach((meta) => {
          gsap.fromTo(
            meta,
            { y: 16 },
            {
              y: -16,
              ease: 'none',
              scrollTrigger: {
                trigger: meta.closest('.skills-category-row'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        });

        // Contact Section: Headline parallax
        gsap.fromTo(
          '.contact-headline',
          { y: 28 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: '.contact-editorial',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });

      // Mobile gentle vertical parallax (no horizontal overflow)
      mm.add('(max-width: 768px)', () => {
        gsap.utils.toArray<HTMLElement>('.card-visual-container > div').forEach((art) => {
          gsap.fromTo(
            art,
            { y: 14 },
            {
              y: -14,
              ease: 'none',
              scrollTrigger: {
                trigger: art.closest('.project-card-item'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        });
      });

      // Section Header Opposing Parallax (All viewports)
      gsap.utils.toArray<HTMLElement>('.kicker b').forEach((kicker) => {
        gsap.fromTo(
          kicker,
          { x: 0 },
          {
            x: 16,
            immediateRender: false,
            scrollTrigger: {
              trigger: kicker,
              start: 'top 92%',
              end: 'bottom 20%',
              scrub: 1.2,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.head .count').forEach((count) => {
        gsap.fromTo(
          count,
          { x: 0 },
          {
            x: -14,
            immediateRender: false,
            scrollTrigger: {
              trigger: count,
              start: 'top 92%',
              end: 'bottom 20%',
              scrub: 1.2,
            },
          }
        );
      });

      // Refresh ScrollTrigger after DOM layout stabilizes
      const t1 = setTimeout(() => ScrollTrigger.refresh(), 250);
      const t2 = setTimeout(() => ScrollTrigger.refresh(), 2200);
      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener('resize', onResize);

      // 5. Magnetic Elements Physics (buttons, brand, links)
      const cleanups: (() => void)[] = [
        () => clearTimeout(t1),
        () => clearTimeout(t2),
        () => window.removeEventListener('resize', onResize),
      ];

      if (window.matchMedia('(pointer: fine)').matches) {
        const magneticElements = document.querySelectorAll<HTMLElement>('.magnetic');

        magneticElements.forEach((elem) => {
          const xTo = gsap.quickTo(elem, 'x', { duration: 0.35, ease: 'power2.out' });
          const yTo = gsap.quickTo(elem, 'y', { duration: 0.35, ease: 'power2.out' });

          const handleMouseMove = (e: MouseEvent) => {
            const rect = elem.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (e.clientX - centerX) * 0.32;
            const deltaY = (e.clientY - centerY) * 0.32;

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
          cleanups.push(() => {
            elem.removeEventListener('mousemove', handleMouseMove);
            elem.removeEventListener('mouseleave', handleMouseLeave);
          });
        });
      }

      return () => {
        cleanups.forEach((fn) => fn());
      };
    });

    return () => {
      ctx.revert();
    };
  }, []);
}

export default useGsapAnimations;
