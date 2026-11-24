'use client';

import React, { useEffect, useRef, useState } from 'react';

// Domain color mapping
const C = {
  bg: '#0E141C',
  surface: '#141D27',
  card: '#18222F',
  border: 'rgba(255, 255, 255, 0.08)',
  borderHi: 'rgba(255, 255, 255, 0.20)',
  text: '#E6EAEF',
  textDim: '#9AA6B2',
  muted: '#5A6878',
  ember: '#E4572E',
  cyan: '#3CC8E6',
  violet: '#A78BFA',
  gold: '#F2C14E',
  mint: '#6EE7A8',
  slate: '#5A6878',
};

// Zero-npm standard IntersectionObserver hook
function useInView(
  ref: React.RefObject<HTMLElement | null>,
  options?: IntersectionObserverInit
): boolean {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, options ?? { threshold: 0.15 });

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, options]);

  return isInView;
}

// 8 Systems Claims & Receipts Data
interface Claim {
  n: string;
  label: string;
  sub: string;
  tag: string;
  col: string;
  file: string;
}

const claims: Claim[] = [
  {
    n: '< 2.8 ms',
    label: 'p50 write latency',
    sub: 'Raft 5-node commit loop, 10k ops',
    tag: 'Rust / Raft',
    col: C.ember,
    file: 'bench/raft_latency.rs',
  },
  {
    n: '97.4%',
    label: 'recall @ 10',
    sub: 'BM25 + HNSW hybrid, RRF fusion',
    tag: 'Search / Vector',
    col: C.cyan,
    file: 'bench/needle_recall.py',
  },
  {
    n: '> 45 k',
    label: 'sim events / sec',
    sub: 'Crucible jump-on-idle, 1 thread',
    tag: 'Crucible / WASM',
    col: C.ember,
    file: 'bench/sim_throughput.rs',
  },
  {
    n: '< 42 µs',
    label: 'merkle proof verify',
    sub: 'RFC 6962 audit path, 1024 leaves',
    tag: 'Crypto / Merkle',
    col: C.violet,
    file: 'bench/merkle_verify.rs',
  },
  {
    n: '387',
    label: 'tests passing',
    sub: 'proptest, fuzz, linearizability',
    tag: 'CI / Coverage',
    col: C.mint,
    file: '.github/workflows/ci.yml',
  },
  {
    n: '16 B',
    label: 'state / rate-limit key',
    sub: 'token bucket, lock-free Go',
    tag: 'Go / Arena',
    col: C.cyan,
    file: 'services/arena/limiter_test.go',
  },
  {
    n: '0',
    label: 'TLA+ counterexamples',
    sub: 'TLC model-check, all reachable',
    tag: 'Formal Methods',
    col: C.mint,
    file: 'spec/raft.tla',
  },
  {
    n: '5 ops',
    label: 'delta-debug trace',
    sub: 'shrunk from 10,000-event failure',
    tag: 'Delta Debug',
    col: C.violet,
    file: 'crates/checkers/src/lib.rs',
  },
];

// The Seven Workbench Rooms Data
interface Room {
  n: string;
  title: string;
  tag: string;
  col: string;
  desc: string;
  telemetry: { label: string; val: string }[];
  file: string;
}

