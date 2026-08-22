'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from './page.module.css';

// SVG Placeholder for missing photos
const AvatarPlaceholder = () => (
  <svg
    className={styles.placeholderAvatar}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

interface TeamMember {
  name: string;
  role: string;
  color: string;
  glowColor: string;
  category: string;
  image?: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

const teamMembers: TeamMember[] = [
  {
    name: 'Oluwatimilehin Alarape',
    role: 'GDG Campus Lead',
    color: 'var(--google-blue)',
    glowColor: 'rgba(66, 133, 244, 0.22)',
    category: 'leads',
    image: '/GDG LASU CORE TEAM Pictures/Oluwatimilehin Alarape- GDG Campus Lead.jpeg',
    socials: { linkedin: '#' }
  },
  {
    name: 'Oluwasegun Ojo',
    role: 'GDG Co-Lead (Ojo)',
    color: 'var(--google-green)',
    glowColor: 'rgba(52, 168, 83, 0.22)',
    category: 'leads',
    image: '/GDG LASU CORE TEAM Pictures/Oluwasegun Ojo - GDG LASU Co Lead Ojo.jpg',
    socials: { linkedin: '#' }
  },
  {
    name: 'Abdulmuiz Najeemdeen',
    role: 'GDG Co-Lead (Epe)',
    color: 'var(--google-red)',
    glowColor: 'rgba(234, 67, 53, 0.22)',
    category: 'leads',
    image: '/GDG LASU CORE TEAM Pictures/Abdulmuiz Najeemdeen GDG-LASU CoLead Epe Campus.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/abdulmuiz-najeemdeen-b88368329',
      twitter: 'https://x.com/Monarch_HQ'
    }
  },
  {
    name: 'Akinwale Olamitunji',
    role: 'Campus Co-Lead (Ikeja)',
    color: 'var(--google-blue)',
    glowColor: 'rgba(66, 133, 244, 0.22)',
    category: 'leads',
    image: '/GDG LASU CORE TEAM Pictures/Akinwale Olamitunji Programs Team.jpg',
    socials: {
      linkedin: 'https://ng.linkedin.com/in/olamitunji-akinwale-95b75938b'
    }
  },
  {
    name: 'Ajasa Shamsudeen',
    role: 'Technical Team Lead',
    color: 'var(--google-yellow)',
    glowColor: 'rgba(251, 188, 5, 0.22)',
    category: 'technical',
    image: '/GDG LASU CORE TEAM Pictures/Ajasa Shamsudeen - Technical team_.jpg',
    socials: { linkedin: '#' }
  },
  {
    name: 'Hasbiyallah Oyebo',
    role: 'Technical Team Co-Lead',
    color: 'var(--google-blue)',
    glowColor: 'rgba(66, 133, 244, 0.22)',
    category: 'technical',
    image: '/GDG LASU CORE TEAM Pictures/Hasbiyallah Oyebo - Technical Team.jpg',
    socials: {
      linkedin: 'https://ng.linkedin.com/in/hasbiyallahoyebo',
      twitter: 'https://x.com/hasbiy_o'
    }
  },
  {
    name: 'Sossa Moses',
    role: 'Technical Team',
    color: 'var(--google-green)',
    glowColor: 'rgba(52, 168, 83, 0.22)',
    category: 'technical',
    image: '/GDG LASU CORE TEAM Pictures/Sossa Moses GDG LASU Technical Team.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/sossa-moses-059157345',
      twitter: 'https://x.com/sossa_da_dev'
    }
  },
  {
    name: 'Amisu Abdulsemiu Omotoyosi',
    role: 'Technical Team',
    color: 'var(--google-yellow)',
    glowColor: 'rgba(251, 188, 5, 0.22)',
    category: 'technical',
    image: '/GDG LASU CORE TEAM Pictures/Amisu Abdulsemiu Omotoyosi- Technical team.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/amisuabdul',
      twitter: 'https://x.com/amisuabdul'
    }
  },
  {
    name: 'Oladosu Abayomi',
    role: 'Technical Team',
    color: 'var(--google-red)',
    glowColor: 'rgba(234, 67, 53, 0.22)',
    category: 'technical',
    image: '/GDG LASU CORE TEAM Pictures/Oladosu Abayomi - GDG Technical Team.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/oladosuabayomi',
      twitter: 'https://x.com/abayomi_oladosu'
    }
  },
  {
    name: 'Bibiresanmi David',
    role: 'Technical Team',
    color: 'var(--google-blue)',
    glowColor: 'rgba(66, 133, 244, 0.22)',
    category: 'technical',
    image: '/GDG LASU CORE TEAM Pictures/Bibiresanmi David.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/david-bibiresanmi-b7a6a4249',
      twitter: 'https://x.com/bibiresanmi_'
    }
  },
  {
    name: 'Amuro Ayomiposi Daniel',
    role: 'Design Team Lead',
    color: 'var(--google-blue)',
    glowColor: 'rgba(66, 133, 244, 0.22)',
    category: 'design',
    image: '/GDG LASU CORE TEAM Pictures/Amuro Ayomiposi Daniel - GDG LASU CORE DESIGN TEAM.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/ayomiposi-amuro-315776368',
      twitter: 'https://x.com/Artista08_'
    }
  },
  {
    name: 'Olujide Adediran Issachar',
    role: 'Design Team Co-Lead',
    color: 'var(--google-green)',
    glowColor: 'rgba(52, 168, 83, 0.22)',
    category: 'design',
    image: '/GDG LASU CORE TEAM Pictures/OLUJIDE ADEDIRAN ISSACHAR.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/adediran-olujide',
      twitter: 'https://x.com/adediran_olujide'
    }
  },
  {
    name: 'Abimbola Daniel',
    role: 'Design Team',
    color: 'var(--google-green)',
    glowColor: 'rgba(52, 168, 83, 0.22)',
    category: 'design',
    image: '/GDG LASU CORE TEAM Pictures/Abimbola Daniel-GDG LASU Design Team.jpg',
    socials: { linkedin: '#' }
  },
  {
    name: 'Joseph Bassey',
    role: 'Design Team',
    color: 'var(--google-yellow)',
    glowColor: 'rgba(251, 188, 5, 0.22)',
    category: 'design',
    image: '/GDG LASU CORE TEAM Pictures/Joseph Bassey - Design Team',
    socials: { linkedin: '#' }
  },
  {
    name: 'Onadokun Oluwafemi',
    role: 'Programs Team Lead',
    color: 'var(--google-yellow)',
    glowColor: 'rgba(251, 188, 5, 0.22)',
    category: 'programs',
    image: '/GDG LASU CORE TEAM Pictures/Onadokun Oluwafemi - Programs Team.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/oluwafemionadokun',
      twitter: 'https://x.com/Oluwafemi166'
    }
  },
  {
    name: 'Aliu Raheemah Oyindamola',
    role: 'Programs Team Co-Lead',
    color: 'var(--google-blue)',
    glowColor: 'rgba(66, 133, 244, 0.22)',
    category: 'programs',
    socials: {
      linkedin: 'https://www.linkedin.com/in/raheemah-aliu-63183a355',
      twitter: 'https://x.com/Rae_codes'
    }
  },
  {
    name: 'Abubakar Kolapo Bello',
    role: 'Programs Team',
    color: 'var(--google-red)',
    glowColor: 'rgba(234, 67, 53, 0.22)',
    category: 'programs',
    image: '/GDG LASU CORE TEAM Pictures/Abubakar kolapo bello - Programs team.jpg',
    socials: { linkedin: '#' }
  },
  {
    name: 'Adedeji Esther Ebunoluwa',
    role: 'Programs Team',
    color: 'var(--google-green)',
    glowColor: 'rgba(52, 168, 83, 0.22)',
    category: 'programs',
    image: '/GDG LASU CORE TEAM Pictures/Adedeji Esther Ebunoluwa - Programs Team_.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/esther-adedeji-15a470213',
      twitter: 'https://x.com/Estelle_OO7'
    }
  },
  {
    name: 'Obadimeji Oluwakorede',
    role: 'Community Management Lead',
    color: 'var(--google-green)',
    glowColor: 'rgba(52, 168, 83, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/Obadimeji Oluwakorede outreach and membership_.webp',
    socials: {
      linkedin: 'https://www.linkedin.com/in/obadimeji',
      twitter: 'https://x.com/creative_Korede'
    }
  },
  {
    name: 'Faisal Odunuga',
    role: 'Community Management Co-Lead',
    color: 'var(--google-blue)',
    glowColor: 'rgba(66, 133, 244, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/Faisal Odunuga - Membership & Outreach Team.jpeg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/faisal-odunuga',
      twitter: 'https://x.com/faisalodunuga'
    }
  },
  {
    name: 'Adeboye Adetayo',
    role: 'Community Management Team',
    color: 'var(--google-red)',
    glowColor: 'rgba(234, 67, 53, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/ADEBOYE ADETAYO - Membership and outreach Team.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/adeboyeadetayo',
      twitter: 'https://x.com/AdeboyeAdetayo'
    }
  },
  {
    name: 'Oduale Samson',
    role: 'Content Team Lead',
    color: 'var(--google-red)',
    glowColor: 'rgba(234, 67, 53, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/Oduale Samson Content creation team.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/oduale-solomon-188015304',
      twitter: 'https://x.com/OdualeS22142'
    }
  },
  {
    name: 'Alase Al-Ameer Olatunbosun',
    role: 'Content Team',
    color: 'var(--google-yellow)',
    glowColor: 'rgba(251, 188, 5, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/Alase Al-Ameer olatunbosun - content team member.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/olatunbosunweb3',
      twitter: 'https://x.com/Defibns'
    }
  },
  {
    name: 'Idoko Abdulmalik Chinonso',
    role: 'Mentorship Team Lead',
    color: 'var(--google-yellow)',
    glowColor: 'rgba(251, 188, 5, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/Idoko Abdulmalik Chinonso Mentorship Team GDG LASU.jpeg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/nonsodev',
      twitter: 'https://x.com/nonsodev'
    }
  },
  {
    name: 'Omilabu Wuraola',
    role: 'Mentorship Team',
    color: 'var(--google-red)',
    glowColor: 'rgba(234, 67, 53, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/Omilabu Wuraola - Mentorship Team.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/omilabu-wuraola',
      twitter: 'https://x.com/wur38094'
    }
  },
  {
    name: 'Aiyevbekpen Divine Otasowie',
    role: 'Mentorship Team',
    color: 'var(--google-green)',
    glowColor: 'rgba(52, 168, 83, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/AIYEVBEKPEN DIVINE OTASOWIE Mentorship Team.jpg',
    socials: {
      linkedin: 'https://www.linkedin.com/in/aiyevbekpen-divine-4a892828b',
      twitter: 'https://x.com/bobby546'
    }
  },
  {
    name: 'Adamson Favour Ikeoluwa',
    role: 'Mentorship Team',
    color: 'var(--google-blue)',
    glowColor: 'rgba(66, 133, 244, 0.22)',
    category: 'outreach',
    image: '/GDG LASU CORE TEAM Pictures/ADAMSON FAVOUR IKEOLUWA - Mentorship Team GDG LASU.jpg',
    socials: { linkedin: '#' }
  }
];

