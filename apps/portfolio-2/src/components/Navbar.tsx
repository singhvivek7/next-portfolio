'use client';

import { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function Navbar() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    setTheme(isLight ? 'light' : 'dark');
  }, []);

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

  return (
    <header className="top wrap">
      <a className="logo magnetic" href="#home">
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
        <a href="#contact" className="nav-cta-btn magnetic">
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
      </div>
    </header>
  );
}

export default Navbar;