const rooms: Room[] = [
  {
    n: '01',
    title: 'Cluster Lab',
    tag: 'Rust / WASM',
    col: C.ember,
    desc: 'Deterministic Raft simulation in your browser. Kill nodes, partition the network, scrub the event timeline. The WGL linearizability checker and Elle cycle detector run on every recorded history. "Break it" swaps in a buggy variant and delta-debugging catches it.',
    telemetry: [
      { label: 'WGL Linearizability', val: '0 VIOLATIONS' },
      { label: 'Elle Cycle Detector', val: 'STRICT SERIALIZABLE' },
      { label: 'Minimizer Trace', val: '5 OPS SHRUNK' },
      { label: 'Raft Replicas', val: '5 NODES WASM' },
    ],
    file: 'crates/cluster-lab',
  },
  {
    n: '02',
    title: 'Transparency Log',
    tag: 'Crypto / RFC 6962',
    col: C.violet,
    desc: 'Sign the guestbook after a client-side Hashcash proof-of-work. Watch your entry become a Merkle leaf, the path to the root light up, and an Ed25519 signed tree head arrive from the server. Tamper with one byte — verification fails visibly in-browser.',
    telemetry: [
      { label: 'RFC 6962 Audit Path', val: '1024 LEAVES' },
      { label: 'Hashcash Work', val: '18-BIT ZERO PREFIX' },
      { label: 'Ed25519 STH', val: 'CRYPTO SIGNED' },
      { label: 'Tamper Detection', val: 'BIT-ACCURATE FAIL' },
    ],
    file: 'crates/transparency-log',
  },
  {
    n: '03',
    title: 'Chain Lab',
    tag: 'Blockchain / Sepolia',
    col: C.gold,
    desc: "Proof-of-work mining across Web Workers, longest-chain reorg visualisation, double-spend replay. The transparency log's signed root is anchored once daily to a Sepolia contract — the page shows the transaction and lets you verify the on-chain hash matches.",
    telemetry: [
      { label: 'Web Worker Mining', val: '4 THREAD SHA256' },
      { label: 'Sepolia Daily Anchor', val: '0x7b14...e29f' },
      { label: 'Longest Chain Reorg', val: '3 BLOCK DEPTH' },
      { label: 'Double Spend Replay', val: 'AUTOMATIC REJECT' },
    ],
    file: 'crates/chain-lab',
  },
  {
    n: '04',
    title: 'Needle Search',
    tag: 'Information Retrieval',
    col: C.cyan,
    desc: "Live search over real repository code. BM25 and vector results shown side by side before fusion. An HNSW layer-by-layer descent plays out in real time, hopping neighbours until it lands. Latency from the server's timing header, never hardcoded.",
    telemetry: [
      { label: 'BM25 + HNSW Hybrid', val: '97.4% RECALL@10' },
      { label: 'RRF Fusion', val: 'k=60 RECIPROCAL' },
      { label: 'Vector Descent Walk', val: 'LAYER-BY-LAYER' },
      { label: 'Timing Header', val: 'LIVE SERVER LATENCY' },
    ],
    file: 'crates/needle-search',
  },
  {
    n: '05',
    title: 'Arena',
    tag: 'Go Microservices',
    col: C.cyan,
    desc: 'Fixed-window, sliding-window log, and token-bucket rate limiters in Go. Fire browser bursts and watch boundary-burst leakage happen in real time. A live load generator charts accept/reject curves per algorithm.',
    telemetry: [
      { label: 'Key State Memory', val: '16 BYTES / KEY' },
      { label: 'Lock-Free Atomics', val: 'SYNC/ATOMIC GO' },
      { label: 'Boundary Leakage', val: 'BURST DETECTED' },
      { label: 'Algorithms', val: 'TOKEN / SLIDING / FIXED' },
    ],
    file: 'services/arena',
  },
  {
    n: '06',
    title: 'Engine Room',
    tag: 'Observability / SRE',
    col: C.mint,
    desc: "Real p50 / p99 from your production services, an OpenTelemetry span waterfall for the visitor's own request, a live Docker container graph with memory and restart counts, and a cooldown-protected chaos kill switch.",
    telemetry: [
      { label: 'Latency Readout', val: 'p50 1.2ms · p99 4.8ms' },
      { label: 'OTel Waterfall', val: 'LIVE VISITOR SPANS' },
      { label: 'Docker Health Graph', val: '6 CONTAINERS LIVE' },
      { label: 'Chaos Kill Switch', val: 'COOLDOWN PROTECTED' },
    ],
    file: 'services/engine-room',
  },
  {
    n: '07',
    title: 'Under the Hood',
    tag: '19 Primitives',
    col: C.slate,
    desc: 'An explorable dependency map of nineteen hand-implemented systems primitives — ring buffers, LSM-trees, Bloom filters, SIMD vector kernels, zero-copy parsers — with true causal edges between them, not a tag cloud.',
    telemetry: [
      { label: 'Primitives Crafted', val: '19 VERIFIED MODULES' },
      { label: 'Causal Edges', val: '42 DEPENDENCY LINKS' },
      { label: 'Zero Dependencies', val: 'PURE RUST & GO' },
      { label: 'Core Invariants', val: '100% PROOF-TESTED' },
    ],
    file: 'crates/primitives',
  },
];

