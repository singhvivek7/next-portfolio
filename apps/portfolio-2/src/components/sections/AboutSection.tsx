'use client';

import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section className="about-editorial wrap" id="about">
      {/* Editorial Header */}
      <div className="head reveal">
        <div className="kicker">
          <b>01</b> {about.kicker}
        </div>
        <div className="count">Distributed systems · Performance · Reliability ↘</div>
      </div>

      <div className="about-editorial-grid">
        {/* Left Column: Monumental Editorial Statement */}
        <div className="about-statement-col reveal">
          <p className="about-lead-para">
            &ldquo;{about.paragraph1}&rdquo;
          </p>
          <p className="about-sub-para">
            {about.paragraph2}
          </p>

          <div className="about-meta-box">
            <div className="meta-item">
              <span className="meta-val">3+</span>
              <span className="meta-label">Years of Production Backend Engineering</span>
            </div>
            <div className="meta-item">
              <span className="meta-val">&lt; 100ms</span>
              <span className="meta-label">Target Latency for Critical Path Endpoints</span>
            </div>
            <div className="meta-item">
              <span className="meta-val">Zero</span>
              <span className="meta-label">Tolerance for Unhandled Failures</span>
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Pillars */}
        <div className="about-pillars-col reveal">
          <h3 className="pillars-title">Engineering Tenets</h3>

          <div className="pillars-list">
            {about.pillars.map((pillar) => (
              <div key={pillar.num} className="pillar-row">
                <span className="pillar-num">{pillar.num}</span>
                <div className="pillar-body">
                  <h4 className="pillar-heading">{pillar.title}</h4>
                  <p className="pillar-desc">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="about-linkedin-action">
            <a
              href={PORTFOLIO_DATA.identity.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="about-link magnetic"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-editorial {
          padding: 8rem 0 6rem;
          position: relative;
        }

        .about-editorial-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 5rem;
          margin-top: 3.5rem;
          align-items: start;
        }

        .about-lead-para {
          font-size: clamp(1.45rem, 2.8vw, 2.2rem);
          font-weight: 500;
          line-height: 1.35;
          letter-spacing: -0.025em;
          color: var(--fg);
          margin: 0 0 1.75rem;
        }

        .about-sub-para {
          font-size: 1.05rem;
          line-height: 1.75;
          color: var(--muted);
          margin: 0 0 3rem;
          max-width: 620px;
        }

        .about-meta-box {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 1.5rem;
          padding: 2rem 0;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .meta-val {
          font-size: 1.85rem;
          font-weight: 800;
          color: var(--orange);
          letter-spacing: -0.03em;
          font-family: var(--sans, sans-serif);
        }

        .meta-label {
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          letter-spacing: 0.04em;
          color: var(--muted);
          line-height: 1.45;
        }

        /* Pillars Column */
        .about-pillars-col {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .pillars-title {
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
          margin: 0;
        }

        .pillars-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .pillar-row {
          display: flex;
          gap: 1.25rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--line);
        }

        .pillar-num {
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          color: var(--orange);
          font-weight: 700;
          padding-top: 0.2rem;
        }

        .pillar-body {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .pillar-heading {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--fg);
          margin: 0;
        }

        .pillar-desc {
          font-size: 0.88rem;
          line-height: 1.6;
          color: var(--muted);
          margin: 0;
        }

        .about-linkedin-action {
          margin-top: 1rem;
        }

        .about-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          letter-spacing: 0.06em;
          color: var(--fg);
          border-bottom: 1px solid var(--line-strong);
          padding-bottom: 0.25rem;
          transition: all 0.2s ease;
        }

        .about-link:hover {
          color: var(--orange);
          border-color: var(--orange);
        }

        @media (max-width: 960px) {
          .about-editorial-grid {
            grid-template-columns: 1fr;
            gap: 3.5rem;
          }
        }
      `}</style>
    </section>
  );
}

export default AboutSection;

