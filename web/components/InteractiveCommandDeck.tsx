'use client';

import React, { useState } from 'react';
import InteractiveClusterDeck from './InteractiveClusterDeck';
import QuantOrderBookWorkbench from './QuantOrderBookWorkbench';
import RasterCompilerWorkbench from './RasterCompilerWorkbench';
import CrucibleEmuWorkbench from './CrucibleEmuWorkbench';
import NeurotechEegWorkbench from './NeurotechEegWorkbench';
import { RaftTapeCluster } from '../lib/consensus-engine';
import { sound } from '../lib/audio';

interface CommandDeckProps {
  cluster: RaftTapeCluster;
  onClusterUpdate: () => void;
}

type DomainTab = 'consensus' | 'quant' | 'satellite' | 'emulator' | 'neuro';

export default function InteractiveCommandDeck({ cluster, onClusterUpdate }: CommandDeckProps) {
  const [activeTab, setActiveTab] = useState<DomainTab>('consensus');

  const tabs: Array<{ id: DomainTab; label: string; badge: string; sub: string }> = [
    { id: 'consensus', label: '01 // CONSENSUS', badge: 'CRUCIBLE / RAFT', sub: 'WASM State Machine' },
    { id: 'quant', label: '02 // QUANT HFT', badge: 'NSE L2 DEPTH', sub: '1.8 μs Matching' },
    { id: 'satellite', label: '03 // SATELLITE AI', badge: 'SENTINEL-2', sub: 'ONNX Graph Cut' },
    { id: 'emulator', label: '04 // X86 EMULATOR', badge: 'ICED-X86 / RUST', sub: 'Register Stepping' },
    { id: 'neuro', label: '05 // NEURAL DSP', badge: 'OPENNEURO EEG', sub: '16-Ch Spectral' },
  ];

  const handleSelectTab = (id: DomainTab) => {
    sound.playTick();
    setActiveTab(id);
  };

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      {/* Avant-Garde Hardware Channel Selector Rack */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '2px',
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '2px',
          marginBottom: '14px',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleSelectTab(tab.id)}
              style={{
                background: isActive ? 'var(--white)' : 'rgba(6, 7, 10, 0.85)',
                color: isActive ? 'var(--black)' : 'var(--grey-muted)',
                border: 'none',
                padding: '10px 8px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                display: 'flex',
                flexDirection: 'column',
                gap: '3px',
              }}
            >
              <div style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.06em' }}>
                {tab.label}
              </div>
              <div
                style={{
                  fontSize: '8px',
                  fontWeight: 600,
                  color: isActive ? 'rgba(0, 0, 0, 0.65)' : 'var(--acid)',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                {tab.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Hardware Simulator Viewport */}
      <div style={{ position: 'relative' }}>
        {activeTab === 'consensus' && (
          <InteractiveClusterDeck cluster={cluster} onClusterUpdate={onClusterUpdate} />
        )}
        {activeTab === 'quant' && <QuantOrderBookWorkbench />}
        {activeTab === 'satellite' && <RasterCompilerWorkbench />}
        {activeTab === 'emulator' && <CrucibleEmuWorkbench />}
        {activeTab === 'neuro' && <NeurotechEegWorkbench />}
      </div>
    </div>
  );
}