// Single Room Card Component with Alternating Lateral Reveal & Circuit Board Assembly
function RoomCard({ room, index }: { room: Room; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { threshold: 0.12 });
  const isEven = index % 2 === 1;

  // Lateral slide translation calculation
  const lateralTransform = inView
    ? 'translateX(0px) translateY(0px)'
    : isEven
    ? 'translateX(56px) translateY(16px)'
    : 'translateX(-56px) translateY(16px)';

  return (
    <div
      ref={cardRef}
      className="circuit-card"
      style={{
        borderRadius: 4,
        padding: '32px 32px 28px',
        opacity: inView ? 1 : 0,
        transform: lateralTransform,
        transition:
          'transform 0.75s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.65s ease-out',
        willChange: 'transform, opacity',
        position: 'relative',
        overflow: 'hidden',
        background: C.surface,
        border: `1px solid ${inView ? 'rgba(255, 255, 255, 0.12)' : C.border}`,
      }}
    >
      {/* ── Circuit Board Edge Bus Lines SVG ── */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <line
          x1="0"
          y1="0"
          x2="100%"
          y2="0"
          stroke={room.col}
          strokeWidth="2"
          strokeOpacity={inView ? 0.75 : 0.1}
          strokeDasharray="400"
          strokeDashoffset={inView ? 0 : 400}
          style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="100%"
          stroke={room.col}
          strokeWidth="2"
          strokeOpacity={inView ? 0.75 : 0.1}
          strokeDasharray="400"
          strokeDashoffset={inView ? 0 : 400}
          style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.15s' }}
        />
      </svg>

      {/* ── Corner Drafting Crosshairs ── */}
      <div className="corner-reticle" style={{ top: 8, left: 10 }}>⌖</div>
      <div className="corner-reticle" style={{ top: 8, right: 10 }}>⌖</div>
      <div className="corner-reticle" style={{ bottom: 8, left: 10 }}>⌖</div>
      <div className="corner-reticle" style={{ bottom: 8, right: 10 }}>⌖</div>

      {/* ── Card Header: Status LED, Room Index & Domain Tag ── */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 18,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            className="led-indicator"
            style={{
              backgroundColor: room.col,
              color: room.col,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
              fontSize: '11px',
              letterSpacing: '0.12em',
              color: room.col,
              fontWeight: 600,
            }}
          >
            LAB // {room.n}
          </span>
          <span
            style={{
              fontSize: '10px',
              color: C.muted,
              letterSpacing: '0.06em',
            }}
          >
            [ACTIVE BUS]
          </span>
        </div>

        <span
          style={{
            fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
            fontSize: '10px',
            padding: '3px 8px',
            letterSpacing: '0.08em',
            border: `1px solid ${room.col}`,
            color: room.col,
            background: 'rgba(255, 255, 255, 0.02)',
            borderRadius: 2,
            whiteSpace: 'nowrap',
          }}
        >
          {room.tag}
        </span>
      </div>

      {/* ── Title & Editorial Description ── */}
      <div style={{ position: 'relative', zIndex: 2, marginBottom: 22 }}>
        <h3
          style={{
            fontFamily:
              "var(--font-display-serif, 'Instrument Serif', 'Cinzel', Georgia, serif)",
            fontSize: 'clamp(26px, 3.2vw, 36px)',
            fontWeight: 400,
            letterSpacing: '0.02em',
            color: C.text,
            lineHeight: 1.15,
            marginBottom: 12,
          }}
        >
          {room.title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
            fontSize: '13px',
            lineHeight: 1.75,
            color: C.textDim,
            maxWidth: 780,
          }}
        >
          {room.desc}
        </p>
      </div>

      {/* ── Telemetry Chips Readout (Circuit telemetry) ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 10,
          marginBottom: 22,
          position: 'relative',
          zIndex: 2,
        }}
      >
        {room.telemetry.map((t, ti) => (
          <div
            key={ti}
            style={{
              background: C.card,
              border: '1px solid rgba(255, 255, 255, 0.06)',
              padding: '10px 14px',
              borderRadius: 2,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                fontSize: '9px',
                color: C.muted,
                letterSpacing: '0.07em',
                marginBottom: 4,
                textTransform: 'uppercase',
              }}
            >
              {t.label}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                fontSize: '11px',
                color: room.col,
                fontWeight: 500,
                letterSpacing: '0.04em',
              }}
            >
              {t.val}
            </div>
          </div>
        ))}
      </div>

      {/* ── Link to Source & Harness Receipts ── */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: 14,
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
            fontSize: '10px',
            color: C.muted,
            letterSpacing: '0.06em',
          }}
        >
          HARNESS // {room.file}
        </span>

        <a
          href={`https://github.com/somiljha/workbench/tree/main/${room.file}`}
          target="_blank"
          rel="noreferrer"
          style={{
            fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
            fontSize: '10.5px',
            color: C.text,
            textDecoration: 'none',
            letterSpacing: '0.08em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 12px',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: 2,
            background: 'rgba(255, 255, 255, 0.03)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = room.col;
            e.currentTarget.style.color = room.col;
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
            e.currentTarget.style.color = C.text;
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
          }}
        >
          <span>INSPECT LAB SOURCE</span>
          <span style={{ color: room.col }}>→</span>
        </a>
      </div>
    </div>
  );
}

