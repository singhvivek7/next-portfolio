'use client';

import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { identity } = PORTFOLIO_DATA;

  const marqueeItems =
    'VIVEK SINGH · DISTRIBUTED SYSTEMS · BACKEND ARCHITECTURES · HIGH CONCURRENCY · ZERO TOLERANCE FOR UNHANDLED FAILURES · ';

  return (
    <footer className="footer-editorial wrap" aria-label="Site Footer">
      {/* Top Animated Marquee Strip */}
      <div className="footer-marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span className="marquee-text">{marqueeItems}</span>
          <span className="marquee-text">{marqueeItems}</span>
          <span className="marquee-text">{marqueeItems}</span>
        </div>
      </div>

      {/* Main Brand & Social Links Row */}
      <div className="footer-main-row">
        <div className="footer-brand-col">
          <a className="footer-logo" href="#home">
            vivek<b>.</b>
          </a>
          <p className="footer-tagline">
            I engineer systems that scale.
          </p>
        </div>

        <nav className="footer-nav-col" aria-label="Footer Social Links">
          <a
            href={identity.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-link magnetic"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-link magnetic"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            href={identity.leetcodeUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-link magnetic"
          >
            <span>LeetCode</span>
            <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>

      {/* Bottom Copyright & Timezone Bar */}
      <div className="footer-bottom-bar">
        <span className="copy-text">
          © {currentYear} Vivek Singh. All architectural rights reserved.
        </span>
        <span className="tz-text">
          BLR UTC+5:30 // PRODUCTION-GRADE SOFTWARE
        </span>
      </div>

      <style jsx>{`
        .footer-editorial {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          padding: 4.5rem 0 3.5rem;
          border-top: 1px solid var(--line);
          margin: 4rem auto 0;
        }

        .footer-marquee-strip {
          overflow: hidden;
          white-space: nowrap;
          padding-bottom: 2.75rem;
          border-bottom: 1px solid var(--line);
          width: 100%;
          display: flex;
        }

        .marquee-track {
          display: flex;
          flex-shrink: 0;
          animation: footerMarquee 28s linear infinite;
        }

        .marquee-text {
          font-family: var(--mono, monospace);
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          color: var(--muted);
          text-transform: uppercase;
          padding-right: 0.5rem;
        }

        @keyframes footerMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }

        .footer-main-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 3rem 0;
          gap: 2rem;
          flex-wrap: wrap;
          width: 100%;
        }

        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .footer-logo {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.04em;
          color: var(--fg);
          text-decoration: none;
          line-height: 1;
        }

        .footer-logo b {
          color: var(--orange);
        }

        .footer-tagline {
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          color: var(--muted);
          margin: 0;
        }

        .footer-nav-col {
          display: flex;
          align-items: center;
          gap: 2.25rem;
          flex-wrap: wrap;
        }

        .footer-link {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--mono, monospace);
          font-size: 0.85rem;
          color: var(--fg);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: var(--orange);
        }

        .footer-bottom-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 2rem;
          border-top: 1px solid var(--line);
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          color: var(--muted);
          letter-spacing: 0.06em;
          flex-wrap: wrap;
          gap: 1rem;
          width: 100%;
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }

        @media (max-width: 768px) {
          .marquee-track {
            animation: none;
          }

          .footer-editorial {
            padding: 3rem 0 2.5rem;
          }

          .footer-main-row {
            flex-direction: column;
            align-items: flex-start;
            padding: 2.25rem 0;
            gap: 1.75rem;
          }

          .footer-nav-col {
            gap: 1.5rem;
          }

          .footer-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
