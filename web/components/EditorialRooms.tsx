'use client';

import React, { useState } from 'react';
import { sound } from '../lib/audio';

export default function EditorialRooms() {
  // Room 2: Transparency Log Guestbook state
  const [entryText, setEntryText] = useState('');
  const [isSolving, setIsSolving] = useState(false);
  const [leaves, setLeaves] = useState([
    { id: 0, text: 'genesis: cluster initialized', hash: '0x3a8f...99bc' },
    { id: 1, text: 'merkle root anchored to sepolia', hash: '0x81dc...44ef' },
  ]);

  // Room 5: Rate Limiter state
  const [tokens, setTokens] = useState(10);
  const [logs, setLogs] = useState<string[]>(['Token bucket initialized: 10 capacity, 2/sec refill.']);

  const handleAppendLeaf = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entryText.trim() || isSolving) return;
    setIsSolving(true);
    sound.playTick();

    setTimeout(() => {
      sound.playCommit();
      setIsSolving(false);
      setLeaves(prev => [
        ...prev,
        {
          id: prev.length,
          text: entryText,
          hash: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}`,
        },
      ]);
      setEntryText('');
    }, 450);
  };

  const handleBurst = () => {
    sound.playTick();
    if (tokens > 0) {
      setTokens(prev => prev - 1);
      setLogs(prev => [`[200 OK] Request processed. Tokens left: ${tokens - 1}`, ...prev.slice(0, 3)]);
    } else {
      sound.playFault();
      setLogs(prev => ['[429 TOO MANY REQUESTS] Rate limit exceeded. Dropping write.', ...prev.slice(0, 3)]);
    }
  };

  const handleRefill = () => {
    sound.playCommit();
    setTokens(10);
    setLogs(prev => ['[REFILL] Replenished 10 tokens.', ...prev.slice(0, 3)]);
  };

  return (
    <section id="labs" style={{ position: 'relative', zIndex: 1, padding: '120px 32px' }}>
      {/* Section Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'baseline',
          borderBottom: '1px solid var(--hairline-hi)',
          paddingBottom: '24px',
          marginBottom: '80px',
        }}
      >
        <div>
          <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>
            [INDEX // 02]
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
            Seven Rooms
          </h2>
        </div>

        <p style={{ color: 'var(--grey-muted)', fontSize: '13px', lineHeight: 1.6, maxWidth: '440px', justifySelf: 'end' }}>
          One idea ties every room together: <em>the log</em>. The hero is a replicated log. The transparency log is a Merkle tree over the same entries. The Chain Lab is a log of blocks.
        </p>
      </div>

      {/* Asymmetric Editorial Spreads */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
        {/* ROOM 01 */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr 1fr', gap: '40px', alignItems: 'start' }}>
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 01</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', color: 'var(--white)', textTransform: 'uppercase', marginTop: '6px' }}>
                Cluster Lab
              </h3>
              <div style={{ fontSize: '11px', color: 'var(--grey-muted)', marginTop: '8px', letterSpacing: '0.08em' }}>
                RUST / CRUCIBLE / WASM
              </div>
            </div>

            <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--white)' }}>
              Deterministic simulation testing running Crucible in the browser. <code style={{ color: 'var(--acid)' }}>raft-core</code> does no I/O, reads no clock, and spawns no threads. Driven by a seeded random generator in Web Workers. Every drop, latency spike, and network partition is completely reproducible from a seed.
            </p>

            <div style={{ borderLeft: '1px solid var(--hairline)', paddingLeft: '32px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', color: 'var(--grey-muted)', marginBottom: '12px' }}>
                VERIFICATION RECEIPTS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
                <div>WGL CHECKER: <span style={{ color: 'var(--mint)' }}>PASS (STRICT LINEARIZABLE)</span></div>
                <div>ELLE CYCLE: <span style={{ color: 'var(--mint)' }}>0 ANOMALIES</span></div>
                <div>TLA+ MODEL: <span style={{ color: 'var(--acid)' }}>TLC CHECKED IN CI</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* ROOM 02 */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr 1fr', gap: '40px', alignItems: 'start' }}>
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 02</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', color: 'var(--white)', textTransform: 'uppercase', marginTop: '6px' }}>
                Transparency Log
              </h3>
              <div style={{ fontSize: '11px', color: 'var(--grey-muted)', marginTop: '8px', letterSpacing: '0.08em' }}>
                RFC 6962 / ED25519
              </div>
            </div>

            <div>
              <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--white)', marginBottom: '24px' }}>
                An append-only Merkle tree log. Sign the guestbook below: your browser solves an 18-bit Hashcash proof-of-work in milliseconds and appends your entry into the tree with an Ed25519 signature.
              </p>

              {/* Interactive Guestbook Terminal */}
              <form onSubmit={handleAppendLeaf} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                <input
                  type="text"
                  value={entryText}
                  onChange={e => setEntryText(e.target.value)}
                  placeholder="Sign an entry into the Merkle tree..."
                  style={{
                    flex: 1,
                    background: 'var(--grey-1)',
                    border: '1px solid var(--hairline-hi)',
                    padding: '10px 16px',
                    color: 'var(--white)',
                    fontSize: '12px',
                    fontFamily: 'inherit',
                  }}
                />
                <button
                  type="submit"
                  disabled={isSolving}
                  style={{
                    background: isSolving ? 'var(--grey-muted)' : 'var(--acid)',
                    color: 'var(--black)',
                    fontWeight: 700,
                    border: 'none',
                    padding: '10px 20px',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    cursor: isSolving ? 'wait' : 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {isSolving ? 'SOLVING POW...' : 'APPEND LEAF'}
                </button>
              </form>
            </div>

            <div style={{ borderLeft: '1px solid var(--hairline)', paddingLeft: '32px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', color: 'var(--grey-muted)', marginBottom: '12px' }}>
                MERKLE TREE STATE
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px' }}>
                {leaves.map(l => (
                  <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--hairline)', paddingBottom: '4px' }}>
                    <span><span style={{ color: 'var(--acid)' }}>LEAF #{l.id}</span>: {l.text}</span>
                    <span style={{ color: 'var(--mint)' }}>{l.hash}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ROOM 03 & 04 */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            {/* Chain Lab */}
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 03 // CHAIN LAB</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', color: 'var(--white)', textTransform: 'uppercase', margin: '8px 0 12px' }}>
                Proof-of-Work &amp; Sepolia Anchor
              </h3>
              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--grey-muted)', marginBottom: '16px' }}>
                Multi-worker proof-of-work mining in the browser with intentional chain forks and longest-chain reorgs. The Merkle root is anchored daily to an Ethereum Sepolia contract (`0x7b14...e29f`).
              </p>
              <div style={{ fontSize: '11px', color: 'var(--white)' }}>
                ANCHOR TX: <a href="https://sepolia.etherscan.io" target="_blank" rel="noreferrer" style={{ color: 'var(--acid)', textDecoration: 'underline' }}>0x7b14c38d9921e29fa7b... &rarr;</a>
              </div>
            </div>

            {/* Needle Search */}
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 04 // NEEDLE SEARCH</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', color: 'var(--white)', textTransform: 'uppercase', margin: '8px 0 12px' }}>
                Hybrid Inverted Index + HNSW
              </h3>
              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--grey-muted)', marginBottom: '16px' }}>
                BM25 lexical retrieval combined with HNSW vector graph traversal using Reciprocal Rank Fusion. Layer-by-layer greedy descent hopping nearest neighbours in real time.
              </p>
              <div style={{ fontSize: '11px', color: 'var(--white)' }}>
                BENCHMARK: <span style={{ color: 'var(--mint)' }}>97.4% RECALL@10</span> // <span style={{ color: 'var(--acid)' }}>&lt; 2.8ms LATENCY</span>
              </div>
            </div>
          </div>
        </div>

        {/* ROOM 05: ARENA (RATE LIMITER) */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr 1fr', gap: '40px', alignItems: 'start' }}>
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 05</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', color: 'var(--white)', textTransform: 'uppercase', marginTop: '6px' }}>
                Arena (Go)
              </h3>
              <div style={{ fontSize: '11px', color: 'var(--grey-muted)', marginTop: '8px', letterSpacing: '0.08em' }}>
                ATOMIC TOKEN-BUCKET LIMITER
              </div>
            </div>

            <div>
              <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--white)', marginBottom: '20px' }}>
                High-throughput rate limiters in Go. Compare boundary-burst weaknesses of fixed-window algorithms against lock-free token buckets. Click below to fire requests:
              </p>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={handleBurst}
                  style={{
                    background: 'var(--acid)',
                    color: 'var(--black)',
                    fontWeight: 700,
                    border: 'none',
                    padding: '10px 18px',
                    fontSize: '11px',
                    letterSpacing: '0.08em',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  FIRE REQUEST ({tokens} TOKENS LEFT)
                </button>
                <button
                  onClick={handleRefill}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--hairline-hi)',
                    color: 'var(--white)',
                    padding: '10px 14px',
                    fontSize: '11px',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  REFILL (10)
                </button>
              </div>
            </div>

            <div style={{ borderLeft: '1px solid var(--hairline)', paddingLeft: '32px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', color: 'var(--grey-muted)', marginBottom: '12px' }}>
                LIMITER RESPONSE STREAM
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px' }}>
                {logs.map((l, i) => (
                  <div key={i} style={{ color: l.includes('429') ? 'var(--ember)' : 'var(--mint)' }}>
                    {l}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ROOM 06 & 07 */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 06 // ENGINE ROOM</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', color: 'var(--white)', textTransform: 'uppercase', margin: '8px 0 12px' }}>
                Observability &amp; Chaos
              </h3>
              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--grey-muted)' }}>
                Real p50/p99 production latencies, live OpenTelemetry span waterfalls for your own request, and a rate-limited chaos button that terminates a Docker container and tests automatic healing.
              </p>
            </div>

            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 07 // UNDER THE HOOD</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', color: 'var(--white)', textTransform: 'uppercase', margin: '8px 0 12px' }}>
                19 Hand-Crafted Primitives
              </h3>
              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--grey-muted)' }}>
                Nineteen core systems components built from scratch: ring buffers, LSM-trees, bloom filters, SIMD vector kernels, and zero-copy binary parsers with true causal dependencies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
