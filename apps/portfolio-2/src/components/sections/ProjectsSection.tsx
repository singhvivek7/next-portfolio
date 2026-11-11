'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Maximize2,
  Globe,
  FileText,
  Network,
} from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '@/data/portfolio';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth <= 768) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dx = (x / rect.width - 0.5) * 2;
    const dy = (y / rect.height - 0.5) * 2;

    card.style.setProperty('--spotlight-x', `${x}px`);
    card.style.setProperty('--spotlight-y', `${y}px`);
    card.style.transform = `perspective(1000px) rotateX(${-dy * 4.5}deg) rotateY(${dx * 4.5}deg) scale3d(1.008, 1.008, 1.008)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <>
      <section className="work wrap" id="projects">
        {/* Section Header */}
        <div className="head reveal">
          <div className="kicker">
            <b>03</b> SELECTED PROJECTS
          </div>
          <div className="count">Production platforms &amp; developer tools ↘</div>
        </div>

        {/* 3 Real Production Projects Showcase Cards */}
        <div className="projects-grid">
          {PORTFOLIO_DATA.projects.map((project) => (
            <article
              key={project.id}
              className="project-card-item reveal"
              data-cursor="OPEN STUDY"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              aria-label={`Explore case study for ${project.title}`}
            >
              {/* Top metadata bar */}
              <div className="card-top-bar">
                <div className="card-index-box">
                  <span className="card-index-num">{project.number}</span>
                  <span className="card-index-sep">/</span>
                  <span className="card-index-total">03</span>
                  <span className="card-period">{project.period}</span>
                </div>
                <div className="card-top-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-live-site-pill"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${project.title} live website`}
                  >
                    <Globe size={12} color="#FF6A00" />
                    <span>Live Site</span>
                    <ArrowUpRight size={12} />
                  </a>
                  <div className="card-action-pill">
                    <span>Architecture Study</span>
                    <Maximize2 size={13} aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Bespoke Interactive Visual Artwork matching 5-color scheme */}
              <div className="card-visual-container">
                {/* 1. NextLink Visualizer */}
                {project.visualType === 'nextlink' && (
                  <div className="art-nextlink">
                    <div className="art-stage-badge">
                      <Globe size={13} color="#FF6A00" />
                      <span>EDGE REDIRECT ROUTER · LINK.VIVEKKK.IN</span>
                    </div>

                    <div className="browser-mock-window">
                      <div className="browser-traffic-bar">
                        <div className="traffic-step">
                          <span className="step-tag">INCOMING SHORT URL</span>
                          <span className="step-val">link.vivekkk.in/deploy-v2</span>
                        </div>
                        <div className="traffic-arrow">
                          <span className="arrow-pulse" />
                        </div>
                        <div className="traffic-step edge-step">
                          <span className="step-tag">EDGE LOOKUP (P50 &lt; 10ms)</span>
                          <span className="step-val">LRU Hit · 302 Redirect</span>
                        </div>
                        <div className="traffic-arrow">
                          <span className="arrow-pulse" />
                        </div>
                        <div className="traffic-step">
                          <span className="step-tag">DESTINATION URL</span>
                          <span className="step-val">github.com/singhvivek7/next...</span>
                        </div>
                      </div>

                      <div className="nextlink-metrics-row">
                        <div className="metric-col">
                          <span className="met-label">Edge Latency</span>
                          <span className="met-val">8.4ms</span>
                        </div>
                        <div className="metric-col">
                          <span className="met-label">Cache Hit Ratio</span>
                          <span className="met-val">99.7%</span>
                        </div>
                        <div className="metric-col">
                          <span className="met-label">Auth &amp; RBAC</span>
                          <span className="met-val">JWT Active</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. SettleUp Visualizer */}
                {project.visualType === 'settleup' && (
                  <div className="art-settleup">
                    <div className="art-stage-badge">
                      <Network size={13} color="#FF6A00" />
                      <span>GRAPH DEBT MINIMIZATION ENGINE · SETTLEUP.VIVEKKK.IN</span>
                    </div>

                    <div className="graph-network-flow">
                      <div className="graph-node-box node-a">
                        <span className="node-id">MEMBER A</span>
                        <span className="node-net">Net: -$120 (Debtor)</span>
                      </div>
                      <div className="graph-vector-wrap">
                        <span className="vector-badge">Greedy Reduction</span>
                        <div className="vector-arrow-line">
                          <span className="vector-flow-dot" />
                        </div>
                        <span className="vector-calc">1 Direct Transfer Instead of 3</span>
                      </div>
                      <div className="graph-node-box node-b">
                        <span className="node-id">MEMBER B</span>
                        <span className="node-net">Net: +$120 (Creditor)</span>
                      </div>
                    </div>

                    <div className="settleup-ledger-row">
                      <div className="ledger-status-pill">
                        <span className="ledger-dot" />
                        <span>DOUBLE-ENTRY JOURNAL BALANCED</span>
                      </div>
                      <div className="ledger-status-pill">
                        <span className="ledger-dot" />
                        <span>UPI INTENT READY</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. RenderPDF Visualizer */}
                {project.visualType === 'renderpdf' && (
                  <div className="art-renderpdf">
                    <div className="art-stage-badge">
                      <FileText size={13} color="#FF6A00" />
                      <span>HEADLESS WORKER CLUSTER · PDF.VIVEKKK.IN</span>
                    </div>

                    <div className="render-pipeline-flow">
                      <div className="pipeline-node node-input">
                        <span className="node-label">INPUT TEMPLATE</span>
                        <span className="node-val">HTML/Markdown Payload</span>
                      </div>
                      <div className="pipeline-arrow">
                        <span className="arrow-pulse" />
                      </div>
                      <div className="pipeline-node node-worker">
                        <span className="node-label">WARM CHROMIUM WORKER</span>
                        <span className="node-val">Render Time: 184ms</span>
                      </div>
                      <div className="pipeline-arrow">
                        <span className="arrow-pulse" />
                      </div>
                      <div className="pipeline-node node-output">
                        <span className="node-label">STREAM / S3</span>
                        <span className="node-val">Signed PDF Stream</span>
                      </div>
                    </div>

                    <div className="render-telemetry-row">
                      <span className="telemetry-pill">Heap Profiling: 64MB</span>
                      <span className="telemetry-pill">Auto-Recycle: 50 Jobs</span>
                      <span className="telemetry-pill">Zero OOM Crashes</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Project Card Content */}
              <div className="card-info">
                <div className="card-heading-row">
                  <div>
                    <h3 className="card-title">{project.title}</h3>
                    <p className="card-tagline-text">{project.tagline}</p>
                  </div>
                  <span className="card-explore-icon">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <p className="card-desc">{project.description}</p>

                {/* Project Telemetry Stats Row */}
                {project.stats && project.stats.length > 0 && (
                  <div className="card-stats-row">
                    {project.stats.map((s, idx) => (
                      <div key={idx} className="card-stat-item">
                        <span className="stat-label">{s.label}</span>
                        <span className="stat-val">{s.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Highlights List */}
                <div className="card-highlights">
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="highlight-pill">
                      <span className="highlight-bullet">▹</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="card-techs">
                  {project.technologies.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Case study expandable modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <style jsx>{`
        .projects-grid {
          margin-top: 3.5rem;
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .project-card-item {
          background: var(--panel-glass);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid var(--line);
          border-radius: 4px;
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
          position: relative;
        }

        .project-card-item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            420px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%),
            rgba(255, 106, 0, 0.11),
            transparent 65%
          );
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .project-card-item:hover::before {
          opacity: 1;
        }

        .project-card-item > * {
          position: relative;
          z-index: 2;
        }

        .project-card-item:hover {
          border-color: rgba(255, 106, 0, 0.45);
          box-shadow: var(--shadow-card);
        }

        .card-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.1rem 1.75rem;
          border-bottom: 1px solid var(--line);
          background: var(--panel-subtle);
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .card-index-box {
          font-family: var(--mono, monospace);
          font-size: 0.85rem;
          letter-spacing: 0.08em;
          display: flex;
          align-items: center;
          gap: 0.45rem;
          flex-wrap: wrap;
        }

        .card-index-num {
          color: var(--orange);
          font-weight: 700;
        }

        .card-index-sep {
          color: var(--muted);
        }

        .card-index-total {
          color: var(--muted);
        }

        .card-period {
          font-size: 0.7rem;
          color: var(--muted);
          margin-left: 0.35rem;
        }

        .card-top-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .card-live-site-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          letter-spacing: 0.04em;
          color: var(--fg);
          background: rgba(255, 106, 0, 0.08);
          border: 1px solid rgba(255, 106, 0, 0.25);
          padding: 0.25rem 0.65rem;
          border-radius: 2px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .card-live-site-pill:hover {
          color: var(--orange);
          border-color: var(--orange);
          background: rgba(255, 106, 0, 0.18);
        }

        .card-action-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          color: var(--fg);
          background: var(--panel-subtle);
          border: 1px solid var(--line-strong);
          padding: 0.25rem 0.65rem;
          border-radius: 2px;
          transition: border-color 0.2s ease, color 0.2s ease;
        }

        .project-card-item:hover .card-action-pill {
          border-color: var(--orange);
          color: var(--orange);
        }

        /* Bespoke Visual Artwork Styles */
        .card-visual-container {
          background: var(--panel-inner-glass);
          border-bottom: 1px solid var(--line);
          padding: 2rem 2rem 2.25rem;
          position: relative;
          min-height: 230px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: background 0.3s ease;
        }

        .art-stage-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          align-self: flex-start;
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          letter-spacing: 0.1em;
          line-height: 1.4;
          color: var(--muted);
        }

        /* NextLink Artwork */
        .art-nextlink {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          max-width: 720px;
          margin: 0 auto;
        }

        .browser-mock-window {
          background: var(--panel-glass);
          border: 1px solid var(--line);
          border-radius: 4px;
          padding: 1.25rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .browser-traffic-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .traffic-step {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .traffic-step.edge-step {
          border-left: 2px solid var(--orange);
          padding-left: 0.75rem;
        }

        .step-tag {
          font-family: var(--mono, monospace);
          font-size: 0.62rem;
          letter-spacing: 0.08em;
          color: var(--muted);
        }

        .step-val {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--fg);
        }

        .traffic-arrow,
        .pipeline-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          flex-shrink: 0;
        }

        .arrow-pulse {
          width: 24px;
          height: 1px;
          background: var(--orange);
          position: relative;
        }

        .arrow-pulse::after {
          content: '';
          position: absolute;
          right: 0;
          top: -3px;
          width: 6px;
          height: 6px;
          border-top: 1px solid var(--orange);
          border-right: 1px solid var(--orange);
          transform: rotate(45deg);
        }

        .nextlink-metrics-row {
          display: flex;
          align-items: center;
          gap: 2rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--line);
          flex-wrap: wrap;
        }

        .metric-col {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .met-label {
          font-family: var(--mono, monospace);
          font-size: 0.62rem;
          color: var(--muted);
        }

        .met-val {
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--orange);
        }

        /* SettleUp Artwork */
        .art-settleup {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          max-width: 680px;
          margin: 0 auto;
        }

        .graph-network-flow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          background: var(--panel-glass);
          border: 1px solid var(--line);
          border-radius: 4px;
          padding: 1.25rem 1.75rem;
          flex-wrap: wrap;
        }

        .graph-node-box {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: 0.75rem 1rem;
          background: var(--panel-inner-glass);
          border: 1px solid var(--line);
          border-radius: 3px;
        }

        .node-id {
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          color: var(--fg);
          font-weight: 700;
        }

        .node-net {
          font-size: 0.75rem;
          color: var(--orange);
        }

        .graph-vector-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
        }

        .vector-badge {
          font-family: var(--mono, monospace);
          font-size: 0.62rem;
          color: var(--muted);
          letter-spacing: 0.08em;
        }

        .vector-arrow-line {
          width: 140px;
          height: 1px;
          background: var(--orange);
          position: relative;
        }

        .vector-arrow-line::after {
          content: '';
          position: absolute;
          right: 0;
          top: -3px;
          width: 6px;
          height: 6px;
          border-top: 1px solid var(--orange);
          border-right: 1px solid var(--orange);
          transform: rotate(45deg);
        }

        .vector-flow-dot {
          position: absolute;
          top: -2px;
          left: 0;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--orange);
          box-shadow: 0 0 8px rgba(255, 106, 0, 0.9);
          animation: vectorFlow 2.2s linear infinite;
        }

        @keyframes vectorFlow {
          0% {
            left: 0;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            left: calc(100% - 5px);
            opacity: 0;
          }
        }

        .vector-calc {
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          color: var(--fg);
        }

        .settleup-ledger-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .ledger-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          color: var(--muted);
          background: var(--panel-glass);
          border: 1px solid var(--line);
          padding: 0.25rem 0.65rem;
          border-radius: 2px;
        }

        .ledger-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--orange);
        }

        /* RenderPDF Artwork */
        .art-renderpdf {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          max-width: 680px;
          margin: 0 auto;
        }

        .render-pipeline-flow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          width: 100%;
          flex-wrap: wrap;
        }

        .pipeline-node {
          background: var(--panel-glass);
          border: 1px solid var(--line);
          border-radius: 3px;
          padding: 0.85rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          min-width: 160px;
          transition: border-color 0.25s ease;
        }

        .node-worker {
          border-color: rgba(255, 106, 0, 0.4);
          background: rgba(255, 106, 0, 0.04);
        }

        .node-label {
          font-family: var(--mono, monospace);
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          color: var(--muted);
        }

        .node-val {
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--fg);
        }

        .render-telemetry-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .telemetry-pill {
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          color: var(--muted);
          background: rgba(255, 106, 0, 0.06);
          border: 1px solid rgba(255, 106, 0, 0.2);
          padding: 0.25rem 0.65rem;
          border-radius: 2px;
        }

        /* Card Content Area */
        .card-info {
          padding: 2.25rem 2.25rem 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .card-heading-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
        }

        .card-title {
          font-size: clamp(1.4rem, 2.5vw, 1.85rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--fg);
          margin: 0 0 0.25rem;
          line-height: 1.2;
        }

        .card-tagline-text {
          font-family: var(--mono, monospace);
          font-size: 0.75rem;
          color: var(--orange);
          margin: 0;
          letter-spacing: 0.04em;
        }

        .card-explore-icon {
          color: var(--muted);
          transition: transform 0.25s ease, color 0.25s ease;
        }

        .project-card-item:hover .card-explore-icon {
          color: var(--orange);
          transform: translate(3px, -3px);
        }

        .card-desc {
          font-size: 0.95rem;
          line-height: 1.65;
          color: var(--muted);
          margin: 0;
          max-width: 820px;
        }

        .card-stats-row {
          display: flex;
          gap: 1.5rem;
          padding: 0.75rem 0;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          flex-wrap: wrap;
        }

        .card-stat-item {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .stat-label {
          font-family: var(--mono, monospace);
          font-size: 0.65rem;
          color: var(--muted);
          letter-spacing: 0.06em;
        }

        .stat-val {
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--orange);
        }

        .card-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
        }

        .highlight-pill {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.85rem;
          color: var(--fg);
          background: var(--panel-subtle);
          border: 1px solid var(--line);
          padding: 0.35rem 0.75rem;
          border-radius: 2px;
        }

        .highlight-bullet {
          color: var(--orange);
          font-size: 0.8rem;
        }

        .card-techs {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          padding-top: 0.5rem;
          border-top: 1px solid var(--line);
        }

        .tech-badge {
          font-family: var(--mono, monospace);
          font-size: 0.75rem;
          color: var(--muted);
          background: rgba(255, 106, 0, 0.06);
          border: 1px solid rgba(255, 106, 0, 0.18);
          padding: 0.2rem 0.55rem;
          border-radius: 2px;
        }

        @media (max-width: 768px) {
          .card-top-bar {
            padding: 1rem;
          }

          .card-visual-container {
            padding: 2rem 1rem;
          }

          .card-info {
            padding: 1.5rem;
          }

          .card-stats-row {
            flex-direction: column;
            gap: 0.5rem;
          }

          .vector-flow-dot {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </>
  );
}

export default ProjectsSection;
