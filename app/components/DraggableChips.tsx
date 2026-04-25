'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import styles from '../page.module.css';

const CHIP_DEFS = [
  { id: 0, label: 'React',   color: '#4285F4', xPct: 6,  yPct: 18, delay: 0 },
  { id: 1, label: 'Python',  color: '#34A853', xPct: 11, yPct: 32, delay: 1.2 },
  { id: 2, label: 'Node.js', color: '#EA4335', xPct: 4,  yPct: 60, delay: 2.4 },
  { id: 3, label: 'Figma',   color: '#FBBC05', xPct: 8,  yPct: 76, delay: 0.6 },
  { id: 4, label: 'Cloud',   color: '#4285F4', xPct: 80, yPct: 20, delay: 1.8 },
  { id: 5, label: 'AI / ML', color: '#34A853', xPct: 84, yPct: 38, delay: 0.3 },
  { id: 6, label: 'DevOps',  color: '#EA4335', xPct: 79, yPct: 60, delay: 2.1 },
  { id: 7, label: 'Web3',    color: '#FBBC05', xPct: 82, yPct: 78, delay: 1.0 },
];

interface ChipState {
  id: number; label: string; color: string;
  x: number; y: number; delay: number;
  dragging: boolean; zIndex: number;
}

export default function DraggableChips() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [chips, setChips] = useState<ChipState[]>([]);
  const [zTop, setZTop] = useState(20);
  const drag = useRef<{ id: number; ox: number; oy: number; cx: number; cy: number } | null>(null);
  const ready = useRef(false);

  useEffect(() => {
    const init = () => {
      const el = wrapperRef.current;
      if (!el || ready.current) return;
      const { width, height } = el.getBoundingClientRect();
      if (width === 0) return;
      ready.current = true;
      setChips(CHIP_DEFS.map((d, i) => ({
        id: d.id, label: d.label, color: d.color, delay: d.delay,
        x: (d.xPct / 100) * width,
        y: (d.yPct / 100) * height,
        dragging: false, zIndex: i + 5,
      })));
    };
    // slight delay so layout is complete
    const t = setTimeout(init, 80);
    window.addEventListener('resize', () => { ready.current = false; init(); });
    return () => clearTimeout(t);
  }, []);

  const onDown = useCallback((e: React.PointerEvent<HTMLSpanElement>, id: number) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const chip = chips.find(c => c.id === id);
    if (!chip) return;
    drag.current = { id, ox: e.clientX, oy: e.clientY, cx: chip.x, cy: chip.y };
    setZTop(z => {
      const nz = z + 1;
      setChips(prev => prev.map(c => c.id === id ? { ...c, dragging: true, zIndex: nz } : c));
      return nz;
    });
  }, [chips]);

  const onMove = useCallback((e: React.PointerEvent<HTMLSpanElement>) => {
    if (!drag.current) return;
    const { id, ox, oy, cx, cy } = drag.current;
    setChips(prev => prev.map(c =>
      c.id === id ? { ...c, x: cx + (e.clientX - ox), y: cy + (e.clientY - oy) } : c
    ));
  }, []);

  const onUp = useCallback((e: React.PointerEvent<HTMLSpanElement>) => {
    if (!drag.current) return;
    const id = drag.current.id;
    drag.current = null;
    setChips(prev => prev.map(c => c.id === id ? { ...c, dragging: false } : c));
  }, []);

  return (
    <div ref={wrapperRef} className={styles.chipsWrapper} aria-hidden="true">
      {chips.map(chip => (
        <span
          key={chip.id}
          className={`${styles.floatingChip} ${chip.dragging ? styles.chipDragging : ''}`}
          style={{
            left: chip.x,
            top: chip.y,
            borderColor: chip.color,
            color: chip.color,
            zIndex: chip.zIndex,
            animation: chip.dragging ? 'none' : `floatBlob 6s ${chip.delay}s ease-in-out infinite`,
          } as React.CSSProperties}
          onPointerDown={e => onDown(e, chip.id)}
          onPointerMove={onMove}
          onPointerUp={onUp}
        >
          {chip.label}
        </span>
      ))}
    </div>
  );
}
