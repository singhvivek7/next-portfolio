'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export function HeroSection() {
  const { identity } = PORTFOLIO_DATA;
  const posterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const poster = posterRef.current;
    if (!poster) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      poster.style.setProperty('--hx', cx.toFixed(4));
      poster.style.setProperty('--hy', cy.toFixed(4));

      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      startTick();
    };

    const onMouseLeave = () => {
      tx = 0;
      ty = 0;
      startTick();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <section className="hero-fullscreen" id="home">
      <div className="hero-poster-fold" ref={posterRef}>
        <div className="hero-headline-block">
          <p className="hero-role-kicker reveal">
            {identity.subRole}
          </p>

          <h1 className="hero-name-title">
            <span className="hero-name-solid reveal">Vivek</span>
            <span className="hero-name-outline reveal">Singh</span>
          </h1>
        </div>

        {/* Clean Architectural Bottom Dock */}
        <div className="hero-bottom-deck reveal">
          <p className="hero-focus-note">
            Designing dependable backend systems and clean web products.
          </p>

          <div className="hero-deck-right">
            <div className="hero-actions-row">
              <a href="#projects" className="hero-cta-btn magnetic">
                <span>Selected Work</span>
                <ArrowDown size={14} className="cta-arrow" />
              </a>
              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-sub-link magnetic"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={identity.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-sub-link magnetic"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="hero-scroll-meta" aria-hidden="true">
              <span className="scroll-mouse-icon">
                <span className="scroll-wheel" />
              </span>
              <span className="hero-index-mark">
                <span>01</span>
                <span className="sep">/</span>
                <span>05</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-fullscreen {
          position: relative;
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: transparent;
        }

        .hero-poster-fold {
          position: relative;
          width: min(1280px, calc(100% - 84px));
          margin: 0 auto;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 6.25rem 0 2.25rem;
          pointer-events: none;
        }

        .hero-poster-fold * {
          pointer-events: auto;
        }

        /* Headline Block */
        .hero-headline-block {
          margin: auto 0 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }

        .hero-role-kicker {
          position: relative;
          z-index: 2;
          font-family: var(--mono, monospace);
          font-size: clamp(0.72rem, 1vw, 0.85rem);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--orange);
          margin: 0 0 0.25rem;
          font-weight: 500;
        }

        .hero-name-title {
          font-weight: 900;
          margin: 0;
          max-width: none;
          display: flex;
          flex-direction: column;
          text-transform: uppercase;
        }

        .hero-name-solid {
          position: relative;
          z-index: 2;
          color: var(--fg);
          font-size: clamp(3.1rem, 8vw, 7rem);
          letter-spacing: -0.045em;
          line-height: 0.92;
          translate: calc(var(--hx, 0) * 10px) calc(var(--hy, 0) * 6px);
        }

        .hero-name-outline {
          position: relative;
          z-index: 0;
          color: transparent;
          font-size: clamp(4.2rem, 15.5vw, 13.8rem);
          letter-spacing: -0.04em;
          line-height: 0.85;
          -webkit-text-stroke: 1px var(--hero-stroke);
          transition: -webkit-text-stroke 0.35s ease;
          user-select: none;
          translate: calc(var(--hx, 0) * -6px) calc(var(--hy, 0) * -8px);
        }

        .hero-name-title:hover .hero-name-outline {
          -webkit-text-stroke: 1px rgba(255, 106, 0, 0.55);
        }

        /* Bottom Architectural Dock */
        .hero-bottom-deck {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
          padding-top: 1.5rem;
          border-top: 1px solid var(--line);
        }

        .hero-focus-note {
          font-size: clamp(0.95rem, 1.3vw, 1.08rem);
          line-height: 1.55;
          color: var(--muted);
          max-width: 440px;
          margin: 0;
        }

        .hero-deck-right {
          display: flex;
          align-items: center;
          gap: 2.25rem;
          flex-wrap: wrap;
        }

        .hero-actions-row {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          flex-wrap: wrap;
        }

        .hero-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          background: var(--orange);
          color: var(--orange-fg);
          font-family: var(--mono, monospace);
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          padding: 0.7rem 1.25rem;
          border-radius: 2px;
          text-transform: uppercase;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .hero-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(255, 106, 0, 0.3);
        }

        .cta-arrow {
          transition: transform 0.25s ease;
        }

        .hero-cta-btn:hover .cta-arrow {
          transform: translateY(3px);
        }

        .hero-sub-link {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-family: var(--mono, monospace);
          font-size: 0.78rem;
          letter-spacing: 0.05em;
          color: var(--muted);
          border-bottom: 1px solid var(--line-strong);
          padding-bottom: 0.2rem;
          transition: color 0.2s ease, border-color 0.2s ease;
        }

        .hero-sub-link:hover {
          color: var(--fg);
          border-color: var(--orange);
        }

        .hero-scroll-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding-left: 1.5rem;
          border-left: 1px solid var(--line);
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          color: var(--muted);
        }

        .scroll-mouse-icon {
          width: 14px;
          height: 22px;
          border: 1.5px solid var(--muted);
          border-radius: 8px;
          position: relative;
          display: flex;
          justify-content: center;
        }

        .scroll-wheel {
          width: 2px;
          height: 5px;
          background: #FF6A00;
          border-radius: 1px;
          position: absolute;
          top: 3px;
          animation: mouseScroll 1.6s infinite ease-in-out;
        }

        @keyframes mouseScroll {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(8px);
            opacity: 0;
          }
        }

        .hero-index-mark {
          display: flex;
          gap: 0.35rem;
        }

        .hero-index-mark .sep {
          color: #FF6A00;
        }

        @media (max-width: 768px) {
          .hero-poster-fold {
            width: calc(100% - 40px);
            padding: 5.25rem 0 1.75rem;
          }

          .hero-headline-block {
            margin: auto 0 1.35rem;
            padding-top: clamp(11.5rem, 34vh, 15.5rem);
          }

          .hero-name-solid {
            font-size: clamp(2.8rem, 13.5vw, 4.6rem);
          }

          .hero-name-outline {
            font-size: clamp(3.8rem, 19.5vw, 6.8rem);
          }

          .hero-bottom-deck {
            gap: 1rem;
            padding-top: 1.15rem;
          }

          .hero-deck-right {
            width: 100%;
            justify-content: space-between;
            gap: 0.85rem;
          }

          .hero-actions-row {
            gap: 0.75rem 1rem;
          }

          .hero-cta-btn {
            padding: 0.6rem 0.95rem;
            font-size: 0.72rem;
          }

          .hero-scroll-meta {
            padding-left: 0;
            border-left: none;
          }

          .scroll-wheel {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

export default HeroSection;

