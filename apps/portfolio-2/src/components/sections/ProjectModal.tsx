'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Check, Copy, Terminal, Cpu, ArrowUpRight, Globe } from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { HighlightedCode } from '@/components/ui/HighlightedCode';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const getLenis = () =>
      (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;

    if (project) {
      document.body.style.overflow = 'hidden';
      const lenis = getLenis();
      if (lenis) lenis.stop();
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      const lenis = getLenis();
      if (lenis) lenis.start();
    }

    return () => {
      document.body.style.overflow = '';
      const lenis = getLenis();
      if (lenis) lenis.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project || !mounted) return null;

  const handleCopyCode = async () => {
    if (!project.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(project.codeSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return createPortal(
    <div
      className="project-modal-backdrop"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      data-lenis-prevent="true"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="project-modal-container"
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        data-lenis-prevent="true"
      >
        {/* Modal Header */}
        <header className="modal-header">
          <div className="modal-meta">
            <span className="modal-num">{project.number}</span>
            <span className="modal-sep">/</span>
            <span className="modal-category-badge">CASE STUDY</span>
            {project.period && (
              <>
                <span className="modal-sep">·</span>
                <span className="modal-period">{project.period}</span>
              </>
            )}
          </div>
          <div className="modal-actions-right">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-live-btn"
                aria-label={`Open ${project.title} live website`}
              >
                <Globe size={13} color="#FF6A00" />
                <span>Visit Live Site</span>
                <ArrowUpRight size={13} />
              </a>
            )}
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close case study"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Modal Scrollable Body */}
        <div className="modal-body" data-lenis-prevent="true">
          <div className="modal-title-area">
            <div className="title-row">
              <h2 id="modal-title" className="modal-heading">
                {project.title}
              </h2>
            </div>
            <p className="modal-tagline">{project.tagline}</p>
          </div>

          {/* Stats Bar */}
          {project.stats && project.stats.length > 0 && (
            <div className="modal-stats-bar">
              {project.stats.map((s, i) => (
                <div key={i} className="modal-stat-box">
                  <span className="stat-box-label">{s.label}</span>
                  <span className="stat-box-val">{s.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Badges */}
          <div className="modal-tech-list">
            {project.technologies.map((tech) => (
              <span key={tech} className="modal-tech-tag">
                {tech}
              </span>
            ))}
          </div>

          {/* Overview Section */}
          <section className="modal-section">
            <h3 className="modal-section-title">
              <span className="section-dot" /> System Overview
            </h3>
            <p className="modal-prose">{project.description}</p>
          </section>

          {/* Core Highlights */}
          <section className="modal-section">
            <h3 className="modal-section-title">
              <span className="section-dot" /> Architectural Highlights
            </h3>
            <ul className="modal-highlights-list">
              {project.highlights.map((hl) => (
                <li key={hl} className="modal-highlight-item">
                  <span className="highlight-bullet">▹</span>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Deep Architecture Breakdown */}
          <section className="modal-section">
            <h3 className="modal-section-title">
              <Cpu size={16} color="#FF6A00" /> Key Design Decisions
            </h3>
            <div className="modal-arch-grid">
              {project.architecturePoints.map((pt, i) => (
                <div key={i} className="arch-card">
                  <div className="arch-card-header">
                    <span className="arch-card-index">0{i + 1}</span>
                    <h4 className="arch-card-title">{pt.title}</h4>
                  </div>
                  <p className="arch-card-desc">{pt.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* The Engineering Challenge & Solution */}
          <section className="modal-section two-col">
            <div className="challenge-card">
              <h4 className="card-subhead">The Engineering Challenge</h4>
              <p className="modal-prose">{project.challenge}</p>
            </div>
            <div className="solution-card">
              <h4 className="card-subhead">Engineered Solution</h4>
              <p className="modal-prose">{project.solution}</p>
            </div>
          </section>

          {/* Code Implementation Preview */}
          {project.codeSnippet && (
            <section className="modal-section">
              <div className="code-block-header">
                <div className="code-block-file">
                  <Terminal size={14} color="#FF6A00" />
                  <span>{project.codeSnippet.filename}</span>
                </div>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={handleCopyCode}
                  aria-label="Copy code snippet"
                >
                  {copied ? (
                    <>
                      <Check size={13} color="#FF6A00" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy Snippet</span>
                    </>
                  )}
                </button>
              </div>
              <div className="modal-code-block" data-lenis-prevent="true">
                <HighlightedCode code={project.codeSnippet.code} />
              </div>
            </section>
          )}

          {/* Live Platform CTA Footer if available */}
          {project.liveUrl && (
            <div className="modal-cta-box">
              <div className="cta-left">
                <span className="cta-title">Explore {project.title} Live</span>
                <span className="cta-sub">Production deployment active on {new URL(project.liveUrl).hostname}</span>
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-launch-btn"
              >
                <span>Launch App</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .project-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: var(--overlay-bg);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn 0.25s ease-out;
          overscroll-behavior: contain;
        }

        .project-modal-container {
          background: var(--panel);
          border: 1px solid rgba(255, 106, 0, 0.28);
          width: min(880px, 94vw);
          max-height: 86vh;
          height: auto;
          display: flex;
          flex-direction: column;
          border-radius: 4px;
          box-shadow: var(--shadow-card);
          overflow: hidden;
          animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          overscroll-behavior: contain;
          position: relative;
        }

        .modal-header {
          padding: 1.25rem 1.75rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--line);
          background: var(--panel);
          gap: 1rem;
          flex-shrink: 0;
        }

        .modal-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--mono, monospace);
          font-size: 0.75rem;
          flex-wrap: wrap;
        }

        .modal-num {
          color: var(--orange);
          font-weight: 700;
        }

        .modal-sep {
          color: var(--line-strong);
        }

        .modal-category-badge {
          color: var(--fg);
          letter-spacing: 0.08em;
        }

        .modal-period {
          color: var(--muted);
        }

        .modal-actions-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .modal-live-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--mono, monospace);
          font-size: 0.75rem;
          color: var(--fg);
          background: rgba(255, 106, 0, 0.08);
          border: 1px solid rgba(255, 106, 0, 0.25);
          padding: 0.35rem 0.75rem;
          border-radius: 3px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .modal-live-btn:hover {
          border-color: var(--orange);
          color: var(--orange);
          background: rgba(255, 106, 0, 0.16);
        }

        .modal-close-btn {
          background: transparent;
          border: 1px solid var(--line-strong);
          color: var(--fg);
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .modal-close-btn:hover {
          border-color: var(--orange);
          color: var(--orange);
        }

        .modal-body {
          padding: 2rem 2.25rem;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          flex: 1 1 auto;
          min-height: 0;
          overscroll-behavior: contain;
        }

        .modal-body::-webkit-scrollbar {
          width: 6px;
        }

        .modal-body::-webkit-scrollbar-track {
          background: var(--panel-subtle);
        }

        .modal-body::-webkit-scrollbar-thumb {
          background: rgba(255, 106, 0, 0.35);
          border-radius: 3px;
        }

        .modal-body::-webkit-scrollbar-thumb:hover {
          background: var(--orange);
        }

        .modal-heading {
          font-size: clamp(1.8rem, 3.5vw, 2.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--fg);
          line-height: 1.1;
          margin: 0 0 0.5rem;
        }

        .modal-tagline {
          font-size: 1.05rem;
          color: var(--orange);
          margin: 0;
          font-family: var(--sans, sans-serif);
        }

        .modal-stats-bar {
          display: flex;
          gap: 1.25rem;
          padding: 1rem 1.25rem;
          background: var(--panel-inner);
          border: 1px solid var(--line);
          border-radius: 4px;
          flex-wrap: wrap;
        }

        .modal-stat-box {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          min-width: 140px;
        }

        .stat-box-label {
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          color: var(--muted);
          letter-spacing: 0.06em;
        }

        .stat-box-val {
          font-family: var(--mono, monospace);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--fg);
        }

        .modal-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .modal-tech-tag {
          font-family: var(--mono, monospace);
          font-size: 0.75rem;
          color: var(--fg);
          background: var(--panel-subtle);
          border: 1px solid var(--line);
          padding: 0.25rem 0.65rem;
          border-radius: 2px;
        }

        .modal-section {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .modal-section.two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .modal-section-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--fg);
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .section-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--orange);
        }

        .modal-prose {
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--muted);
          margin: 0;
        }

        .modal-highlights-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .modal-highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--fg);
        }

        .highlight-bullet {
          color: var(--orange);
        }

        .modal-arch-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1rem;
        }

        .arch-card {
          background: var(--panel-inner);
          border: 1px solid var(--line);
          border-radius: 3px;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .arch-card-header {
          display: flex;
          align-items: baseline;
          gap: 0.65rem;
        }

        .arch-card-index {
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          color: var(--orange);
          font-weight: 700;
        }

        .arch-card-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--fg);
          margin: 0;
        }

        .arch-card-desc {
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--muted);
          margin: 0;
        }

        .challenge-card,
        .solution-card {
          background: var(--panel-inner);
          border: 1px solid var(--line);
          border-radius: 3px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .solution-card {
          border-left: 2px solid var(--orange);
        }

        .card-subhead {
          font-size: 0.85rem;
          font-family: var(--mono, monospace);
          color: var(--fg);
          letter-spacing: 0.05em;
          margin: 0;
        }

        .code-block-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background: var(--code-header-bg);
          border: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
          border-radius: 3px 3px 0 0;
        }

        .code-block-file {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--mono, monospace);
          font-size: 0.75rem;
          color: var(--code-fg);
        }

        .code-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: var(--panel-subtle);
          border: 1px solid var(--line-strong);
          color: var(--code-fg);
          font-family: var(--mono, monospace);
          font-size: 0.7rem;
          padding: 0.25rem 0.6rem;
          border-radius: 2px;
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease;
        }

        .code-copy-btn:hover {
          border-color: var(--orange);
          color: var(--orange);
        }

        .modal-code-block {
          background: var(--code-bg);
          border: 1px solid var(--line);
          border-top: none;
          border-radius: 0 0 3px 3px;
          padding: 1.15rem 1rem;
          overflow-x: auto;
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          line-height: 1.6;
          color: var(--code-fg);
          margin: 0;
        }

        .modal-code-block::-webkit-scrollbar {
          height: 6px;
        }

        .modal-code-block::-webkit-scrollbar-track {
          background: var(--panel-subtle);
        }

        .modal-code-block::-webkit-scrollbar-thumb {
          background: rgba(255, 106, 0, 0.3);
          border-radius: 3px;
        }

        .modal-cta-box {
          margin-top: 1rem;
          padding: 1.5rem;
          background: rgba(255, 106, 0, 0.05);
          border: 1px solid rgba(255, 106, 0, 0.25);
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          flex-wrap: wrap;
        }

        .cta-left {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .cta-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--fg);
        }

        .cta-sub {
          font-family: var(--mono, monospace);
          font-size: 0.75rem;
          color: var(--muted);
        }

        .cta-launch-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: var(--orange);
          color: var(--orange-fg);
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          font-weight: 700;
          padding: 0.55rem 1.25rem;
          border-radius: 3px;
          text-decoration: none;
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .cta-launch-btn:hover {
          background: #ff8533;
          transform: translateY(-2px);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 768px) {
          .modal-section.two-col {
            grid-template-columns: 1fr;
          }

          .modal-body {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>,
    document.body
  );
}

export default ProjectModal;
