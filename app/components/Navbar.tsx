'use client';

import Link from 'next/link';
import Image from 'next/image';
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
    { href: '/', label: 'Home' },
    { href: '/#tracks', label: 'Tracks' },
    { href: '/#events', label: 'Events' },
    { href: '/team', label: 'Team' },
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <Image
            src="/GDGLogo.png"
            alt="GDGOC LASU Logo"
            width={280}
            height={50}
            className={styles.logoImage}
            style={{ width: 'auto', height: '36px', objectFit: 'contain' }}
            priority
          />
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
          <a
            href="https://gdg.community.dev/gdg-on-campus-lagos-state-university-ojo-nigeria/"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-primary ${styles.joinBtn}`}
          >
            Join Us
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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
        <a
          href="https://gdg.community.dev/gdg-on-campus-lagos-state-university-ojo-nigeria/"
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-primary ${styles.mobileCta}`}
          onClick={() => setMenuOpen(false)}
        >
          Join Us →
        </a>
      </div>
    </nav>
  );
}
