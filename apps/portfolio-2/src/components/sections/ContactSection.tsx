'use client';

import { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export function ContactSection() {
  const { contact } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  return (
    <section className="contact-editorial wrap" id="contact">
      <div className="head reveal">
        <div className="kicker">
          <b>05</b> {contact.kicker}
        </div>
        <div className="count">Initiate engineering conversation ↗</div>
      </div>

      <div className="contact-editorial-main reveal">
        <div className="contact-headline-box">
          <h2 className="contact-headline">
            {contact.headline}
          </h2>
          <p className="contact-subtext">
            {contact.subtext}
          </p>

          <div className="contact-direct-card">
            <div className="direct-header">
              <span className="direct-kicker">DIRECT EMAIL TRANSMISSION</span>
              <button
                type="button"
                className="email-copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={13} color="#FF6A00" />
                    <span>COPIED TO CLIPBOARD</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent('[Engineering Inquiry] Vivek Singh Collaboration')}`}
              className="email-display-link magnetic"
            >
              <span>{contact.email}</span>
              <ArrowUpRight size={28} className="email-arrow" />
            </a>
          </div>

          <div className="contact-networks-grid">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="network-item magnetic"
            >
              <div className="net-left">
                <span className="net-type">NET // 01</span>
                <span className="net-name">LinkedIn</span>
              </div>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="network-item magnetic"
            >
              <div className="net-left">
                <span className="net-type">NET // 02</span>
                <span className="net-name">GitHub</span>
              </div>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={contact.leetcode}
              target="_blank"
              rel="noreferrer"
              className="network-item magnetic"
            >
              <div className="net-left">
                <span className="net-type">NET // 03</span>
                <span className="net-name">LeetCode</span>
              </div>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-editorial {
          padding: 8rem 0 5rem;
          position: relative;
        }

        .contact-editorial-main {
          margin-top: 3.5rem;
          position: relative;
        }

        .contact-headline-box {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 920px;
        }

        .contact-headline {
          font-size: clamp(2.6rem, 6.5vw, 5.8rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          line-height: 1.02;
          color: var(--fg);
          margin: 0;
        }

        .contact-subtext {
          font-size: clamp(1.05rem, 1.6vw, 1.3rem);
          line-height: 1.65;
          color: var(--muted);
          margin: 0;
          max-width: 720px;
        }

        .contact-direct-card {
          margin-top: 1.5rem;
          background: var(--panel-glass);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid var(--line);
          border-radius: 4px;
          padding: 2.25rem 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          transition: border-color 0.3s ease, background 0.3s ease;
        }

        .contact-direct-card:hover {
          border-color: rgba(255, 106, 0, 0.45);
        }

        .direct-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--mono, monospace);
        }

        .direct-kicker {
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          color: var(--muted);
        }

        .email-copy-btn {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          border: 1px solid var(--line-strong);
          color: var(--muted);
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          padding: 0.3rem 0.65rem;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .email-copy-btn:hover {
          border-color: var(--orange);
          color: var(--orange);
        }

        .email-display-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: clamp(1.6rem, 3.8vw, 3.2rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--fg);
          text-decoration: none;
          transition: color 0.25s ease;
        }

        .email-display-link:hover {
          color: var(--orange);
        }

        .email-arrow {
          color: var(--orange);
          transition: transform 0.25s ease;
        }

        .email-display-link:hover .email-arrow {
          transform: translate(6px, -6px);
        }

        .contact-networks-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.25rem;
          margin-top: 1rem;
        }

        .network-item {
          background: var(--panel-glass);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid var(--line);
          padding: 1.5rem 1.75rem;
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: var(--fg);
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .network-item:hover {
          border-color: var(--orange);
          color: var(--orange);
          background: rgba(255, 106, 0, 0.04);
          transform: translateY(-2px);
        }

        .net-left {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .net-type {
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--muted);
        }

        .net-name {
          font-size: 1.15rem;
          font-weight: 700;
          letter-spacing: -0.01em;
        }

        @media (max-width: 768px) {
          .contact-direct-card {
            padding: 1.5rem;
          }

          .email-display-link {
            font-size: 1.4rem;
            word-break: break-all;
          }
        }
      `}</style>
    </section>
  );
}

export default ContactSection;

