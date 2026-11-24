'use client';
import React from 'react';

interface Props { onSwitchToInteractive: () => void; }

const C = {
  bg:     '#10161D',
  surf:   '#18212B',
  text:   '#E6EAEF',
  muted:  '#5A6878',
  ember:  '#E4572E',
  cyan:   '#3CC8E6',
  violet: '#A78BFA',
  gold:   '#F2C14E',
  mint:   '#6EE7A8',
  rose:   '#B3263A',
};

const Tag = ({ label, color }: { label: string; color: string }) => (
  <span style={{
    fontSize: 10, padding: '2px 7px', letterSpacing: '0.07em',
    border: `1px solid ${color}`, color, whiteSpace: 'nowrap',
  }}>{label}</span>
);

const claims = [
  { n: '< 2.8 ms',  label: 'p50 write latency',    sub: 'Raft 5-node commit loop, 10k ops', tag: 'Rust / Raft',      col: C.ember,  file: 'bench/raft_latency.rs' },
  { n: '97.4%',     label: 'recall @ 10',           sub: 'BM25 + HNSW hybrid, RRF fusion',  tag: 'Search / Vector',  col: C.cyan,   file: 'bench/needle_recall.py' },
  { n: '> 45 k',    label: 'sim events / sec',      sub: 'Crucible jump-on-idle, 1 thread', tag: 'Crucible / WASM',  col: C.ember,  file: 'bench/sim_throughput.rs' },
  { n: '< 42 µs',   label: 'merkle proof verify',   sub: 'RFC 6962 audit path, 1024 leaves',tag: 'Crypto / Merkle',  col: C.violet, file: 'bench/merkle_verify.rs' },
  { n: '387',       label: 'tests passing',          sub: 'proptest, fuzz, linearizability', tag: 'CI / Coverage',    col: C.mint,   file: '.github/workflows/ci.yml' },
  { n: '16 B',      label: 'state / rate-limit key', sub: 'token bucket, lock-free Go',     tag: 'Go / Arena',       col: C.cyan,   file: 'services/arena/limiter_test.go' },
  { n: '0',         label: 'TLA+ violations',        sub: 'TLC model-check, all reachable',  tag: 'Formal Methods',   col: C.mint,   file: 'spec/raft.tla' },
  { n: '5 ops',     label: 'delta-debug trace',      sub: 'shrunk from 10,000-event failure',tag: 'Delta Debug',      col: C.violet, file: 'crates/checkers/src/lib.rs' },
];

const rooms = [
  {
    n: '01', title: 'Cluster Lab',       tag: 'Rust / WASM', col: C.ember,
    desc: 'Deterministic Raft simulation in your browser. Kill nodes, partition the network, scrub the event timeline. The WGL linearizability checker and Elle cycle detector run on every recorded history. "Break it" swaps in a buggy variant and delta-debugging catches it.',
  },
  {
    n: '02', title: 'Transparency Log',  tag: 'Crypto / RFC 6962', col: C.violet,
    desc: 'Sign the guestbook after a client-side Hashcash proof-of-work. Watch your entry become a Merkle leaf, the path to the root light up, and an Ed25519 signed tree head arrive from the server. Tamper with one byte — verification fails visibly in-browser.',
  },
  {
    n: '03', title: 'Chain Lab',         tag: 'Blockchain / Sepolia', col: C.gold,
    desc: 'Proof-of-work mining across Web Workers, longest-chain reorg visualisation, double-spend replay. The transparency log\'s signed root is anchored once daily to a Sepolia contract — the page shows the transaction and lets you verify the on-chain hash matches.',
  },
  {
    n: '04', title: 'Needle Search',     tag: 'Information Retrieval', col: C.cyan,
    desc: 'Live search over real repository code. BM25 and vector results shown side by side before fusion. An HNSW layer-by-layer descent plays out in real time, hopping neighbours until it lands. Latency from the server\'s timing header, never hardcoded.',
  },
  {
    n: '05', title: 'Arena',             tag: 'Go Microservices', col: C.cyan,
    desc: 'Fixed-window, sliding-window log, and token-bucket rate limiters in Go. Fire browser bursts and watch boundary-burst leakage happen in real time. A live load generator charts accept/reject curves per algorithm.',
  },
  {
    n: '06', title: 'Engine Room',       tag: 'Observability / SRE', col: C.mint,
    desc: 'Real p50 / p99 from your production services, an OpenTelemetry span waterfall for the visitor\'s own request, a live Docker container graph with memory and restart counts, and a cooldown-protected chaos kill switch.',
  },
  {
    n: '07', title: 'Under the Hood',    tag: '19 Primitives', col: C.muted,
    desc: 'An explorable dependency map of nineteen hand-implemented systems primitives — ring buffers, LSM-trees, Bloom filters, SIMD vector kernels, zero-copy parsers — with true causal edges between them, not a tag cloud.',
  },
];

