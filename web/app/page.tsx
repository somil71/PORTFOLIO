'use client';

import React, { useState, useCallback } from 'react';
import CustomCursor from '../components/CustomCursor';
import CyberBackground from '../components/CyberBackground';
import TopTelemetryHUD from '../components/TopTelemetryHUD';
import KineticHero from '../components/KineticHero';
import KineticScrollBanner from '../components/KineticScrollBanner';
import ClaimsSection from '../components/ClaimsSection';
import InteractiveRooms from '../components/InteractiveRooms';
import FiveTapesHero from '../components/FiveTapesHero';
import { RaftTapeCluster } from '../lib/consensus-engine';

export default function HomePage() {
  const [viewMode, setViewMode] = useState<'cyber' | 'teletype'>('cyber');
  const [cluster] = useState(() => new RaftTapeCluster(42891));
  const [clusterTick, setClusterTick] = useState(0);

  const handleClusterUpdate = useCallback(() => {
    setClusterTick(prev => prev + 1);
  }, []);

  const leader = cluster.nodes.find(n => n.role === 'Leader' && !n.isCrashed);
  const committedCount = leader ? leader.log.filter(e => e.isCommitted).length - 1 : 0;
  const activeCount = cluster.nodes.filter(n => !n.isCrashed).length;

  return (
    <main
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#080C13',
        color: '#E6EAEF',
        overflowX: 'hidden',
      }}
    >
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Dynamic 3D Particle Mesh Background */}
      <CyberBackground />

      {/* Floating High-Tech Systems HUD */}
      <TopTelemetryHUD
        onSwitchToTeletype={() => setViewMode(prev => prev === 'cyber' ? 'teletype' : 'cyber')}
        clusterState={{
          term: leader?.term ?? 1,
          activeNodes: activeCount,
          committed: Math.max(0, committedCount),
          seed: cluster.seed,
        }}
      />

      {viewMode === 'teletype' ? (
        /* Raw Teletype Tape view mode */
        <div style={{ paddingTop: '80px' }}>
          <FiveTapesHero onSwitchToClassic={() => setViewMode('cyber')} />
        </div>
      ) : (
        /* Primary Award-Winning Cyber-Systems View */
        <>
          {/* Monumental Kinetic Hero with Holographic Consensus Arena */}
          <KineticHero cluster={cluster} onClusterUpdate={handleClusterUpdate} />

          {/* Kinetic Marquee Typography Banner */}
          <KineticScrollBanner />

          {/* 3D Perspective Tilt Cards: Systems Claims & Receipts */}
          <ClaimsSection />

          {/* Interactive 3D Labs & Architecture Rooms */}
          <InteractiveRooms />

          {/* Footer */}
          <footer
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '60px 24px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '12px',
              color: '#5A6878',
              fontFamily: "'JetBrains Mono', monospace",
              position: 'relative',
              zIndex: 1,
            }}
          >
            <div>
              <span>SOMIL JHA // 2026 // THE WORKBENCH</span>
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
              <a href="https://github.com/somiljha" target="_blank" rel="noreferrer" style={{ color: '#8F9CA9', textDecoration: 'none' }}>
                GitHub
              </a>
              <a href="https://linkedin.com/in/somiljha" target="_blank" rel="noreferrer" style={{ color: '#8F9CA9', textDecoration: 'none' }}>
                LinkedIn
              </a>
              <a href="mailto:somil@example.com" style={{ color: '#8F9CA9', textDecoration: 'none' }}>
                Email
              </a>
            </div>
          </footer>
        </>
      )}
    </main>
  );
}
