'use client';

import { useState, useEffect } from 'react';
import ScrollReveal from './components/ScrollReveal';
import AnimatedCounter from './components/AnimatedCounter';
import styles from './page.module.css';
import { GraduationCap, Rocket, Users, Trophy } from 'lucide-react';



/* ─── Word-slide-up hero text ─── */
function AnimatedHeroTitle({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <h1 className={styles.heroTitle} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className={styles.wordWrapper}>
          <span
            className={styles.word}
            style={{ animationDelay: `${0.15 + i * 0.12}s` }}
          >
            {word}
          </span>
        </span>
      ))}
    </h1>
  );
}

/* ─── Infinite Marquee ─── */
function Marquee({ items }: { items: string[] }) {
  const content = [...items, ...items]; // duplicate for seamless loop
  return (
    <div className={styles.marqueeWrapper}>
      <div className={styles.marqueeTrack}>
        {content.map((item, i) => (
          <span key={i} className={styles.marqueeItem}>
            {item}
            <span className={styles.marqueeDot} aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Track data ─── */
const tracks = [
  {
    id: 'software',
    title: 'Software Development & Engineering',
    description:
      'Master full-stack web development, mobile apps, system design, and competitive programming.',
    color: 'var(--google-blue)',
    bgColor: '#4285F4',
    tags: ['Full-stack web', 'Mobile apps', 'System architecture', 'DSA'],
    specialists: [
      'Frontend Web Development Specialist',
      'Backend Systems Specialist',
      'Mobile Development Specialist',
      'Data Structures & Algorithms Specialist',
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'cloud',
    title: 'Infrastructure & Security',
    description:
      'Build secure, scalable cloud infrastructure and explore blockchain technology on GCP & AWS.',
    color: 'var(--google-red)',
    bgColor: '#EA4335',
    tags: ['GCP & AWS', 'DevOps & CI/CD', 'Cybersecurity', 'Blockchain & dApps'],
    specialists: [
      'Cloud Computing Specialist',
      'Cybersecurity Specialist',
      'Web3 & Blockchain Specialist',
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    id: 'data',
    title: 'Data & AI',
    description:
      'Explore machine learning, data science, and AI technologies to solve real-world problems.',
    color: 'var(--google-yellow)',
    bgColor: '#FBBC05',
    tags: ['Machine Learning', 'Data Science', 'Python', 'TensorFlow'],
    specialists: [
      'Machine Learning Engineer',
      'Data Analyst Specialist',
      'AI Research Specialist',
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" /><path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    id: 'design',
    title: 'Design & Management',
    description:
      'Craft beautiful user experiences and lead projects using agile methodologies.',
    color: 'var(--google-green)',
    bgColor: '#34A853',
    tags: ['UI/UX Design', 'Figma', 'Product Management', 'Agile'],
    specialists: [
      'UI/UX Design Specialist',
      'Product Manager',
      'Project Lead Specialist',
    ],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  },
];

/* ─── Benefits data ─── */
const benefits = [
  {
    color: 'var(--google-blue)',
    icon: <GraduationCap size={24} />,
    title: 'Learn & Grow',
    desc: 'Access to workshops, resources, and mentorship from industry professionals.',
  },
  {
    color: 'var(--google-green)',
    icon: <Rocket size={24} />,
    title: 'Build Projects',
    desc: 'Hands-on experience with real-world projects and cutting-edge technologies.',
  },
  {
    color: 'var(--google-yellow)',
    icon: <Users size={24} />,
    title: 'Network',
    desc: 'Connect with industry professionals, alumni, and passionate peers.',
  },
  {
    color: 'var(--google-red)',
    icon: <Trophy size={24} />,
    title: 'Get Recognized',
    desc: 'Earn certificates, showcase achievements, and build your portfolio.',
  },
];

/* ─── Stats ─── */
const stats = [
  { label: 'Active Members', value: 500, suffix: '+' },
  { label: 'Events Hosted', value: 30, suffix: '+' },
  { label: 'Learning Tracks', value: 4, suffix: '' },
  { label: 'Projects Built', value: 20, suffix: '+' },
];

/* ─── Marquee items ─── */
const marqueeItems = [
  'LEARN', 'CONNECT', 'GROW', 'BUILD', 'INNOVATE', 'DESIGN', 'SHIP',
];

const heroImages = [
  '/HeroBg.jpg',
  '/HeroBg1.jpg',
  '/HeroBg2.jpg',
  '/HeroBg3.jpg',
  '/HeroBg4.jpg',
  '/HeroBg5.jpg',
  '/HeroBg6.jpg',
  '/HeroBg7.jpg',
];

/* ════════════════════════════════════════
   MAIN PAGE
   ════════════════════════════════════════ */
export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className={styles.main}>

      {/* ── HERO ── */}
      <section id="home" className={`${styles.hero} section-cream`}>
        <div className={`container ${styles.heroGrid}`}>
          {/* Center content */}
          <div className={styles.heroCenter}>

            {/* 3 large colored dots (gdgbabcock style) */}
            <div className={styles.heroDotsRow} aria-hidden="true">
              <span className={styles.heroDot} style={{ background: 'var(--google-blue)' }} />
              <span className={styles.heroDot} style={{ background: 'var(--google-red)' }} />
              <span className={styles.heroDot} style={{ background: 'var(--google-green)' }} />
            </div>

            {/* Word-reveal headline */}
            <AnimatedHeroTitle text="Your tech journey starts here" />

            <p className={styles.heroSubtitle}>
              Collaborate with designers, developers, and innovators shaping
              the future of tech at Lagos State University.
            </p>

            <div className={styles.heroActions}>
              <a href="/register" className="btn-primary">
                Register for Bootcamp
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#tracks" className="btn-outline">
                Explore Tracks
              </a>
            </div>

            {/* Social proof strip */}
            <div className={styles.heroSocialProof}>
              <div className={styles.avatarStack} aria-hidden="true">
                {['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#8B4EFF'].map((c, i) => (
                  <span key={i} className={styles.avatar} style={{ background: c, zIndex: 5 - i }} />
                ))}
              </div>
              <p>
                <strong>500+ members</strong> already building the future
              </p>
            </div>
          </div>

          {/* Right visual content */}
          <div className={styles.heroVisual}>
            <div className={styles.imageWrapper}>
              <div className={styles.imageBgDecor} />
              {heroImages.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={`GDGOC LASU community ${index + 1}`}
                  className={`${styles.heroImage} ${index === currentImageIndex ? styles.activeImage : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className={`${styles.statsSection} section-dark`}>
        <div className={`container ${styles.statsGrid}`}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.statItem}>
              <div className={styles.statNumber}>
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  duration={1800}
                />
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className={styles.marqueeSection}>
        <Marquee items={marqueeItems} />
      </div>

      {/* ── WHY JOIN ── */}
      <section id="why-join" className={`${styles.whySection} section-dark`}>
        <div className="container">
          <ScrollReveal>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionEyebrow}>Why GDGOC LASU?</p>
              <h2 className={`${styles.sectionTitle} heading-font`}>
                Because tech is better<br />when we build it together
              </h2>
            </div>
          </ScrollReveal>

          <div className={styles.benefitsGrid}>
            {benefits.map((b, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div
                  className={styles.benefitCard}
                  style={{ '--card-accent': b.color } as React.CSSProperties}
                >
                  <div className={styles.benefitIcon}>{b.icon}</div>
                  <h3 className={styles.benefitTitle}>{b.title}</h3>
                  <p className={styles.benefitDesc}>{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRACKS ── */}
      <section id="tracks" className={`${styles.tracksSection} section-cream`}>
        <div className="container">
          <ScrollReveal>
            <div className={styles.sectionHeader}>
              <p className={`${styles.sectionEyebrow} ${styles.eyebrowDark}`}>Learning Pathways</p>
              <h2 className={`${styles.sectionTitle} ${styles.titleDark} heading-font`}>
                Choose Your Path — Our 4 Tracks
              </h2>
              <p className={`${styles.sectionSubtitle} ${styles.subtitleDark}`}>
                Streamlined structure for focused, high-quality learning experiences
              </p>
            </div>
          </ScrollReveal>

          <div className={styles.tracksGrid}>
            {tracks.map((track, i) => (
              <ScrollReveal key={track.id} delay={i * 80}>
                <div
                  className={styles.trackCard}
                  style={{ '--track-color': track.color, '--track-bg': track.bgColor } as React.CSSProperties}
                >
                  {/* Card header */}
                  <div className={styles.trackHeader}>
                    <div className={styles.trackIconBox}>
                      {track.icon}
                    </div>
                    <h3 className={styles.trackTitle}>{track.title}</h3>
                  </div>

                  {/* Description */}
                  <p className={styles.trackDesc}>{track.description}</p>

                  {/* Tags */}
                  <div className={styles.trackTags}>
                    {track.tags.map((tag) => (
                      <span key={tag} className={styles.trackTag}>{tag}</span>
                    ))}
                  </div>

                  {/* Specialists */}
                  <div className={styles.trackSpecialists}>
                    <p className={styles.specialistsLabel}>SPECIALIST AREAS</p>
                    <ul>
                      {track.specialists.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS TEASER ── */}
      <section id="events" className={`${styles.eventsSection} section-dark`}>
        <div className="container">
          <ScrollReveal>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionEyebrow}>Bootcamp 2026</p>
              <h2 className={`${styles.sectionTitle} heading-font`}>One Intensive Program. Four Career Tracks.</h2>
              <p className={styles.sectionSubtitle}>
                A focused learning sprint for LASU students ready to build practical projects,
                collaborate in teams, and get mentorship from the GDGOC LASU community.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className={styles.bootcampPanel}>
              <div className={styles.bootcampGlowBlue} aria-hidden="true" />
              <div className={styles.bootcampGlowGreen} aria-hidden="true" />

              <div className={styles.bootcampSummary}>
                <p className={styles.bootcampLabel}>Flagship Program</p>
                <h3 className={styles.bootcampTitle}>GDGOC LASU Career Bootcamp</h3>
                <p className={styles.bootcampText}>
                  Learn in cohorts, ship a real mini-project, and finish with a strong portfolio-ready
                  outcome. Perfect for beginners and intermediate learners who want direction.
                </p>

                <div className={styles.bootcampMetaGrid}>
                  <div className={styles.bootcampMetaItem}>
                    <span>Duration</span>
                    <strong>4 Weeks</strong>
                  </div>
                  <div className={styles.bootcampMetaItem}>
                    <span>Format</span>
                    <strong>Hybrid</strong>
                  </div>
                  <div className={styles.bootcampMetaItem}>
                    <span>Venue</span>
                    <strong>LASU Campuses</strong>
                  </div>
                  <div className={styles.bootcampMetaItem}>
                    <span>Seats</span>
                    <strong>Limited Intake</strong>
                  </div>
                </div>
              </div>

              <div className={styles.bootcampDetails}>
                <div className={styles.bootcampDateBlock}>
                  <p className={styles.bootcampDateEyebrow}>Applications Open</p>
                  <p className={styles.bootcampDateMain}>Now</p>
                  <p className={styles.bootcampDateNote}>Priority review for early registrants</p>
                </div>

                <ul className={styles.bootcampList}>
                  <li>Weekly mentor-led sessions and accountability check-ins.</li>
                  <li>Hands-on tasks across Software, Cloud, AI, and Design tracks.</li>
                  <li>Final demo day with project showcase and feedback.</li>
                </ul>

                <a href="/register" className="btn-primary-cream">
                  Secure Your Bootcamp Spot
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="join" className={`${styles.ctaSection} section-cream`}>
        <div className="container">
          <ScrollReveal>
            <div className={styles.ctaCard}>
              {/* Decorative elements */}
              <div className={styles.ctaDecorLeft} aria-hidden="true" />
              <div className={styles.ctaDecorRight} aria-hidden="true" />

              <div className={styles.ctaContent}>
                <h2 className={`${styles.ctaTitle} heading-font`}>
                  Are you ready to start<br />your journey?
                </h2>
                <p className={styles.ctaDesc}>
                  Join hundreds of students learning, building, and growing with GDGOC LASU.
                </p>
                <a
                  href="https://gdg.community.dev/gdg-on-campus-lagos-state-university-ojo-nigeria/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Join The Community
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <p className={styles.ctaNote}>
                  Be sure to join our official Google Developer Groups platform page for event updates and member perks ✦
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </main>
  );
}
