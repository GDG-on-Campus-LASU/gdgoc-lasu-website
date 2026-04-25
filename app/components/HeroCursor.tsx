'use client';

import { useEffect, useRef, useState } from 'react';
import styles from '../page.module.css';

export default function HeroCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return;

    let raf = 0;

    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!cursorRef.current) return;
        const rect = hero.getBoundingClientRect();
        cursorRef.current.style.transform =
          `translate(${e.clientX - rect.left}px, ${e.clientY - rect.top}px)`;
        cursorRef.current.style.opacity = '1';
      });
    };

    const leave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
    };

    const down = () => setDragging(true);
    const up   = () => setDragging(false);

    hero.addEventListener('mousemove', move);
    hero.addEventListener('mouseleave', leave);
    hero.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    return () => {
      hero.removeEventListener('mousemove', move);
      hero.removeEventListener('mouseleave', leave);
      hero.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={cursorRef} className={`${styles.heroCursor} ${dragging ? styles.heroCursorGrab : ''}`} aria-hidden="true">
      {/* Figma-style arrow cursor */}
      {!dragging ? (
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
          <path
            d="M1 1L1 16L5 12L7.5 18.5L10.5 17.5L8 11H15L1 1Z"
            fill="white"
            stroke="#1a1a1a"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        /* Grab hand when dragging */
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M18 11V8.5a1.5 1.5 0 0 0-3 0V11" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M15 10.5V8a1.5 1.5 0 0 0-3 0v2.5" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M12 10V7.5a1.5 1.5 0 0 0-3 0V14" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M9 10.5v-2a1.5 1.5 0 0 0-3 0V15a6 6 0 0 0 12 0v-4.5" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round"/>
          <circle cx="9" cy="10.5" r="1.5" fill="white" stroke="#1a1a1a" strokeWidth="0"/>
        </svg>
      )}
      <span className={styles.cursorLabel}>LASU</span>
    </div>
  );
}
