import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.brand}>
          <h2 className={styles.logo}>
            GDGOC <span style={{ color: 'var(--primary-yellow)' }}>LASU</span>
          </h2>
          <p className={styles.description}>
            Empowering next-generation developers and innovators at Lagos State University.
          </p>
        </div>
        
        <div className={styles.links}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="#tracks">Tracks</Link></li>
            <li><Link href="#events">Events</Link></li>
            <li><Link href="#team">Team</Link></li>
          </ul>
        </div>
        
        <div className={styles.social}>
          <h3>Connect</h3>
          <ul>
            <li><a href="#" target="_blank" rel="noopener noreferrer">Twitter (X)</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomContent}`}>
          <p>&copy; {currentYear} Google Developer Groups On Campus LASU. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
