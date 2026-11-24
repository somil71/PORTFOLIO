'use client';

import React from 'react';
import InteractiveCommandDeck from './InteractiveCommandDeck';
import { RaftTapeCluster } from '../lib/consensus-engine';

interface HeroProps {
  cluster: RaftTapeCluster;
  onClusterUpdate: () => void;
}

export default function SystemsArsenalHero({ cluster, onClusterUpdate }: HeroProps) {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1.05fr 1fr',
        alignItems: 'center',
        gap: '48px',
        padding: '100px 36px 60px',
        borderBottom: '1px solid var(--hairline)',
        zIndex: 1,
      }}
    >
      {/* ── Left Column: Identity, Manifesto & Arsenal ── */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <span style={{ color: 'var(--acid)', fontWeight: 700, fontSize: '11px', letterSpacing: '0.14em' }}>
            [ARCHITECT &amp; SYSTEMS ENGINEER]
          </span>
          <span style={{ color: 'var(--grey-muted)' }}>//</span>
          <span style={{ color: 'var(--white)', fontSize: '11px', letterSpacing: '0.1em' }}>
            RUST · X86-64 · QUANT TRADING · SATELLITE VISION
          </span>
        </div>

        {/* Monumental Headline */}
        <h1
          style={{
            fontFamily: "'Syne', 'Space Grotesk', sans-serif",
            fontSize: 'clamp(52px, 6.5vw, 104px)',
            fontWeight: 800,
            lineHeight: 0.92,
            letterSpacing: '-0.03em',
            color: 'var(--white)',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}
        >
          SOMIL JHA<span style={{ color: 'var(--acid)' }}>.</span>
        </h1>

        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(18px, 2vw, 24px)',
            color: 'var(--white)',
            lineHeight: 1.4,
            marginBottom: '28px',
          }}
        >
          Most portfolios describe work.{' '}
          <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: 'var(--acid)', fontSize: '1.25em' }}>
            This one runs it.
          </span>
        </div>

        <p
          style={{
            color: 'var(--grey-muted)',
            fontSize: '13px',
            lineHeight: 1.6,
            maxWidth: '560px',
            marginBottom: '28px',
          }}
        >
          I design and build deterministic distributed testbeds, high-throughput financial matching engines, out-of-core deep learning compilers, and CPU instruction emulators in Rust, C++, and Go.
        </p>

        {/* The 5 Core Pillars */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginBottom: '32px',
            fontSize: '11px',
            letterSpacing: '0.04em',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '28px 148px 1fr', alignItems: 'baseline', gap: '6px' }}>
            <span style={{ color: 'var(--acid)' }}>[01]</span>
            <span style={{ fontWeight: 700, color: 'var(--white)' }}>CRUCIBLE</span>
            <span style={{ color: 'var(--grey-muted)' }}>Found safety bug in etcd-raft / tikv raft-rs #1337 via WASM sim</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '28px 148px 1fr', alignItems: 'baseline', gap: '6px' }}>
            <span style={{ color: 'var(--cyan)' }}>[02]</span>
            <span style={{ fontWeight: 700, color: 'var(--white)' }}>QUANT HFT ENGINE</span>
            <span style={{ color: 'var(--grey-muted)' }}>1.8 μs limit order book matching &amp; NSE tick streaming pipeline</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '28px 148px 1fr', alignItems: 'baseline', gap: '6px' }}>
            <span style={{ color: 'var(--acid)' }}>[03]</span>
            <span style={{ fontWeight: 700, color: 'var(--white)' }}>RASTER COMPILER</span>
            <span style={{ color: 'var(--grey-muted)' }}>Memory-bounded ONNX graph cut for 8k Sentinel-2 GeoTIFF rasters</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '28px 148px 1fr', alignItems: 'baseline', gap: '6px' }}>
            <span style={{ color: 'var(--mint)' }}>[04]</span>
            <span style={{ fontWeight: 700, color: 'var(--white)' }}>CRUCIBLE-EMU</span>
            <span style={{ color: 'var(--grey-muted)' }}>User-mode x86-64 instruction emulator &amp; virtual kernel in Rust</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '28px 148px 1fr', alignItems: 'baseline', gap: '6px' }}>
            <span style={{ color: 'var(--ember)' }}>[05]</span>
            <span style={{ fontWeight: 700, color: 'var(--white)' }}>OPENNEURO EEG</span>
            <span style={{ color: 'var(--grey-muted)' }}>16-channel brainwave DSP &amp; real-time ocular artifact ICA filter</span>
          </div>
        </div>

        {/* Quick jump anchor links */}
        <div style={{ display: 'flex', gap: '16px', fontSize: '11px', letterSpacing: '0.1em' }}>
          <a
            href="#receipts"
            style={{
              color: 'var(--white)',
              textDecoration: 'none',
              borderBottom: '1px solid var(--acid)',
              paddingBottom: '2px',
            }}
          >
            VIEW VERIFIED RECEIPTS (08) &rarr;
          </a>
          <a
            href="#labs"
            style={{
              color: 'var(--grey-muted)',
              textDecoration: 'none',
              borderBottom: '1px solid var(--hairline-hi)',
              paddingBottom: '2px',
            }}
          >
            EXPLORE SEVEN LABS &rarr;
          </a>
        </div>
      </div>

      {/* ── Right Column: Interactive Command Deck (5 Systems Simulators) ── */}
      <div>
        <InteractiveCommandDeck cluster={cluster} onClusterUpdate={onClusterUpdate} />
      </div>
    </section>
  );
}
