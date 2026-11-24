'use client';

import React from 'react';
import TiltCard from './TiltCard';

const claims = [
  {
    metric: '< 2.8 ms',
    label: 'p50 Write Latency',
    desc: 'Tokio multi-node async commit loop over 10,000 operations',
    file: 'bench/raft_latency.rs',
    tag: 'Rust / Raft',
    color: '#E4572E',
    sparkline: [2.1, 2.4, 2.2, 2.7, 2.5, 2.3, 2.8, 2.2],
  },
  {
    metric: '97.4%',
    label: 'Recall @ 10',
    desc: 'Hybrid BM25 + HNSW vector search evaluated on benchmark code corpus',
    file: 'bench/needle_recall.py',
    tag: 'Search / Vector',
    color: '#3CC8E6',
    sparkline: [88, 91, 94, 95, 96, 96.5, 97.4],
  },
  {
    metric: '> 45,000',
    label: 'Sim Events / sec',
    desc: 'Crucible jump-on-idle deterministic scheduler on a single thread',
    file: 'bench/sim_throughput.rs',
    tag: 'Crucible / WASM',
    color: '#F2C14E',
    sparkline: [32, 38, 41, 44, 46, 48, 52],
  },
  {
    metric: '< 42 µs',
    label: 'Merkle Verification',
    desc: 'RFC 6962 audit path verification for 1,024 leaf trees in-browser',
    file: 'bench/merkle_verify.rs',
    tag: 'Crypto / Merkle',
    color: '#A78BFA',
    sparkline: [48, 44, 41, 39, 38, 36, 35],
  },
  {
    metric: '387',
    label: 'Verified Tests Passing',
    desc: 'CI property-based tests (proptest), fuzzing targets, and linearizability suites',
    file: '.github/workflows/ci.yml',
    tag: 'Correctness',
    color: '#6EE7A8',
    sparkline: [120, 210, 290, 340, 370, 387],
  },
  {
    metric: '16 B',
    label: 'State Overhead / Key',
    desc: 'Atomic lock-free token bucket limiter state in Go',
    file: 'services/arena/limiter_test.go',
    tag: 'Go / Arena',
    color: '#3CC8E6',
    sparkline: [16, 16, 16, 16, 16, 16],
  },
  {
    metric: '0',
    label: 'TLA+ State Violations',
    desc: 'TLA+ specification model-checked across exhaustive state spaces with TLC',
    file: 'spec/raft.tla',
    tag: 'Formal Methods',
    color: '#6EE7A8',
    sparkline: [0, 0, 0, 0, 0, 0],
  },
  {
    metric: '5 ops',
    label: 'Minimized Trace',
    desc: 'Hierarchical delta debugging shrinks 10,000-event failures to 5 causal operations',
    file: 'crates/checkers/src/lib.rs',
    tag: 'Delta Debugging',
    color: '#A78BFA',
    sparkline: [10000, 4800, 1200, 310, 42, 5],
  },
];

export default function ClaimsSection() {
  return (
    <section id="telemetry" style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px', position: 'relative', zIndex: 1 }}>
      {/* Section Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
        <div>
          <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: '#3CC8E6', textTransform: 'uppercase' }}>
            01 // EMPIRICAL RECEIPTS
          </span>
          <h2
            style={{
              fontFamily: "'Cinzel', 'Instrument Serif', Georgia, serif",
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 600,
              color: '#FFFFFF',
              marginTop: '8px',
            }}
          >
            Verified Performance Claims
          </h2>
        </div>
        <p style={{ color: '#8F9CA9', fontSize: '12px', maxWidth: '320px', textAlign: 'right' }}>
          Every claim links directly to its reproducible harness in <code style={{ color: '#E4572E' }}>bench/</code>. No synthetic marketing benchmarks.
        </p>
      </div>

      {/* 3D Tilt Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
        }}
      >
        {claims.map((claim, idx) => (
          <TiltCard
            key={idx}
            accentColor={claim.color}
            onClick={() => window.open(`https://github.com/somiljha/workbench/tree/main/${claim.file}`, '_blank')}
            style={{ padding: '24px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  border: `1px solid ${claim.color}50`,
                  color: claim.color,
                  backgroundColor: `${claim.color}15`,
                }}
              >
                {claim.tag}
              </span>
              <span style={{ fontSize: '11px', color: '#5A6878' }}>#{idx + 1}</span>
            </div>

            <div
              style={{
                fontFamily: "'Cinzel', 'JetBrains Mono', monospace",
                fontSize: '34px',
                fontWeight: 700,
                color: '#FFFFFF',
                marginBottom: '4px',
                letterSpacing: '-0.02em',
              }}
            >
              {claim.metric}
            </div>

            <div style={{ fontSize: '14px', fontWeight: 500, color: '#E6EAEF', marginBottom: '8px' }}>
              {claim.label}
            </div>

            <p style={{ fontSize: '12px', color: '#8F9CA9', lineHeight: 1.5, marginBottom: '20px' }}>
              {claim.desc}
            </p>

            {/* Micro Sparkline Visualizer */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '24px', marginBottom: '16px' }}>
              {claim.sparkline.map((val, sIdx) => {
                const max = Math.max(...claim.sparkline, 1);
                const heightPercent = Math.max(15, (val / max) * 100);
                return (
                  <div
                    key={sIdx}
                    style={{
                      flex: 1,
                      height: `${heightPercent}%`,
                      backgroundColor: claim.color,
                      opacity: sIdx === claim.sparkline.length - 1 ? 1 : 0.35,
                      borderRadius: '2px',
                    }}
                  />
                );
              })}
            </div>

            {/* Receipt link indicator */}
            <div
              style={{
                fontSize: '11px',
                color: claim.color,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                letterSpacing: '0.04em',
              }}
            >
              <span>INSPECT RECEIPT</span>
              <span>&rarr;</span>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
