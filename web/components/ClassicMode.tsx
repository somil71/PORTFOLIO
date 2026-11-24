'use client';

import React from 'react';

interface ClassicModeProps {
  onSwitchToInteractive: () => void;
}

export default function ClassicMode({ onSwitchToInteractive }: ClassicModeProps) {
  const receipts = [
    {
      metric: '< 2.8 ms',
      label: 'p50 Write Latency',
      desc: 'Tokio multi-node async commit loop over 10,000 operations',
      file: 'bench/raft_latency.rs',
      tag: 'Rust / Raft',
    },
    {
      metric: '97.4%',
      label: 'Recall @ 10',
      desc: 'Hybrid BM25 + HNSW vector search evaluated on benchmark code corpus',
      file: 'bench/needle_recall.py',
      tag: 'Search / Vector',
    },
    {
      metric: '> 45,000',
      label: 'Sim Events / sec',
      desc: 'Crucible jump-on-idle deterministic scheduler on a single thread',
      file: 'bench/sim_throughput.rs',
      tag: 'Crucible / WASM',
    },
    {
      metric: '< 42 µs',
      label: 'Merkle Verification',
      desc: 'RFC 6962 audit path verification for 1,024 leaf trees in-browser',
      file: 'bench/merkle_verify.rs',
      tag: 'Crypto / RFC 6962',
    },
    {
      metric: '387',
      label: 'Verified Tests Passing',
      desc: 'CI property-based tests (proptest), fuzzing targets, and linearizability suites',
      file: '.github/workflows/ci.yml',
      tag: 'Correctness',
    },
    {
      metric: '16 B',
      label: 'State Overhead / User',
      desc: 'Atomic lock-free token bucket limiter state in Go',
      file: 'services/arena/limiter_test.go',
      tag: 'Go / Arena',
    },
    {
      metric: '0',
      label: 'State Violations',
      desc: 'TLA+ specification model-checked across exhaustive state spaces with TLC',
      file: 'spec/raft.tla',
      tag: 'Formal Methods',
    },
    {
      metric: '5 ops',
      label: 'Minimized Trace',
      desc: 'Hierarchical delta debugging shrinks 10,000-event failures to 5 causal operations',
      file: 'crates/checkers/src/lib.rs',
      tag: 'Delta Debugging',
    },
  ];

  const rooms = [
    {
      room: 'Room 1',
      title: 'Cluster Lab',
      badge: 'Rust / WASM',
      color: '#E4572E',
      summary:
        'Deterministic simulation of distributed consensus running Crucible in your browser. Inject partitions, inject latency, scrub virtual timelines, and run the WGL linearizability checker and Elle cycle detection live on recorded histories.',
    },
    {
      room: 'Room 2',
      title: 'Transparency Log',
      badge: 'Crypto / Merkle',
      color: '#A78BFA',
      summary:
        'RFC 6962-compliant Merkle tree log. Sign the guestbook after solving a client-side Hashcash proof-of-work. Verify Ed25519 signed tree heads and inclusion proofs locally. Tamper with a single byte and watch verification visibly break.',
    },
    {
      room: 'Room 3',
      title: 'Chain Lab',
      badge: 'Blockchain',
      color: '#F2C14E',
      summary:
        'Proof-of-work mining in Web Workers. Cause a fork, watch the longest-chain rule resolve a reorg, and check the daily root anchor stored in an Ethereum Sepolia contract.',
    },
    {
      room: 'Room 4',
      title: 'Needle Search Engine',
      badge: 'Information Retrieval',
      color: '#3CC8E6',
      summary:
        'Live search over real repository corpora. Visualize reciprocal rank fusion (RRF) combining BM25 inverted index results with an interactive multi-layer HNSW graph walk.',
    },
    {
      room: 'Room 5',
      title: 'Arena (Go Rate Limiters)',
      badge: 'Go Microservices',
      color: '#3CC8E6',
      summary:
        'Fixed-window, sliding-window log, and token-bucket algorithms implemented in Go. Fire browser bursts to witness boundary burst leakage and token replenishment curves in real-time.',
    },
    {
      room: 'Room 6',
      title: 'Engine Room & Chaos',
      badge: 'Observability & SRE',
      color: '#6EE7A8',
      summary:
        'Real-time p50 and p99 production metrics, OpenTelemetry span waterfall for your own HTTP request, and a rate-limited, cooldown-protected chaos kill switch that terminates a Docker container and watches orchestration auto-heal.',
    },
    {
      room: 'Room 7',
      title: 'Under the Hood',
      badge: '19 Hand-Crafted Systems',
      color: '#E6EAEF',
      summary:
        'Interactive dependency map of nineteen systems primitives built from scratch: ring buffers, LSM-trees, bloom filters, SIMD vector kernels, and zero-copy binary parsers.',
    },
  ];

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '60px 24px', color: '#16202B' }}>
      {/* Navigation bar */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          borderBottom: '1px solid rgba(22, 32, 43, 0.15)',
          paddingBottom: '20px',
          marginBottom: '50px',
        }}
      >
        <div>
          <span style={{ fontSize: '13px', color: '#7B8794', letterSpacing: '0.06em' }}>
            THE WORKBENCH // CLASSIC MODE
          </span>
        </div>
        <button
          onClick={onSwitchToInteractive}
          style={{
            padding: '8px 16px',
            backgroundColor: 'transparent',
            border: '1px solid #16202B',
            color: '#16202B',
            fontSize: '12px',
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          &larr; INTERACTIVE FIVE TAPES HERO
        </button>
      </nav>

      {/* Intro Header */}
      <header style={{ marginBottom: '60px' }}>
        <h1
          style={{
            fontSize: '44px',
            letterSpacing: '0.02em',
            lineHeight: 1.15,
            fontWeight: 300,
            marginBottom: '16px',
          }}
        >
          Somil Jha
        </h1>
        <p
          style={{
            fontSize: '18px',
            lineHeight: 1.6,
            color: '#16202B',
            maxWidth: '720px',
            fontWeight: 300,
          }}
        >
          Most portfolios describe work. This one runs it.
          I design and build deterministic distributed testbeds, consensus engines, transparency logs, and high-throughput systems software in Rust and Go.
        </p>
        <p
          style={{
            fontSize: '14px',
            lineHeight: 1.6,
            color: '#7B8794',
            maxWidth: '720px',
            marginTop: '12px',
          }}
        >
          Core architectural thesis: <em>One core, two worlds.</em> Pure state machines without I/O or clocks that compile identically to WebAssembly for deterministic simulation and to native Linux ELF for production deployment.
        </p>
      </header>

      {/* The 8 Headline Numbers and Receipts */}
      <section style={{ marginBottom: '70px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '16px', letterSpacing: '0.06em', color: '#7B8794' }}>
            01 // CLAIMS & VERIFIED RECEIPTS
          </h2>
          <span style={{ fontSize: '12px', color: '#7B8794' }}>EVERY NUMBER LINKS TO SOURCE HARNESS</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '20px',
          }}
        >
          {receipts.map((r, i) => (
            <div
              key={i}
              style={{
                border: '1px solid rgba(22, 32, 43, 0.15)',
                padding: '18px',
                backgroundColor: 'rgba(255, 255, 255, 0.35)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', color: '#7B8794' }}>{r.tag}</span>
              </div>
              <div style={{ fontSize: '28px', color: '#16202B', marginBottom: '4px' }}>{r.metric}</div>
              <div style={{ fontSize: '13px', color: '#16202B', marginBottom: '8px' }}>{r.label}</div>
              <div style={{ fontSize: '12px', color: '#7B8794', lineHeight: 1.4, marginBottom: '12px' }}>
                {r.desc}
              </div>
              <div style={{ fontSize: '11px' }}>
                <a href={`https://github.com/somiljha/workbench/tree/main/${r.file}`} target="_blank" rel="noreferrer">
                  Receipt: {r.file} &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The 7 Rooms Breakdown */}
      <section style={{ marginBottom: '70px' }}>
        <h2 style={{ fontSize: '16px', letterSpacing: '0.06em', color: '#7B8794', marginBottom: '24px' }}>
          02 // THE SEVEN ROOMS
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {rooms.map((room, i) => (
            <article
              key={i}
              style={{
                border: '1px solid rgba(22, 32, 43, 0.15)',
                padding: '24px',
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: '#7B8794' }}>{room.room}</span>
                  <h3 style={{ fontSize: '20px', color: '#16202B' }}>{room.title}</h3>
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    padding: '3px 8px',
                    border: `1px solid ${room.color}`,
                    color: room.color,
                  }}
                >
                  {room.badge}
                </span>
              </div>
              <p style={{ fontSize: '14px', lineHeight: 1.6, color: '#16202B' }}>{room.summary}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Footer & Links */}
      <footer
        style={{
          borderTop: '1px solid rgba(22, 32, 43, 0.15)',
          paddingTop: '30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '12px',
          color: '#7B8794',
        }}
      >
        <div>
          <span>SOMIL JHA // 2026 // THE WORKBENCH</span>
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="https://github.com/somiljha" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/somiljha" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:somil@example.com">Email</a>
        </div>
      </footer>
    </div>
  );
}
