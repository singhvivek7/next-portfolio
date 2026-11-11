'use client';

import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Menu, X, Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getSoundEnabled, setSoundEnabled, playClickSound } from '@/lib/clickSound';

const NAV_LINKS = [
  { href: '#about', num: '01', label: 'Philosophy', mobileLabel: 'Philosophy & Craft' },
  { href: '#experience', num: '02', label: 'Timeline', mobileLabel: 'Experience Timeline' },
  { href: '#projects', num: '03', label: 'Projects', mobileLabel: 'Projects & Systems' },
  { href: '#skills', num: '04', label: 'Skills', mobileLabel: 'Skills & Technologies' },
  { href: '#contact', num: '05', label: 'Contact', mobileLabel: 'Initiate Conversation' },
] as const;

interface NavRowProps {
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  mobileMenuOpen: boolean;
  onLinkClick: () => void;
  onToggleSound: () => void;
  onToggleTheme: () => void;
  onToggleMobileMenu: () => void;
}

function NavRow({
  theme,
  soundEnabled,
  mobileMenuOpen,
  onLinkClick,
  onToggleSound,
  onToggleTheme,
  onToggleMobileMenu,
}: NavRowProps) {
  return (
    <>
      <a className="nav-brand magnetic" href="#home" onClick={onLinkClick}>
        <span className="brand-title">vivek</span>
        <span className="brand-dot">.</span>
        <span className="brand-pill">SYSTEMS</span>
      </a>

      <nav className="nav-desktop-links" aria-label="Main Navigation">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="nav-link-item magnetic" onClick={onLinkClick}>
            <span className="nav-num">{link.num}</span>
            <span>{link.label}</span>
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          data-sound-toggle="true"
          className={`sound-switch-btn magnetic ${soundEnabled ? 'sound-on' : 'sound-off'}`}
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute click sound' : 'Enable click sound'}
          title={soundEnabled ? 'Click sound: ON' : 'Click sound: OFF'}
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          {soundEnabled && <span className="sound-active-dot" aria-hidden="true" />}
        </button>

        <button
          type="button"
          className="theme-switch-btn magnetic"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <a href="#contact" className="nav-contact-cta magnetic" onClick={onLinkClick}>
          <span>Let&apos;s Talk</span>
          <ArrowUpRight size={14} />
        </a>

        <button
          type="button"
          className="mobile-nav-toggle"
          onClick={onToggleMobileMenu}
          aria-label="Toggle navigation drawer"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <style jsx>{`
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 0.2rem;
          font-size: 1.38rem;
          font-weight: 800;
          letter-spacing: -0.04em;
          color: var(--fg);
          text-decoration: none;
          flex-shrink: 0;
        }

        .brand-dot {
          color: var(--orange);
        }

        .brand-pill {
          margin-left: 0.4rem;
          font-family: var(--mono, monospace);
          font-size: 0.6rem;
          letter-spacing: 0.08em;
          padding: 0.14rem 0.42rem;
          background: rgba(255, 106, 0, 0.12);
          color: var(--orange);
          border: 1px solid rgba(255, 106, 0, 0.28);
          border-radius: 2px;
        }

        .nav-desktop-links {
          display: flex;
          align-items: center;
          gap: clamp(0.85rem, 1.8vw, 1.85rem);
          flex-shrink: 0;
        }

        .nav-link-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.84rem;
          color: var(--muted);
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .nav-num {
          font-family: var(--mono, monospace);
          font-size: 0.68rem;
          color: var(--orange);
        }

        .nav-link-item:hover {
          color: var(--fg);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        .theme-switch-btn,
        .sound-switch-btn {
          position: relative;
          width: 34px;
          height: 34px;
          border-radius: 2px;
          background: transparent;
          border: 1px solid var(--line-strong);
          color: var(--muted);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: color 0.2s ease, border-color 0.2s ease;
        }

        .sound-switch-btn.sound-on {
          color: var(--fg);
        }

        .sound-active-dot {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--orange);
        }

        .theme-switch-btn:hover,
        .sound-switch-btn:hover {
          color: var(--orange);
          border-color: var(--orange);
        }

        .nav-contact-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.42rem;
          font-family: var(--mono, monospace);
          font-size: 0.76rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          background: var(--panel-subtle);
          border: 1px solid var(--line-strong);
          color: var(--fg);
          padding: 0.42rem 0.9rem;
          border-radius: 2px;
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }

        .nav-contact-cta:hover {
          background: var(--orange);
          color: var(--orange-fg);
          border-color: var(--orange);
        }

        .mobile-nav-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--fg);
          cursor: pointer;
          padding: 0.25rem;
        }

        @media (max-width: 1080px) {
          .brand-pill {
            display: none;
          }
        }

        @media (max-width: 900px) {
          .nav-desktop-links,
          .nav-contact-cta {
            display: none;
          }

          .mobile-nav-toggle {
            display: block;
          }
        }
      `}</style>
    </>
  );
}

