'use client';

import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export function Navbar() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    setTheme(isLight ? 'light' : 'dark');
  }, []);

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

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="top wrap">
        <a className="logo magnetic" href="#home" onClick={closeMobileMenu}>
          vivek<b>.</b>
          <span className="logo-badge">ENGINEER</span>
        </a>

        {/* Availability pill visible on desktop */}
        <div className="nav-availability" title="Available for freelance & contract roles">
          <span className="nav-beacon" />
          <span>Available for contracts</span>
        </div>

        <nav className="top-nav" aria-label="Main Navigation">
          <a href="#services">Services</a>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-right">
          <a href="#contact" className="nav-cta-btn magnetic desktop-cta">
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button
            className="theme-toggle-btn magnetic"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer & Backdrop (Outside <header> to prevent transform context clipping) */}
      {mobileMenuOpen && (
        <div
          className="mobile-backdrop"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      <div
        className={`mobile-drawer ${mobileMenuOpen ? 'mobile-drawer-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-head">
          <div className="mobile-drawer-status">
            <span className="nav-beacon" />
            <span>Available for Q1/Q2 2026</span>
          </div>
        </div>

        <nav className="mobile-drawer-nav" aria-label="Mobile Navigation">
          <a href="#services" onClick={closeMobileMenu}>
            <span className="mobile-nav-num">01</span>
            <span>Services &amp; Consulting</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="#projects" onClick={closeMobileMenu}>
            <span className="mobile-nav-num">02</span>
            <span>Selected Work</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="#experience" onClick={closeMobileMenu}>
            <span className="mobile-nav-num">03</span>
            <span>Experience</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="#about" onClick={closeMobileMenu}>
            <span className="mobile-nav-num">04</span>
            <span>About</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="#contact" onClick={closeMobileMenu}>
            <span className="mobile-nav-num">05</span>
            <span>Get in Touch</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>

        <div className="mobile-drawer-foot">
          <a
            href="#contact"
            className="mobile-drawer-cta btn-primary"
            onClick={closeMobileMenu}
          >
            <span>Start a Project</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}

export default Navbar;