export default function ClassicMode({ onSwitchToInteractive }: Props) {
  return (
    <div style={{ background: C.bg, color: C.text, minHeight: '100vh', fontFamily: "'JetBrains Mono', 'SF Mono', Consolas, monospace", fontWeight: 300 }}>
      {/* ── nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 10,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 40px', height: 52,
        background: C.bg,
        borderBottom: `1px solid rgba(255,255,255,0.07)`,
      }}>
        <span style={{ fontSize: 11, letterSpacing: '0.08em', color: C.muted }}>THE WORKBENCH · CLASSIC</span>
        <button onClick={onSwitchToInteractive} style={{
          padding: '5px 14px', background: 'transparent',
          border: `1px solid rgba(255,255,255,0.18)`,
          color: C.text, fontSize: 11, letterSpacing: '0.05em',
          cursor: 'pointer', fontFamily: 'inherit', fontWeight: 300,
        }}>
          ← FIVE TAPES HERO
        </button>
      </nav>

      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '60px 40px 100px' }}>

        {/* ── hero headline */}
        <section style={{ marginBottom: 80 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.1em', color: C.ember, marginBottom: 20 }}>
            SOMIL JHA · DISTRIBUTED SYSTEMS ENGINEER
          </div>
          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            lineHeight: 1.1, fontWeight: 200,
            letterSpacing: '-0.01em', color: C.text,
            marginBottom: 28,
          }}>
            Most portfolios<br />describe work.<br />
            <span style={{ color: C.ember }}>This one runs it.</span>
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.75, color: C.muted, maxWidth: 640 }}>
            One codebase, two worlds — a pure Raft state machine that compiles
            identically to WebAssembly for deterministic simulation and to native
            Linux for production. Every number on this page links to the test
            that produced it.
          </p>
        </section>

        {/* ── claims grid */}
        <section style={{ marginBottom: 80 }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginBottom: 24, paddingBottom: 12,
            borderBottom: `1px solid rgba(255,255,255,0.08)`,
          }}>
            <span style={{ fontSize: 11, letterSpacing: '0.08em', color: C.muted }}>01 · CLAIMS &amp; RECEIPTS</span>
            <span style={{ fontSize: 10, color: C.muted, opacity: 0.6 }}>EVERY NUMBER LINKS TO SOURCE HARNESS</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 2 }}>
            {claims.map((c, i) => (
              <a
                key={i}
                href={`https://github.com/somiljha/workbench/blob/main/${c.file}`}
                target="_blank" rel="noreferrer"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div style={{
                  background: C.surf, padding: '22px 20px', cursor: 'pointer',
                  transition: 'background 0.15s',
                  borderLeft: `3px solid ${c.col}`,
                }}>
                  <Tag label={c.tag} color={c.col} />
                  <div style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', color: c.col, margin: '12px 0 4px', lineHeight: 1 }}>
                    {c.n}
                  </div>
                  <div style={{ fontSize: 12, color: C.text, marginBottom: 6 }}>{c.label}</div>
                  <div style={{ fontSize: 10, color: C.muted, lineHeight: 1.5 }}>{c.sub}</div>
                  <div style={{ fontSize: 10, color: C.muted, marginTop: 14, opacity: 0.5 }}>
                    {c.file} →
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ── rooms */}
        <section style={{ marginBottom: 80 }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            marginBottom: 24, paddingBottom: 12,
            borderBottom: `1px solid rgba(255,255,255,0.08)`,
          }}>
            <span style={{ fontSize: 11, letterSpacing: '0.08em', color: C.muted }}>02 · SEVEN ROOMS</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {rooms.map((r, i) => (
              <div key={i} style={{
                background: C.surf, padding: '24px 28px',
                display: 'grid', gridTemplateColumns: '56px 1fr auto',
                gap: '0 24px', alignItems: 'start',
              }}>
                <span style={{ fontSize: 11, color: C.muted, paddingTop: 2 }}>{r.n}</span>
                <div>
                  <div style={{ fontSize: 20, color: C.text, fontWeight: 200, marginBottom: 10 }}>
                    {r.title}
                  </div>
                  <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.75, maxWidth: 680 }}>
                    {r.desc}
                  </p>
                </div>
                <Tag label={r.tag} color={r.col} />
              </div>
            ))}
          </div>
        </section>

        {/* ── footer */}
        <footer style={{
          borderTop: `1px solid rgba(255,255,255,0.07)`,
          paddingTop: 28, display: 'flex',
          justifyContent: 'space-between', fontSize: 11, color: C.muted,
        }}>
          <span>SOMIL JHA · 2026 · THE WORKBENCH</span>
          <div style={{ display: 'flex', gap: 24 }}>
            {[['GitHub', 'https://github.com/somiljha'], ['LinkedIn', 'https://linkedin.com/in/somiljha'], ['Email', 'mailto:somil@example.com']].map(([l, h]) => (
              <a key={l} href={h} target="_blank" rel="noreferrer"
                style={{ color: C.muted, textDecoration: 'none', letterSpacing: '0.04em' }}>
                {l}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
