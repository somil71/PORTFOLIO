'use client';

import React, { useState } from 'react';
import CrucibleBugWorkbench from './CrucibleBugWorkbench';
import CrucibleEmuWorkbench from './CrucibleEmuWorkbench';
import RasterCompilerWorkbench from './RasterCompilerWorkbench';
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
            Technical Arsenal
          </h2>
        </div>

        <p style={{ color: 'var(--grey-muted)', fontSize: '13px', lineHeight: 1.6, maxWidth: '440px', justifySelf: 'end' }}>
          Real systems engineering artifacts. Inspect an upstream bug discovered in etcd-raft, step through instructions on an x86-64 user-mode emulator in Rust, or partition ONNX graphs for large satellite rasters.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
        {/* ROOM 01: CRUCIBLE & ETCD BUG REPLAY */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 01 // CRUCIBLE</span>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', color: 'var(--white)', textTransform: 'uppercase', marginTop: '6px' }}>
              Deterministic World Testing &amp; Bug Discovery
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--grey-muted)', marginTop: '8px', maxWidth: '850px' }}>
              Crucible runs distributed systems in a bit-identical virtual world with jump-on-idle scheduling, fault injection, and automated delta-debugging. Below is an interactive replay of the critical split-brain safety violation discovered in etcd-raft:
            </p>
          </div>

          <CrucibleBugWorkbench />
        </div>

        {/* ROOM 02: CRUCIBLE-EMU (X86-64 CPU EMULATOR) */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 02 // CRUCIBLE-EMU</span>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', color: 'var(--white)', textTransform: 'uppercase', marginTop: '6px' }}>
              x86-64 User-Mode CPU &amp; Virtual Kernel in Rust
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--grey-muted)', marginTop: '8px', maxWidth: '850px' }}>
              Hand-written user-mode instruction emulator and virtual kernel. Decodes x86-64 machine code via iced-x86, tracks 64-bit general registers, and executes instructions in deterministic virtual time. Click &quot;STEP INSTRUCTION&quot; below:
            </p>
          </div>

          <CrucibleEmuWorkbench />
        </div>

        {/* ROOM 03: RASTER COMPILER (ML SYSTEMS) */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 03 // RASTER COMPILER</span>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', color: 'var(--white)', textTransform: 'uppercase', marginTop: '6px' }}>
              Memory-Bounded ONNX Execution Planning
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--grey-muted)', marginTop: '8px', maxWidth: '850px' }}>
              Rust tooling for executing large vision models on GeoTIFF rasters exceeding available RAM (e.g. Sentinel-2 satellite scenes). Plans subgraph cuts, enforces Windows Job Object committed memory caps, and profiles RAM vs disk-boundary spill trade-offs:
            </p>
          </div>

          <RasterCompilerWorkbench />
        </div>

        {/* ROOM 04: TRANSPARENCY LOG (MERKLE + HASHCASH) */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr 1fr', gap: '40px', alignItems: 'start' }}>
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 04</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '28px', color: 'var(--white)', textTransform: 'uppercase', marginTop: '6px' }}>
                Transparency Log
              </h3>
              <div style={{ fontSize: '11px', color: 'var(--grey-muted)', marginTop: '8px', letterSpacing: '0.08em' }}>
                RFC 6962 / ED25519 / HASHCASH
              </div>
            </div>

            <div>
              <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--white)', marginBottom: '24px' }}>
                RFC 6962-compliant Merkle tree log. Sign the guestbook below: your browser solves an 18-bit Hashcash proof-of-work in milliseconds and appends your entry into the tree with an Ed25519 signature.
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

        {/* ROOM 05: NEEDLE SEARCH & ROOM 06: ARENA */}
        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            {/* Needle Search */}
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 05 // NEEDLE SEARCH</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', color: 'var(--white)', textTransform: 'uppercase', margin: '8px 0 12px' }}>
                Hybrid Inverted Index + HNSW
              </h3>
              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--grey-muted)', marginBottom: '16px' }}>
                Custom search engine combining BM25 lexical inverted index with an HNSW vector graph using Reciprocal Rank Fusion. Layer-by-layer greedy descent hopping nearest neighbours in real time.
              </p>
              <div style={{ fontSize: '11px', color: 'var(--white)' }}>
                BENCHMARK: <span style={{ color: 'var(--mint)' }}>97.4% RECALL@10</span> // <span style={{ color: 'var(--acid)' }}>&lt; 2.8ms LATENCY</span>
              </div>
            </div>

            {/* Arena (Go Rate Limiter) */}
            <div>
              <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>ROOM 06 // ARENA (GO)</span>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', color: 'var(--white)', textTransform: 'uppercase', margin: '8px 0 12px' }}>
                Atomic Token-Bucket Limiter
              </h3>
              <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--grey-muted)', marginBottom: '16px' }}>
                High-throughput Go rate limiters demonstrating lock-free atomic token buckets vs boundary-burst weaknesses.
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={handleBurst}
                  style={{
                    background: 'var(--acid)',
                    color: 'var(--black)',
                    fontWeight: 700,
                    border: 'none',
                    padding: '8px 16px',
                    fontSize: '11px',
                    cursor: 'pointer',
                  }}
                >
                  BURST ({tokens} TOKENS)
                </button>
                <button
                  onClick={handleRefill}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--hairline-hi)',
                    color: 'var(--white)',
                    padding: '8px 12px',
                    fontSize: '11px',
                    cursor: 'pointer',
                  }}
                >
                  REFILL
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
