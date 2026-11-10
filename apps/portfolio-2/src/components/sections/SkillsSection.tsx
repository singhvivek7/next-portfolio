'use client';

import { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  return (
    <section className="skills-editorial wrap" id="skills">
      <div className="head reveal">
        <div className="kicker">
          <b>04</b> {skills.kicker}
        </div>
        <div className="count">Technologies used in high-throughput production ↘</div>
      </div>

      <div className="skills-grid reveal">
        {skills.categories.map((cat, idx) => (
          <div
            key={cat.title}
            className={`skills-category-row ${activeCategory === idx ? 'focused' : ''}`}
            onMouseEnter={() => setActiveCategory(idx)}
            onMouseLeave={() => setActiveCategory(null)}
          >
            <div className="category-meta">
              <span className="category-num">0{idx + 1}</span>
              <h3 className="category-title">{cat.title}</h3>
            </div>

            <div className="category-content">
              <div className="skills-tags">
                {cat.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
              <p className="category-focus">{cat.focus}</p>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .skills-editorial {
          padding: 7rem 0 6rem;
        }

        .skills-grid {
          margin-top: 3.5rem;
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--line);
        }

        .skills-category-row {
          display: grid;
          grid-template-columns: 280px 1fr;
          padding: 2.25rem 0;
          border-bottom: 1px solid var(--line);
          transition: background 0.25s ease, padding 0.25s ease;
          gap: 2.5rem;
        }

        .skills-category-row.focused {
          background: rgba(255, 106, 0, 0.04);
        }

        .category-meta {
          display: flex;
          align-items: baseline;
          gap: 0.85rem;
        }

        .category-num {
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          color: var(--orange);
          font-weight: 700;
        }

        .category-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--fg);
          margin: 0;
          letter-spacing: -0.01em;
        }

        .category-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .skills-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
        }

        .skill-pill {
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          color: var(--fg);
          background: var(--panel-glass);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          border: 1px solid var(--line);
          padding: 0.35rem 0.85rem;
          border-radius: 2px;
          transition: all 0.2s ease;
        }

        .skills-category-row:hover .skill-pill {
          border-color: rgba(255, 106, 0, 0.45);
          color: var(--fg);
        }

        .category-focus {
          font-size: 0.88rem;
          line-height: 1.6;
          color: var(--muted);
          margin: 0;
          font-family: var(--sans, sans-serif);
        }

        @media (max-width: 768px) {
          .skills-category-row {
            grid-template-columns: 1fr;
            gap: 1.25rem;
            padding: 1.75rem 0;
          }
        }
      `}</style>
    </section>
  );
}

export default SkillsSection;

