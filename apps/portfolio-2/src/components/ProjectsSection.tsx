'use client';

import { ArrowUpRight } from 'lucide-react';

export function ProjectsSection() {
  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dx = (x / rect.width - 0.5) * 2;
    const dy = (y / rect.height - 0.5) * 2;

    card.style.setProperty('--spotlight-x', `${x}px`);
    card.style.setProperty('--spotlight-y', `${y}px`);
    card.style.transform = `perspective(1000px) rotateX(${-dy * 7}deg) rotateY(${dx * 7}deg) scale3d(1.015, 1.015, 1.015)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  const handleCardClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLElement>, url: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="work wrap" id="projects">
      <div className="head reveal">
        <div className="kicker">
          <b>03</b> SELECTED WORK · CASE STUDIES
        </div>
        <div className="count">Production apps &amp; experiments ↘</div>
      </div>

      <div className="grid">
        {/* NextLink */}
        <article
          className="project reveal interactive-tilt"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          onClick={() => handleCardClick('https://link.vivekkk.in')}
          onKeyDown={(e) => handleCardKeyDown(e, 'https://link.vivekkk.in')}
          tabIndex={0}
          role="link"
          aria-label="View NextLink live platform"
          data-cursor="VISIT"
          style={{ cursor: 'pointer' }}
        >
          <div className="visual">
            <div className="window">
              <div className="dots">
                <i />
                <i />
                <i />
              </div>
              <div className="mockname">
                Next<span>Link</span>
              </div>
              <div className="bar" />
              <div className="bar s" />
              <div className="chart">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>

          <div className="meta">
            <div>
              <div className="num">01 / PRODUCT &amp; EDGE</div>
              <h3>NextLink</h3>
              <p>
                A high-speed link management platform to shorten, organize and track
                links with real-time analytics, custom expiration rules, and edge redirects.
              </p>
              <div className="tags">
                <span>Next.js</span>
                <span>Bun.js</span>
                <span>MongoDB</span>
                <span>Prisma</span>
                <span>TypeScript</span>
              </div>
              <div className="project-stats">
                <span>Edge Cached</span>
                <span>P50 &lt; 10ms</span>
                <span>Vercel Edge</span>
                <small>JUL 2025 — PRESENT</small>
              </div>
            </div>

            <a
              className="round magnetic"
              href="https://link.vivekkk.in"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="Visit NextLink live site"
            >
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* SettleUp */}
        <article
          className="project reveal interactive-tilt"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          onClick={() => handleCardClick('https://settleup.vivekkk.in')}
          onKeyDown={(e) => handleCardKeyDown(e, 'https://settleup.vivekkk.in')}
          tabIndex={0}
          role="link"
          aria-label="View SettleUp live platform"
          data-cursor="VISIT"
          style={{ cursor: 'pointer' }}
        >
          <div className="visual">
            <div className="orb" />
          </div>

          <div className="meta">
            <div>
              <div className="num">02 / FINTECH &amp; GRAPH</div>
              <h3>SettleUp</h3>
              <p>
                A group expense-sharing and debt-simplification platform featuring an
                immutable double-entry ledger, graph minimization algorithms, and
                direct UPI settlements.
              </p>
              <div className="tags">
                <span>Next.js</span>
                <span>Prisma</span>
                <span>MongoDB</span>
                <span>NextAuth</span>
                <span>TailwindCSS</span>
                <span>TypeScript</span>
              </div>
              <div className="project-stats">
                <span>Graph Simplified</span>
                <span>Double-Entry Ledger</span>
                <span>Razorpay / UPI</span>
                <small>OCT 2025 — PRESENT</small>
              </div>
            </div>

            <a
              className="round magnetic"
              href="https://settleup.vivekkk.in"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="Visit SettleUp live site"
            >
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* RenderPDF */}
        <article
          className="project reveal interactive-tilt"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          onClick={() => handleCardClick('https://pdf.vivekkk.in')}
          onKeyDown={(e) => handleCardKeyDown(e, 'https://pdf.vivekkk.in')}
          tabIndex={0}
          role="link"
          aria-label="View RenderPDF live platform"
          data-cursor="VISIT"
          style={{ cursor: 'pointer' }}
        >
          <div className="visual">
            <div className="window">
              <div className="dots">
                <i />
                <i />
                <i />
              </div>
              <div className="mockname">
                Render<span>PDF</span>
              </div>
              <div className="bar" />
              <div className="bar s" />
              <div
                style={{
                  height: '85px',
                  border: '1px solid #c8f16955',
                  marginTop: '20px',
                  padding: '10px',
                }}
              >
                <div className="bar" />
                <div className="bar s" />
              </div>
            </div>
          </div>

          <div className="meta">
            <div>
              <div className="num">03 / DEVELOPER TOOL</div>
              <h3>RenderPDF</h3>
              <p>
                A developer-first API to render complex HTML into high-fidelity PDFs, with
                support for dynamic templates, headers, footers and custom CSS print media.
              </p>
              <div className="tags">
                <span>Next.js</span>
                <span>Node.js</span>
                <span>Puppeteer</span>
                <span>TypeScript</span>
                <span>TailwindCSS</span>
              </div>
              <div className="project-stats">
                <span>Worker Pool</span>
                <span>Render &lt; 250ms</span>
                <span>Vercel Cloud</span>
                <small>FEB 2026 — PRESENT</small>
              </div>
            </div>

            <a
              className="round magnetic"
              href="https://pdf.vivekkk.in"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="Visit RenderPDF live site"
            >
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* Recommendations */}
        <article
          className="project reveal interactive-tilt"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          onClick={() => handleCardClick('https://github.com/singhvivek7')}
          onKeyDown={(e) => handleCardKeyDown(e, 'https://github.com/singhvivek7')}
          tabIndex={0}
          role="link"
          aria-label="View Recommendations on GitHub"
          data-cursor="VIEW"
          style={{ cursor: 'pointer' }}
        >
          <div className="visual">
            <div
              className="orb"
              style={{ borderRadius: '50%', width: '125px', height: '125px' }}
            />
          </div>

          <div className="meta">
            <div>
              <div className="num">04 / HIGH-CONCURRENCY INFRA</div>
              <h3>Recommendations</h3>
              <p>
                Multi-tenant recommendation infrastructure powering personalized
                product experiences across mobile apps and web with sub-100ms response targets.
              </p>
              <div className="tags">
                <span>NestJS</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>Redis</span>
                <span>PostgreSQL</span>
              </div>
              <div className="project-stats">
                <span>Sub-100ms P95</span>
                <span>Multi-Tenant</span>
                <span>Redis Pipeline</span>
                <small>PRODUCTION</small>
              </div>
            </div>

            <a
              className="round magnetic"
              href="https://github.com/singhvivek7"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="View Recommendations on GitHub"
            >
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

export default ProjectsSection;
