'use client';

import React, { useState, useCallback } from 'react';
import LiquidDistortionCanvas from '../components/LiquidDistortionCanvas';
import AvantGardeNav from '../components/AvantGardeNav';
import SystemsArsenalHero from '../components/SystemsArsenalHero';
import EditorialReceipts from '../components/EditorialReceipts';
import EditorialRooms from '../components/EditorialRooms';
import { RaftTapeCluster } from '../lib/consensus-engine';

export default function HomePage() {
  const [cluster] = useState(() => new RaftTapeCluster(42891));
  const [clusterTick, setClusterTick] = useState(0);

  const handleClusterUpdate = useCallback(() => {
    setClusterTick(prev => prev + 1);
  }, []);

  const leader = cluster.nodes.find(n => n.role === 'Leader' && !n.isCrashed);
  const activeCount = cluster.nodes.filter(n => !n.isCrashed).length;

  return (
    <main
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#060709',
        color: '#F4F4F0',
        overflowX: 'hidden',
      }}
    >
      {/* Interactive Liquid Wave Distortion Canvas */}
      <LiquidDistortionCanvas />

      {/* Avant-Garde Minimalist Navigation */}
      <AvantGardeNav term={leader?.term ?? 1} activeCount={activeCount} />

      {/* 3D WebGL Holographic Cluster & Technical Mastery Arsenal */}
      <SystemsArsenalHero cluster={cluster} onClusterUpdate={handleClusterUpdate} />

      {/* Typographic Index of Verified Receipts */}
      <EditorialReceipts />

      {/* Interactive Technical Workbenches: etcd bug replay, x86-64 emulator, raster compiler */}
      <EditorialRooms />

      {/* Razor-sharp Minimalist Footer */}
      <footer
        style={{
          borderTop: '1px solid var(--hairline)',
          padding: '48px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          letterSpacing: '0.1em',
          color: 'var(--grey-muted)',
          textTransform: 'uppercase',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div>
          <span>SOMIL JHA // 2026 // THE WORKBENCH</span>
        </div>
        <div style={{ display: 'flex', gap: '32px' }}>
          <a href="https://github.com/somiljha" target="_blank" rel="noreferrer" style={{ color: 'var(--white)' }}>
            GITHUB &rarr;
          </a>
          <a href="https://linkedin.com/in/somiljha" target="_blank" rel="noreferrer" style={{ color: 'var(--white)' }}>
            LINKEDIN &rarr;
          </a>
          <a href="mailto:somil@example.com" style={{ color: 'var(--white)' }}>
            CONTACT &rarr;
          </a>
        </div>
      </footer>
    </main>
  );
}