export function Navbar() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [soundEnabled, setSoundEnabledState] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [suppressHover, setSuppressHover] = useState(false);

  const dockRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLButtonElement | null>(null);
  const orbGradRef = useRef<SVGRadialGradientElement | null>(null);
  const orbDialRef = useRef<SVGGElement | null>(null);

  const isExpanded = isScrolled && ((isHovered && !suppressHover) || isPinned);

  useEffect(() => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    setTheme(isLight ? 'light' : 'dark');
    setSoundEnabledState(getSoundEnabled());
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const scrolled = y > 64;
      setIsScrolled(scrolled);
      if (orbDialRef.current && window.innerWidth > 768) {
        orbDialRef.current.style.transform = `rotate(${(y * 0.08).toFixed(2)}deg)`;
      }
      if (!scrolled) {
        setIsPinned(false);
        setSuppressHover(false);
        setIsHovered(false);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isPinned) return;

    const handleOutside = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setIsPinned(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPinned(false);
        setSuppressHover(true);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isPinned]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('vivek-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('vivek-theme', 'dark');
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabledState(next);
    setSoundEnabled(next);
    if (next) {
      playClickSound('toggle');
    }
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleLinkClick = () => {
    closeMobileMenu();
    if (isScrolled) {
      setIsPinned(false);
      setIsHovered(false);
      setSuppressHover(true);
    }
  };

  const handleOrbClick = () => {
    if (window.innerWidth <= 900) {
      setMobileMenuOpen((prev) => !prev);
      return;
    }

    if (isPinned) {
      setIsPinned(false);
      setSuppressHover(true);
    } else {
      setSuppressHover(false);
      setIsPinned(true);
    }
  };

  const handleOrbPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const orb = orbRef.current;
    if (!orb) return;
    const rect = orb.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    orb.style.setProperty('--orb-rx', `${(-ny * 8).toFixed(2)}deg`);
    orb.style.setProperty('--orb-ry', `${(nx * 8).toFixed(2)}deg`);
    if (orbGradRef.current) {
      orbGradRef.current.setAttribute('fx', `${(24 + nx * 10).toFixed(1)}%`);
      orbGradRef.current.setAttribute('fy', `${(64 + ny * 10).toFixed(1)}%`);
    }
  };

  const handleOrbPointerLeave = () => {
    const orb = orbRef.current;
    if (!orb) return;
    orb.style.setProperty('--orb-rx', '0deg');
    orb.style.setProperty('--orb-ry', '0deg');
    if (orbGradRef.current) {
      orbGradRef.current.setAttribute('fx', '24%');
      orbGradRef.current.setAttribute('fy', '64%');
    }
  };

  return (
    <>
      {/* Full Top Bar at Hero Top */}
      <header className={`navbar-top wrap ${isScrolled ? 'navbar-top-hidden' : ''}`}>
        <NavRow
          theme={theme}
          soundEnabled={soundEnabled}
          mobileMenuOpen={mobileMenuOpen}
          onLinkClick={handleLinkClick}
          onToggleSound={toggleSound}
          onToggleTheme={toggleTheme}
          onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
      </header>

      {/* Top-Right Corner 1/4th 3D Sphere Dock & Hover/Click Capsule (Visible when scrolled) */}
      <div
        ref={dockRef}
        className={`scrolled-nav-dock ${isScrolled ? 'dock-visible' : ''} ${isExpanded ? 'dock-expanded' : ''}`}
        onMouseLeave={() => {
          setIsHovered(false);
          setSuppressHover(false);
        }}
      >
        {/* Expanding Horizontal Glass Capsule sliding out from behind the corner sphere */}
        <div
          className="scrolled-capsule"
          aria-hidden={!isExpanded}
          onMouseEnter={() => {
            if (isScrolled) setIsHovered(true);
          }}
        >
          <NavRow
            theme={theme}
            soundEnabled={soundEnabled}
            mobileMenuOpen={mobileMenuOpen}
            onLinkClick={handleLinkClick}
            onToggleSound={toggleSound}
            onToggleTheme={toggleTheme}
            onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        </div>

        {/* Big Corner Quarter-Sphere Trigger (1/4th visible in top-right corner) */}
        <button
          ref={orbRef}
          type="button"
          className="nav-orb-btn"
          data-cursor={isPinned ? 'CLOSE' : 'MENU'}
          onMouseEnter={() => {
            if (isScrolled) setIsHovered(true);
          }}
          onClick={handleOrbClick}
          onPointerMove={handleOrbPointerMove}
          onPointerLeave={handleOrbPointerLeave}
          aria-expanded={isExpanded || mobileMenuOpen}
          aria-label={isExpanded ? 'Collapse navigation menu' : 'Open navigation menu'}
          title={isPinned ? 'Click to collapse menu' : 'Hover or click for menu'}
        >
          <svg className="orb-sphere-svg" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <radialGradient ref={orbGradRef} id="navOrbGrad" cx="50%" cy="50%" fx="24%" fy="64%" r="74%">
                <stop offset="0%" stopColor="#FFAF6E" />
                <stop offset="38%" stopColor="#FF6A00" />
                <stop offset="78%" stopColor="#DB4D00" />
                <stop offset="100%" stopColor="#A63300" />
              </radialGradient>
              <radialGradient id="navOrbRim" cx="50%" cy="50%" r="50%">
                <stop offset="78%" stopColor="rgba(255, 225, 200, 0)" />
                <stop offset="94%" stopColor="rgba(255, 215, 185, 0.28)" />
                <stop offset="100%" stopColor="rgba(255, 240, 225, 0.56)" />
              </radialGradient>
              <filter id="orbSpecBlur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>

            {/* Primary 3D Sphere Body */}
            <circle cx="100" cy="100" r="98" fill="url(#navOrbGrad)" />
            <circle cx="100" cy="100" r="98" fill="url(#navOrbRim)" />

            {/* Soft Sculpted Specular Arc on Visible Bottom-Left Surface */}
            <path
              d="M 20 112 A 82 82 0 0 0 88 180 A 74 74 0 0 1 20 112 Z"
              fill="rgba(255, 232, 210, 0.34)"
              filter="url(#orbSpecBlur)"
            />

            {/* Scroll-Synced Precision Chronometer Dial & Orbit Rings */}
            <g ref={orbDialRef} className="orb-dial-group">
              <circle
                cx="100"
                cy="100"
                r="86"
                fill="none"
                stroke="rgba(11, 11, 11, 0.28)"
                strokeWidth="2.4"
                strokeDasharray="1.5 7.5"
              />
              <circle
                cx="100"
                cy="100"
                r="72"
                fill="none"
                stroke="rgba(255, 255, 255, 0.28)"
                strokeWidth="0.9"
                strokeDasharray="38 18"
              />
            </g>

            {/* Crisp Outer Silhouette Rim */}
            <circle
              cx="100"
              cy="100"
              r="97.2"
              fill="none"
              stroke="rgba(255, 220, 192, 0.48)"
              strokeWidth="1.2"
            />
          </svg>

          {/* Menu / Close glyph positioned inside the visible bottom-left quadrant */}
          <span className="orb-core" aria-hidden="true">
            {isPinned ? (
              <X size={18} strokeWidth={2.4} />
            ) : (
              <span className="orb-bars">
                <span className="orb-bar orb-bar-long" />
                <span className="orb-bar orb-bar-short" />
              </span>
            )}
          </span>
        </button>
      </div>

      {/* Full-Screen Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-modal="true">
          <div className="drawer-header wrap">
            <a className="drawer-brand" href="#home" onClick={closeMobileMenu}>
              <span>vivek</span>
              <span className="drawer-brand-dot">.</span>
            </a>
            <div className="drawer-head-controls">
              <button
                type="button"
                data-sound-toggle="true"
                className={`drawer-icon-btn ${soundEnabled ? 'sound-on' : 'sound-off'}`}
                onClick={toggleSound}
                aria-label={soundEnabled ? 'Mute click sound' : 'Enable click sound'}
              >
                {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                {soundEnabled && <span className="drawer-sound-dot" aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="drawer-icon-btn"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button
                type="button"
                className="drawer-close-btn"
                onClick={closeMobileMenu}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <nav className="drawer-nav wrap">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="drawer-link" onClick={closeMobileMenu}>
                <span className="d-num">{link.num}</span>
                <span className="d-text">{link.mobileLabel}</span>
              </a>
            ))}
          </nav>

          <div className="drawer-footer wrap">
            <div className="drawer-socials">
              <a href={PORTFOLIO_DATA.identity.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={PORTFOLIO_DATA.identity.githubUrl} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={PORTFOLIO_DATA.identity.leetcodeUrl} target="_blank" rel="noreferrer">
                LeetCode ↗
              </a>
            </div>
            <span className="drawer-location">Bengaluru, India // 2026</span>
          </div>
        </div>
      )}

      <style jsx>{`
        /* Top Horizontal Header at Hero Top */
        .navbar-top {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          margin: 0 auto;
          height: 84px;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: clamp(0.75rem, 1.5vw, 1.5rem);
          background: transparent;
          border-bottom: 1px solid var(--line);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          opacity: 1;
          transform: translateY(0);
          transition:
            opacity 0.3s ease,
            transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .navbar-top.navbar-top-hidden {
          opacity: 0 !important;
          transform: translateY(-24px) !important;
          pointer-events: none;
        }

        /* Scrolled Dock Container (Corner Quarter-Sphere + Expanding Capsule) */
        .scrolled-nav-dock {
          position: fixed;
          top: 0;
          right: 0;
          z-index: 55;
          pointer-events: none;
        }

        /* Big Primary 3D Sphere with 1/4th Visible in Top-Right Corner */
        .nav-orb-btn {
          position: fixed;
          top: -100px;
          right: -100px;
          width: 200px;
          height: 200px;
          border-radius: 999px;
          border: none;
          padding: 0;
          background: transparent;
          cursor: pointer;
          z-index: 3;
          opacity: 0;
          pointer-events: none;
          transform-origin: center center;
          transform: scale(0.35) perspective(320px)
            rotateX(var(--orb-rx, 0deg)) rotateY(var(--orb-ry, 0deg));
          filter: drop-shadow(-6px 10px 26px rgba(255, 106, 0, 0.3))
            drop-shadow(-4px 8px 18px rgba(0, 0, 0, 0.42));
          transition:
            opacity 0.32s ease,
            transform 0.48s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.3s ease;
        }

        .scrolled-nav-dock.dock-visible .nav-orb-btn {
          opacity: 1;
          pointer-events: auto;
          transform: scale(1) perspective(320px)
            rotateX(var(--orb-rx, 0deg)) rotateY(var(--orb-ry, 0deg));
        }

        .scrolled-nav-dock.dock-visible .nav-orb-btn:hover {
          transform: scale(1.04) perspective(320px)
            rotateX(var(--orb-rx, 0deg)) rotateY(var(--orb-ry, 0deg));
          filter: brightness(1.04) drop-shadow(-8px 12px 32px rgba(255, 106, 0, 0.48))
            drop-shadow(-4px 8px 18px rgba(0, 0, 0, 0.48));
        }

        .orb-sphere-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          pointer-events: none;
        }

        .orb-dial-group {
          transform-origin: 100px 100px;
          transition: transform 0.12s linear;
        }

        .orb-core {
          position: absolute;
          left: 44px;
          bottom: 44px;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0b0b0b;
          z-index: 2;
          pointer-events: none;
        }

        .orb-bars {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 5.5px;
        }

        .orb-bar {
          display: block;
          height: 2px;
          background: #0b0b0b;
          border-radius: 2px;
          transition: width 0.25s ease;
        }

        .orb-bar-long {
          width: 19px;
        }

        .orb-bar-short {
          width: 12px;
        }

        .nav-orb-btn:hover .orb-bar-short {
          width: 19px;
        }

        /* Expanding Horizontal Glass Capsule emerging smoothly from behind the corner sphere */
        .scrolled-capsule {
          position: fixed;
          top: 14px;
          right: 18px;
          height: 58px;
          width: min(1160px, calc(100vw - 36px));
          padding: 0 92px 0 24px;
          border-radius: 999px;
          background: var(--header-bg);
          border: 1px solid var(--line-strong);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: var(--shadow-card);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: clamp(0.75rem, 1.5vw, 1.5rem);
          z-index: 2;
          opacity: 0;
          pointer-events: none;
          transform-origin: right center;
          transform: translateX(24px) scaleX(0.18);
          transition:
            opacity 0.28s ease,
            transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .scrolled-nav-dock.dock-expanded .scrolled-capsule {
          opacity: 1;
          pointer-events: auto;
          transform: translateX(0) scaleX(1);
        }

        /* Mobile Drawer */
        .mobile-nav-drawer {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: var(--bg);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem 0 3rem;
          animation: drawerIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--line);
        }

        .drawer-brand {
          display: flex;
          align-items: center;
          gap: 0.2rem;
          font-size: 1.38rem;
          font-weight: 800;
          letter-spacing: -0.04em;
          color: var(--fg);
          text-decoration: none;
        }

        .drawer-brand-dot {
          color: var(--orange);
        }

        .drawer-head-controls {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .drawer-icon-btn,
        .drawer-close-btn {
          position: relative;
          background: transparent;
          border: 1px solid var(--line-strong);
          color: var(--fg);
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 2px;
          cursor: pointer;
        }

        .drawer-icon-btn.sound-off {
          color: var(--muted);
        }

        .drawer-sound-dot {
          position: absolute;
          top: 4px;
          right: 4px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--orange);
        }

        .drawer-nav {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          margin: auto 0;
        }

        .drawer-link {
          display: flex;
          align-items: baseline;
          gap: 1.25rem;
          text-decoration: none;
          color: var(--fg);
        }

        .d-num {
          font-family: var(--mono, monospace);
          font-size: 0.95rem;
          color: var(--orange);
        }

        .d-text {
          font-size: clamp(1.6rem, 5vw, 2.4rem);
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .drawer-footer {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--line);
        }

        .drawer-socials {
          display: flex;
          gap: 1.5rem;
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          color: var(--orange);
        }

        .drawer-location {
          font-family: var(--mono, monospace);
          font-size: 0.72rem;
          color: var(--muted);
        }

        @media (max-width: 900px) {
          .scrolled-capsule {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .navbar-top {
            height: 74px;
          }

          .nav-orb-btn {
            top: -80px;
            right: -80px;
            width: 160px;
            height: 160px;
          }

          .orb-core {
            left: 34px;
            bottom: 34px;
            width: 28px;
            height: 28px;
          }

          .orb-dial-group,
          .mobile-nav-drawer {
            animation: none;
          }

          .navbar-top,
          .nav-orb-btn {
            transition: opacity 0.2s ease;
          }
        }

        @keyframes drawerIn {
          from {
            opacity: 0;
            transform: translateY(-16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