export default function TeamPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredMembers = activeCategory === 'all'
    ? teamMembers
    : teamMembers.filter(m => m.category === activeCategory);

  const categories = [
    { id: 'all', label: 'All Minds' },
    { id: 'leads', label: 'Leads' },
    { id: 'technical', label: 'Technical' },
    { id: 'design', label: 'Design' },
    { id: 'programs', label: 'Programs & Events' },
    { id: 'outreach', label: 'Community & Mentorship' },
  ];

  return (
    <main className={styles.main}>
      <Navbar />

      <section className={`${styles.teamSection} section-cream`}>
        {/* Interactive Background Glows */}
        <div className={styles.blobBlueLight} aria-hidden="true" />
        <div className={styles.blobGreenLight} aria-hidden="true" />
        <div className={styles.blobYellowLight} aria-hidden="true" />

        <div className="container">
          <div className={styles.heroHeader}>
            <p className={styles.heroEyebrow}>Our Team</p>
            <h1 className={styles.heroTitle}>The minds behind the magic</h1>
            <p className={styles.heroSubtitle}>
              Meet the dedicated organizers and community leaders who work behind the scenes to bring you the best events, workshops, and opportunities.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className={styles.filterContainer}>
            {categories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`${styles.filterTab} ${activeCategory === tab.id ? styles.activeTab : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.teamGrid}>
            {filteredMembers.map((member, i) => (
              <div
                key={member.name}
                className={styles.teamCard}
                style={{
                  '--card-accent': member.color,
                  '--accent-glow': member.glowColor,
                  animationDelay: `${(i % 8) * 0.08}s`
                } as React.CSSProperties}
              >
                <div className={styles.cardImageWrapper}>
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className={styles.cardImage}
                    />
                  ) : (
                    <AvatarPlaceholder />
                  )}
                </div>

                <div className={styles.cardContent}>
                  <h3 className={styles.cardName}>{member.name}</h3>
                  <p className={styles.cardRole} style={{ color: member.color }}>{member.role}</p>

                  <div className={styles.socialLinks}>
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin} className={styles.socialLink} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>
                        </svg>
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a href={member.socials.twitter} className={styles.socialLink} aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                        </svg>
                      </a>
                    )}
                    {member.socials.github && (
                      <a href={member.socials.github} className={styles.socialLink} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
