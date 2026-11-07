'use client';

import { useState, useEffect } from 'react';
import { ArrowUpRight, Copy, Check, Send, Sparkles } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Full-Stack MVP Development',
  'Backend & Microservices',
  'Cloud Infrastructure (AWS/DevOps)',
  'Performance & Database Audit',
  'Fractional Engineering / Advisory',
];

const TIMELINE_OPTIONS = ['< 1 Month (Fast-Track)', '1 – 2 Months', '3+ Months / Ongoing'];

const BUDGET_OPTIONS = ['< $3,000', '$3,000 – $6,000', '$6,000 – $12,000', '$12,000+'];

export function ContactSection() {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [selectedBudget, setSelectedBudget] = useState(BUDGET_OPTIONS[1]);
  const [clientNotes, setClientNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleServiceSelect = (e: CustomEvent<string>) => {
      if (e.detail && SERVICE_OPTIONS.includes(e.detail)) {
        setSelectedService(e.detail);
      }
    };

    window.addEventListener('select-service', handleServiceSelect as EventListener);
    return () => {
      window.removeEventListener('select-service', handleServiceSelect as EventListener);
    };
  }, []);

  const emailTo = 'singhvivek1999@yahoo.com';
  const emailSubject = encodeURIComponent(
    `[Project Inquiry] ${selectedService} — Collaboration Request`
  );

  const briefText = `Hello Vivek,\n\nI'm reaching out regarding a project:\n• Project Type: ${selectedService}\n• Target Timeline: ${selectedTimeline}\n• Estimated Budget: ${selectedBudget}${
    clientNotes.trim() ? `\n• Details: ${clientNotes.trim()}` : ''
  }\n\nLet's schedule a brief intro call to discuss scope and timelines.\n\nBest regards,`;

  const mailtoLink = `mailto:${emailTo}?subject=${emailSubject}&body=${encodeURIComponent(
    briefText
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  return (
    <section className="contact wrap" id="contact">
      <div className="head reveal">
        <div className="kicker">
          <b>09</b> GET IN TOUCH · START A PROJECT
        </div>
        <div className="count">Currently available for select freelance contracts ↗</div>
      </div>

      <div className="contact-main reveal">
        <div className="contact-headline">
          <h2>
            Let&apos;s build<br />
            something <span>exceptional.</span>
          </h2>
          <p className="contact-lead">
            Have a project in mind, need to ship an MVP, or want to audit your backend
            for production scale? Fill out the project brief below or reach out directly.
          </p>

          <div className="contact-direct">
            <span className="direct-label">DIRECT EMAIL:</span>
            <a href={`mailto:${emailTo}`} className="direct-email magnetic">
              {emailTo} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-perks">
            <div className="perk-item">
              <span className="perk-dot" />
              <span>Fast initial response (&lt; 24h)</span>
            </div>
            <div className="perk-item">
              <span className="perk-dot" />
              <span>Direct engineer communication, zero middle-men</span>
            </div>
            <div className="perk-item">
              <span className="perk-dot" />
              <span>Transparent milestone-based contracts</span>
            </div>
          </div>
        </div>

        {/* Interactive Project Inquiry Builder */}
        <div className="project-planner">
          <div className="planner-header">
            <div className="planner-title">
              <Sparkles size={16} className="planner-sparkle" aria-hidden="true" />
              <span>Interactive Project Brief Builder</span>
            </div>
            <span className="planner-step">STEP 1 OF 1</span>
          </div>

          {/* Service Selector */}
          <div className="planner-group">
            <label className="planner-label">01 / WHAT CAN I HELP YOU BUILD?</label>
            <div className="planner-options">
              {SERVICE_OPTIONS.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  className={`planner-chip ${selectedService === opt ? 'active' : ''}`}
                  onClick={() => setSelectedService(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline Selector */}
          <div className="planner-group">
            <label className="planner-label">02 / TARGET TIMELINE</label>
            <div className="planner-options">
              {TIMELINE_OPTIONS.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  className={`planner-chip ${selectedTimeline === opt ? 'active' : ''}`}
                  onClick={() => setSelectedTimeline(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Selector */}
          <div className="planner-group">
            <label className="planner-label">03 / APPROXIMATE BUDGET</label>
            <div className="planner-options">
              {BUDGET_OPTIONS.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  className={`planner-chip ${selectedBudget === opt ? 'active' : ''}`}
                  onClick={() => setSelectedBudget(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Notes */}
          <div className="planner-group">
            <label className="planner-label" htmlFor="project-notes">
              04 / PROJECT OVERVIEW (OPTIONAL)
            </label>
            <textarea
              id="project-notes"
              className="planner-textarea"
              rows={3}
              placeholder="Tell me a bit about your product, tech requirements, or goals..."
              value={clientNotes}
              onChange={(e) => setClientNotes(e.target.value)}
            />
          </div>

          {/* Action Row */}
          <div className="planner-actions">
            <a
              href={mailtoLink}
              className="planner-submit-btn magnetic"
              aria-label="Send project brief via email"
            >
              <Send size={16} aria-hidden="true" />
              <span>Send Project Brief</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="planner-copy-btn magnetic"
              title="Copy formatted brief to clipboard"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-lime" aria-hidden="true" />
                  <span>Brief Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  <span>Copy Brief</span>
                </>
              )}
            </button>
          </div>

          <div className="planner-helper">
            <span>Prefer webmail? </span>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${emailTo}&su=${emailSubject}&body=${encodeURIComponent(
                briefText
              )}`}
              target="_blank"
              rel="noreferrer"
              className="gmail-link"
            >
              Open directly in Gmail
            </a>
            <span> or use &apos;Copy Brief&apos;</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
