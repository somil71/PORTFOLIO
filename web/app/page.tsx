'use client';

import React, { useState, useEffect } from 'react';
import FiveTapesHero from '../components/FiveTapesHero';
import ClassicMode from '../components/ClassicMode';

export default function HomePage() {
  const [mode, setMode] = useState<'interactive' | 'classic'>('interactive');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'classic') {
        setMode('classic');
      }
    }
  }, []);

  return (
    <div className="paper-stock" style={{ minHeight: '100vh' }}>
      {mode === 'interactive' ? (
        <FiveTapesHero onSwitchToClassic={() => setMode('classic')} />
      ) : (
        <ClassicMode onSwitchToInteractive={() => setMode('interactive')} />
      )}
    </div>
  );
}
