'use client';

import { GraduationCap, Briefcase, MapPin, Calendar, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export function ExperienceSection() {
  const { experience, education } = PORTFOLIO_DATA;

  return (
    <section className="experience-editorial wrap" id="experience">
      {/* Section Header */}
      <div className="head reveal">
        <div className="kicker">
          <b>02</b> {experience.kicker}
        </div>
        <div className="count">Traya Health · PayBolt · Webelight ↘</div>
      </div>

      <div className="experience-intro reveal">
        <h2 className="section-headline">{experience.title}</h2>
        <p className="section-subtext">{experience.subtitle}</p>
      </div>

      {/* Main Career Timeline */}
      <div className="experience-timeline">
        {experience.items.map((company, cIdx) => (
          <div key={company.company} className="company-block reveal">
            <div className="company-header">
              <div className="company-main">
                <div className="company-icon-box">
                  <Briefcase size={18} color="#FF6A00" />
                </div>
                <div>
                  <h3 className="company-name">{company.company}</h3>
                  <div className="company-meta">
                    <span className="company-location">
                      <MapPin size={12} />
                      {company.location}
                    </span>
                  </div>
                </div>
              </div>
              <span className="company-period">{company.period}</span>
            </div>

            <div className="roles-container">
              {company.roles.map((role, idx) => (
                <div
                  key={idx}
                  className={`role-card ${role.isCurrent ? 'current-role' : ''}`}
                >
                  <div className="role-top">
                    <div className="role-title-row">
                      <h4 className="role-title">{role.title}</h4>
                      {role.isCurrent && (
                        <span className="current-pill">
                          <span className="pill-dot" />
                          <span>CURRENT ROLE</span>
                        </span>
                      )}
                    </div>
                    <span className="role-period">
                      <Calendar size={12} />
                      {role.period}
                    </span>
                  </div>

                  {/* Skills badges */}
                  {role.skills && role.skills.length > 0 && (
                    <div className="role-skills-wrap">
                      {role.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="role-skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Bullet Highlights */}
                  <ul className="role-highlights-list">
                    {role.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="role-highlight-item">
                        <span className="bullet-indicator">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Academic Foundation / Education Section */}
      <div className="education-block reveal">
        <div className="education-header">
          <div className="edu-title-group">
            <div className="edu-icon-box">
              <GraduationCap size={20} color="#FF6A00" />
            </div>
            <div>
              <span className="edu-kicker">ACADEMIC FOUNDATION</span>
              <h3 className="edu-title">Education &amp; Systems Training</h3>
            </div>
          </div>
          <span className="edu-badge">ACCREDITED PATH</span>
        </div>

        <div className="education-grid">
          {education.map((item, idx) => (
            <div key={idx} className="education-card">
              <div className="edu-card-top">
                <span className="edu-school-name">{item.school}</span>
                <span className="edu-period">{item.period}</span>
              </div>
              <h4 className="edu-degree">{item.degree}</h4>
              <div className="edu-card-footer">
                <span className="edu-location">
                  <MapPin size={11} />
                  {item.location}
                </span>
                {item.details && <span className="edu-detail">{item.details}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .experience-editorial {
          padding: 7rem 0 6rem;
        }

        .experience-intro {
          margin-top: 2.5rem;
          margin-bottom: 3.5rem;
        }

        .section-headline {
          font-size: clamp(2.4rem, 4.5vw, 3.8rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--fg);
          line-height: 1.1;
          margin: 0 0 1rem;
        }

        .section-subtext {
          font-size: 1.1rem;
          color: var(--muted);
          max-width: 680px;
          line-height: 1.6;
          margin: 0;
        }

        .experience-timeline {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .company-block {
          background: var(--panel-glass);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid var(--line);
          border-radius: 4px;
          overflow: hidden;
          padding: 2.5rem;
          transition: border-color 0.3s ease, background 0.3s ease;
        }

        .company-block:hover {
          border-color: rgba(255, 106, 0, 0.35);
        }

        .company-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 2rem;
          border-bottom: 1px solid var(--line);
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .company-main {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .company-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 4px;
          background: rgba(255, 106, 0, 0.08);
          border: 1px solid rgba(255, 106, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .company-name {
          font-size: clamp(1.6rem, 2.8vw, 2.2rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--fg);
          margin: 0 0 0.25rem;
        }

        .company-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .company-location {
          font-family: var(--mono, monospace);
          font-size: 0.78rem;
          color: var(--muted);
          letter-spacing: 0.06em;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .company-period {
          font-family: var(--mono, monospace);
          font-size: 0.8rem;
          color: var(--orange);
          letter-spacing: 0.08em;
          background: rgba(255, 106, 0, 0.08);
          padding: 0.35rem 0.75rem;
          border-radius: 2px;
          border: 1px solid rgba(255, 106, 0, 0.2);
        }

        .roles-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-top: 2rem;
        }

        .role-card {
          padding: 1.75rem;
          background: var(--panel-inner-glass);
          border: 1px solid var(--line);
          border-radius: 3px;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          transition: transform 0.25s ease, border-color 0.25s ease, background 0.3s ease;
        }

        .role-card:hover {
          border-color: var(--line-strong);
          transform: translateX(4px);
        }

        .role-card.current-role {
          border-left: 2px solid var(--orange);
          background: rgba(255, 106, 0, 0.04);
        }

        .role-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .role-title-row {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        .role-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--fg);
          margin: 0;
          letter-spacing: -0.01em;
        }

        .current-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--orange);
          background: rgba(255, 106, 0, 0.12);
          border: 1px solid rgba(255, 106, 0, 0.28);
          padding: 0.2rem 0.55rem;
          border-radius: 2px;
        }

        .pill-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--orange);
          box-shadow: 0 0 6px var(--orange);
          animation: pulse 2s infinite ease-in-out;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }

        .role-period {
          font-family: var(--mono, monospace);
          font-size: 0.78rem;
          color: var(--muted);
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .role-skills-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .role-skill-pill {
          font-family: var(--mono, monospace);
          font-size: 0.7rem;
          color: var(--fg);
          background: var(--panel-subtle);
          border: 1px solid var(--line);
          padding: 0.2rem 0.55rem;
          border-radius: 2px;
          letter-spacing: 0.03em;
        }

        .role-highlights-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .role-highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--fg);
        }

        .bullet-indicator {
          color: var(--orange);
          font-size: 0.8rem;
          padding-top: 0.15rem;
          flex-shrink: 0;
        }

        /* Education section styling */
        .education-block {
          margin-top: 4.5rem;
          background: var(--panel-glass);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid var(--line);
          border-radius: 4px;
          padding: 2.5rem;
          transition: background 0.3s ease;
        }

        .education-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 2rem;
          border-bottom: 1px solid var(--line);
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .edu-title-group {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .edu-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 4px;
          background: rgba(255, 106, 0, 0.08);
          border: 1px solid rgba(255, 106, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .edu-kicker {
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          letter-spacing: 0.12em;
          color: var(--orange);
          display: block;
          margin-bottom: 0.2rem;
        }

        .edu-title {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--fg);
          margin: 0;
        }

        .edu-badge {
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          color: var(--muted);
          background: var(--panel-subtle);
          border: 1px solid var(--line);
          padding: 0.35rem 0.75rem;
          border-radius: 2px;
        }

        .education-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .education-card {
          padding: 1.75rem;
          background: var(--panel-inner-glass);
          border: 1px solid var(--line);
          border-radius: 3px;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          transition: border-color 0.25s ease, transform 0.25s ease, background 0.3s ease;
        }

        .education-card:hover {
          border-color: rgba(255, 106, 0, 0.3);
          transform: translateY(-2px);
        }

        .edu-card-top {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .edu-school-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--fg);
        }

        .edu-period {
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          color: var(--orange);
          letter-spacing: 0.04em;
        }

        .edu-degree {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--fg);
          margin: 0;
          letter-spacing: -0.01em;
          line-height: 1.35;
        }

        .edu-card-footer {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin-top: auto;
          padding-top: 0.75rem;
          border-top: 1px solid var(--line);
        }

        .edu-location {
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          color: var(--muted);
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .edu-detail {
          font-size: 0.82rem;
          color: var(--muted);
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .company-block,
          .education-block {
            padding: 1.5rem;
          }

          .role-card {
            padding: 1.25rem;
          }

          .education-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

export default ExperienceSection;
