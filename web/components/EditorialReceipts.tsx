'use client';

import React, { useState } from 'react';
import { sound } from '../lib/audio';

const receipts = [
  {
    idx: '01',
    metric: '< 2.8 ms',
    unit: 'P50 LATENCY',
    label: 'Raft Replicated Commit Loop',
    method: 'Tokio async multi-node execution loop measuring 10,000 committed entries under majority quorum.',
    file: 'bench/raft_latency.rs',
    badge: 'Rust / Tokio',
  },
  {
    idx: '02',
    metric: '97.4%',
    unit: 'RECALL @ 10',
    label: 'Hybrid Lexical + Vector Search',
    method: 'BM25 inverted index combined with HNSW graph descent using Reciprocal Rank Fusion (k=60).',
    file: 'bench/needle_recall.py',
    badge: 'IR / Vector',
  },
  {
    idx: '03',
    metric: '> 45,000',
    unit: 'EVENTS / SEC',
    label: 'Deterministic Simulation Throughput',
    method: 'Crucible jump-on-idle virtual world scheduler running on a single CPU thread with ChaCha8 PRNG.',
    file: 'bench/sim_throughput.rs',
    badge: 'Crucible / WASM',
  },
  {
    idx: '04',
    metric: '< 42 µs',
    unit: 'PROOF VERIFY',
    label: 'RFC 6962 Merkle Inclusion Verification',
    method: 'In-browser verification of SHA-256 audit paths for 1,024 leaf trees in WebAssembly.',
    file: 'bench/merkle_verify.rs',
    badge: 'Crypto / RFC 6962',
  },
  {
    idx: '05',
    metric: '387',
    unit: 'PASSING TESTS',
    label: 'Formal Invariant & Property Suites',
    method: 'Exhaustive proptest suites, AFL fuzz targets, and WGL linearizability checks passing in CI.',
    file: '.github/workflows/ci.yml',
    badge: 'Correctness',
  },
  {
    idx: '06',
    metric: '16 B',
    unit: 'MEMORY PER KEY',
    label: 'Lock-Free Rate Limiter Overhead',
    method: 'Atomic token-bucket tracking structure in Go with zero locks and zero heap allocations per tick.',
    file: 'services/arena/limiter_test.go',
    badge: 'Go Concurrency',
  },
  {
    idx: '07',
    metric: '0',
    unit: 'TLA+ VIOLATIONS',
    label: 'Formal Consensus Model Checking',
    method: 'Checked across all reachable cluster states using the TLC model checker in CI.',
    file: 'spec/raft.tla',
    badge: 'Formal Methods',
  },
  {
    idx: '08',
    metric: '5 ops',
    unit: 'MINIMIZED TRACE',
    label: 'Hierarchical Delta Debugging',
    method: 'Causal anomaly isolation shrinks 10,000-event failing execution schedules to 5 minimal operations.',
    file: 'crates/checkers/src/lib.rs',
    badge: 'Delta Debug',
  },
];

export default function EditorialReceipts() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="receipts" style={{ position: 'relative', zIndex: 1, padding: '120px 32px' }}>
      {/* Section Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'baseline',
          borderBottom: '1px solid var(--hairline-hi)',
          paddingBottom: '24px',
          marginBottom: '60px',
        }}
      >
        <div>
          <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>
            [INDEX // 01]
          </span>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(36px, 5vw, 68px)',
              fontWeight: 800,
              color: 'var(--white)',
              textTransform: 'uppercase',
              lineHeight: 1,
              marginTop: '8px',
            }}
          >
            Verified Claims
          </h2>
        </div>

        <p style={{ color: 'var(--grey-muted)', fontSize: '13px', lineHeight: 1.6, maxWidth: '440px', justifySelf: 'end' }}>
          Every claim has a receipt. No marketing figures. Each number links directly to the reproducible test harness or benchmark file in the repository.
        </p>
      </div>

      {/* The Typographic Index Rows (Zero Card Boxes) */}
      <div style={{ borderTop: '1px solid var(--hairline)' }}>
        {receipts.map((r, i) => {
          const isHovered = hoveredIdx === i;

          return (
            <div
              key={r.idx}
              onMouseEnter={() => {
                setHoveredIdx(i);
                sound.playTick();
              }}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => window.open(`https://github.com/somiljha/workbench/tree/main/${r.file}`, '_blank')}
              style={{
                display: 'grid',
                gridTemplateColumns: '80px 2fr 3fr 1fr',
                alignItems: 'center',
                padding: '32px 20px',
                borderBottom: '1px solid var(--hairline)',
                backgroundColor: isHovered ? 'var(--grey-1)' : 'transparent',
                cursor: 'pointer',
                transition: 'background-color 0.15s ease, padding 0.15s ease',
              }}
            >
              {/* Index number */}
              <span style={{ fontSize: '12px', color: isHovered ? 'var(--acid)' : 'var(--grey-muted)', letterSpacing: '0.1em' }}>
                /{r.idx}
              </span>

              {/* Massive Metric Display */}
              <div>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 'clamp(32px, 4vw, 56px)',
                    fontWeight: 700,
                    color: isHovered ? 'var(--acid)' : 'var(--white)',
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                    transition: 'color 0.15s',
                  }}
                >
                  {r.metric}
                </div>
                <div style={{ fontSize: '10px', color: 'var(--grey-muted)', letterSpacing: '0.12em', marginTop: '6px' }}>
                  {r.unit}
                </div>
              </div>

              {/* Description & Method */}
              <div style={{ paddingRight: '40px' }}>
                <div style={{ fontSize: '15px', color: 'var(--white)', fontWeight: 500, marginBottom: '4px' }}>
                  {r.label}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--grey-muted)', lineHeight: 1.5 }}>
                  {r.method}
                </div>
              </div>

              {/* File receipt tag & arrow */}
              <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                <span
                  style={{
                    fontSize: '9px',
                    letterSpacing: '0.1em',
                    padding: '2px 8px',
                    border: isHovered ? '1px solid var(--acid)' : '1px solid var(--hairline)',
                    color: isHovered ? 'var(--acid)' : 'var(--white)',
                    transition: 'all 0.15s',
                  }}
                >
                  {r.badge}
                </span>
                <span style={{ fontSize: '11px', color: isHovered ? 'var(--acid)' : 'var(--grey-muted)', fontFamily: 'inherit' }}>
                  {r.file} &rarr;
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