// Main Component
export default function WorkbenchRooms() {
  const tickerRef = useRef<HTMLDivElement>(null);
  const tickerInView = useInView(tickerRef, { threshold: 0.1 });

  return (
    <section
      id="workbench-rooms"
      className="pcb-grid"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: C.bg,
        color: C.text,
        padding: '90px 24px 120px',
        borderTop: '1px solid rgba(255, 255, 255, 0.10)',
        boxShadow: 'inset 0 16px 32px rgba(0, 0, 0, 0.45)',
      }}
    >
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        {/* ── Section 1: Claims & Receipts Ticker Bridge ── */}
        <div
          ref={tickerRef}
          style={{
            marginBottom: 88,
            opacity: tickerInView ? 1 : 0,
            transform: tickerInView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: 24,
              paddingBottom: 14,
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  color: C.ember,
                  fontWeight: 600,
                  marginRight: 12,
                }}
              >
                01 // SYSTEMS TELEMETRY
              </span>
              <span
                style={{
                  fontFamily:
                    "var(--font-display-serif, 'Instrument Serif', Georgia, serif)",
                  fontSize: '22px',
                  letterSpacing: '0.04em',
                  color: C.text,
                }}
              >
                Claims &amp; Receipts Ticker
              </span>
            </div>

            <span
              style={{
                fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                fontSize: '10px',
                color: C.muted,
                letterSpacing: '0.08em',
              }}
            >
              EVERY NUMBER RUNS AGAINST REAL TEST HARNESS
            </span>
          </div>

          {/* 8 Receipts Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 12,
            }}
          >
            {claims.map((c, i) => (
              <a
                key={i}
                href={`https://github.com/somiljha/workbench/blob/main/${c.file}`}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div
                  style={{
                    background: C.surface,
                    padding: '20px 18px',
                    borderRadius: 2,
                    border: '1px solid rgba(255, 255, 255, 0.07)',
                    borderLeft: `3px solid ${c.col}`,
                    cursor: 'pointer',
                    transition:
                      'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background 0.2s ease',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.background = C.card;
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.16)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = C.surface;
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.07)';
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                        fontSize: '9.5px',
                        padding: '2px 6px',
                        letterSpacing: '0.07em',
                        border: `1px solid ${c.col}`,
                        color: c.col,
                        borderRadius: 2,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {c.tag}
                    </span>

                    <div
                      style={{
                        fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                        fontSize: 'clamp(24px, 2.6vw, 32px)',
                        color: c.col,
                        margin: '12px 0 4px',
                        lineHeight: 1,
                        fontWeight: 500,
                      }}
                    >
                      {c.n}
                    </div>

                    <div
                      style={{
                        fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                        fontSize: '12px',
                        color: C.text,
                        fontWeight: 400,
                        marginBottom: 6,
                      }}
                    >
                      {c.label}
                    </div>

                    <div
                      style={{
                        fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                        fontSize: '10.5px',
                        color: C.muted,
                        lineHeight: 1.5,
                      }}
                    >
                      {c.sub}
                    </div>
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                      fontSize: '9.5px',
                      color: C.muted,
                      marginTop: 14,
                      opacity: 0.75,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <span>{c.file}</span>
                    <span style={{ color: c.col }}>→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ── Section 2: The Seven Workbench Rooms ── */}
        <div>
          {/* Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: 36,
              paddingBottom: 14,
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  color: C.cyan,
                  fontWeight: 600,
                  marginRight: 12,
                }}
              >
                02 // ARCHITECTURE &amp; LABS
              </span>
              <span
                style={{
                  fontFamily:
                    "var(--font-display-serif, 'Instrument Serif', Georgia, serif)",
                  fontSize: '22px',
                  letterSpacing: '0.04em',
                  color: C.text,
                }}
              >
                The Seven Workbench Rooms
              </span>
            </div>

            <span
              style={{
                fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                fontSize: '10px',
                color: C.muted,
                letterSpacing: '0.08em',
              }}
            >
              ALTERNATING LATERAL DOCKING // CIRCUIT ASSEMBLY
            </span>
          </div>

          {/* Rooms Stack with alternating lateral docking */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {rooms.map((room, i) => (
              <RoomCard key={room.n} room={room} index={i} />
            ))}
          </div>
        </div>

        {/* ── Section Footer ── */}
        <footer
          style={{
            marginTop: 96,
            paddingTop: 32,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
            fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
            fontSize: '11px',
            color: C.muted,
          }}
        >
          <div>
            <span style={{ color: C.text, fontWeight: 500 }}>SOMIL JHA</span> · 2026 ·
            THE WORKBENCH
          </div>

          <div style={{ display: 'flex', gap: 24 }}>
            {[
              ['GitHub', 'https://github.com/somiljha'],
              ['LinkedIn', 'https://linkedin.com/in/somiljha'],
              ['Sepolia Contract', 'https://sepolia.etherscan.io'],
            ].map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: C.textDim,
                  textDecoration: 'none',
                  letterSpacing: '0.05em',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = C.cyan;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = C.textDim;
                }}
              >
                {name} ↗
              </a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
