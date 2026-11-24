'use client';

import React, { useState } from 'react';
import { sound } from '../lib/audio';

interface NavProps {
  term: number;
  activeCount: number;
}

export default function AvantGardeNav({ term, activeCount }: NavProps) {
  const [audioOn, setAudioOn] = useState(false);

  const toggleSound = () => {
    const next = sound.toggle();
    setAudioOn(next);
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 32px',
        borderBottom: '1px solid var(--hairline)',
        backgroundColor: 'rgba(6, 7, 9, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        fontSize: '11px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}
    >
      {/* Brand Identity */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{ color: 'var(--acid)', fontWeight: 700 }}>[00]</span>
        <span style={{ color: 'var(--white)', fontWeight: 500 }}>SOMIL JHA</span>
        <span style={{ color: 'var(--grey-muted)' }}>//</span>
        <span style={{ color: 'var(--grey-muted)' }}>THE WORKBENCH</span>
      </div>

      {/* Center Live Telemetry */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              width: '6px',
              height: '6px',
              backgroundColor: activeCount >= 3 ? 'var(--mint)' : 'var(--ember)',
              boxShadow: activeCount >= 3 ? '0 0 8px var(--mint)' : '0 0 8px var(--ember)',
            }}
          />
          <span style={{ color: activeCount >= 3 ? 'var(--white)' : 'var(--ember)' }}>
            QUORUM: {activeCount}/5 {activeCount >= 3 ? 'STABLE' : 'BROKEN'}
          </span>
        </span>

        <span style={{ color: 'var(--grey-muted)' }}>|</span>

        <span style={{ color: 'var(--grey-muted)' }}>
          TERM <span style={{ color: 'var(--white)' }}>T{term}</span>
        </span>
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <a href="#receipts" style={{ color: 'var(--white)', opacity: 0.8, transition: 'opacity 0.2s' }}>
          01/ CLAIMS
        </a>
        <a href="#labs" style={{ color: 'var(--white)', opacity: 0.8, transition: 'opacity 0.2s' }}>
          02/ LABS
        </a>
        <button
          onClick={toggleSound}
          style={{
            background: audioOn ? 'var(--acid)' : 'transparent',
            color: audioOn ? 'var(--black)' : 'var(--white)',
            border: '1px solid var(--hairline-hi)',
            padding: '4px 10px',
            fontSize: '10px',
            fontFamily: 'inherit',
            letterSpacing: '0.1em',
            cursor: 'pointer',
            transition: 'all 0.15s',
          }}
        >
          AUDIO: {audioOn ? 'ON' : 'OFF'}
        </button>
      </div>
    </nav>
  );
}
