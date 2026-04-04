import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  const tracks = [
    {
      id: "software",
      title: "Software Engineering",
      description: "Build robust web, mobile, and backend applications using modern tools and frameworks.",
      color: "var(--google-blue)",
      icon: "</>"
    },
    {
      id: "cloud",
      title: "Cloud & Infrastructure",
      description: "Learn how to deploy, scale, and manage applications on Google Cloud Platform.",
      color: "var(--google-green)",
      icon: "☁️"
    },
    {
      id: "data",
      title: "Data & AI",
      description: "Explore machine learning, data science, and AI technologies to solve real-world problems.",
      color: "var(--primary-yellow)",
      icon: "🧠"
    },
    {
      id: "design",
      title: "UI/UX Design",
      description: "Craft beautiful and user-centric interfaces that deliver amazing experiences.",
      color: "var(--google-red)",
      icon: "✨"
    }
  ];

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={`${styles.hero} container`}>
        <div className="animate-slide-down">
          <div className={styles.heroBadge}>Welcome to GDGOC LASU</div>
          <h1 className={styles.heroTitle}>
            Empowering Next-Gen Innovators
          </h1>
          <p className={styles.heroSubtitle}>
            Join the largest community of tech enthusiasts, developers, and designers at Lagos State University. Learn, connect, and build together.
          </p>
          <div className={styles.heroActions}>
            <Link href="#join" className="btn-primary">Become a Member</Link>
            <Link href="#events" className="btn-secondary">Upcoming Events</Link>
          </div>
        </div>
      </section>

      {/* Ticker Tape */}
      <div className={styles.tickerWrapper}>
        <div className={styles.tickerContent}>
          {Array(10).fill("LEARN • CONNECT • GROW • ").join("")}
        </div>
      </div>

      /* Highlights / Tracks Section */
      <section id="tracks" className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Focus Areas</h2>
          <p className={styles.sectionSubtitle}>Discover your passion across our diverse technical tracks.</p>
        </div>
        
        <div className={styles.trackGrid}>
          {tracks.map((track) => (
            <div 
              key={track.id} 
              className={styles.trackCard}
              style={{ '--track-color': track.color } as React.CSSProperties}
            >
              <div className={styles.trackIcon}>{track.icon}</div>
              <h3 className={styles.trackTitle}>{track.title}</h3>
              <p className={styles.trackDesc}>{track.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Join Us Section */}
      <section id="why-join" className={styles.whyJoinSection}>
        <div className="container">
          <div className={styles.whyJoinGrid}>
            <div className={styles.whyJoinContent}>
              <h2 className={styles.sectionTitle}>Why Join Us?</h2>
              <ul className={styles.benefitsList}>
                <li>
                  <strong style={{color: 'var(--google-blue)'}}>Hands-on Workshops</strong>
                  <p>Learn directly through project-building and practical expert-led sessions.</p>
                </li>
                <li>
                  <strong style={{color: 'var(--primary-yellow)'}}>Networking Opportunities</strong>
                  <p>Connect with industry leaders, alumni, and peers to grow your network.</p>
                </li>
                <li>
                  <strong style={{color: 'var(--google-green)'}}>Mentorship</strong>
                  <p>Get guided by experienced seniors and professionals in your field.</p>
                </li>
              </ul>
            </div>
            <div className={styles.whyJoinVisual}>
              {/* Abstract graphical element representing community */}
              <div className={styles.abstractShape}>
                <div className={`${styles.circle} ${styles.circleBlue}`}></div>
                <div className={`${styles.circle} ${styles.circleRed}`}></div>
                <div className={`${styles.circle} ${styles.circleYellow}`}></div>
                <div className={`${styles.circle} ${styles.circleGreen}`}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`container ${styles.finalCta}`}>
        <h2 className={styles.ctaTitle}>Ready to accelerate your career?</h2>
        <p className={styles.ctaDesc}>Join us today and be part of an amazing community.</p>
        <button className="btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 3rem' }}>Join the Community</button>
      </section>
    </main>
  );
}
