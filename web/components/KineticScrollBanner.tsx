'use client';

import React, { useEffect, useState } from 'react';

export default function KineticScrollBanner() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const offset = (scrollY * 0.4) % 1200;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        padding: '60px 0',
        background: 'linear-gradient(180deg, transparent, rgba(60, 200, 230, 0.04), transparent)',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'inline-block',
          transform: `translateX(-${offset}px) skewX(-6deg)`,
          transition: 'transform 0.08s linear',
          fontFamily: "'Cinzel', Georgia, serif",
          fontSize: 'clamp(48px, 7vw, 96px)',
          fontWeight: 700,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(255, 255, 255, 0.25)',
          letterSpacing: '0.08em',
        }}
      >
        <span>MOST PORTFOLIOS DESCRIBE WORK ✦ THIS ONE RUNS IT ✦ DETERMINISTIC SIMULATION ✦ </span>
        <span>MOST PORTFOLIOS DESCRIBE WORK ✦ THIS ONE RUNS IT ✦ DETERMINISTIC SIMULATION ✦ </span>
      </div>
    </div>
  );
}
