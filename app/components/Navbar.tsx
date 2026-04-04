import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.bracket}>&lt;</span>
          <span className={styles.title}>GDGOC</span>
          <span className={styles.subtitle}>LASU</span>
          <span className={styles.bracket}>/&gt;</span>
        </Link>
        
        <div className={styles.navLinks}>
          <Link href="#home" className={styles.link}>Home</Link>
          <Link href="#tracks" className={styles.link}>Tracks</Link>
          <Link href="#events" className={styles.link}>Events</Link>
          <Link href="#team" className={styles.link}>Team</Link>
        </div>

        <div className={styles.navActions}>
          <a href="#" className="btn-primary">Join Us</a>
        </div>
      </div>
    </nav>
  );
}
