'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#tracks', label: 'Tracks' },
    { href: '#events', label: 'Events' },
    { href: '#team', label: 'Team' },
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoMark}>
            <span className={styles.logoDot} style={{ background: 'var(--google-blue)' }} />
            <span className={styles.logoDot} style={{ background: 'var(--google-red)' }} />
            <span className={styles.logoDot} style={{ background: 'var(--google-yellow)' }} />
            <span className={styles.logoDot} style={{ background: 'var(--google-green)' }} />
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoMain}>GDGOC</span>
            <span className={styles.logoSub}>LASU</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className={styles.navLinks}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA + Hamburger */}
        <div className={styles.navActions}>
          <a href="#join" className={`btn-primary ${styles.joinBtn}`}>
            Join Us
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <a href="#join" className={`btn-primary ${styles.mobileCta}`} onClick={() => setMenuOpen(false)}>
          Join Us →
        </a>
      </div>
    </nav>
  );
}
