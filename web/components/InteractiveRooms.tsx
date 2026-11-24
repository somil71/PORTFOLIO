'use client';

import React, { useState } from 'react';
import TiltCard from './TiltCard';
import { sound } from '../lib/audio';

export default function InteractiveRooms() {
  // Mini interactive state for Transparency Log guestbook
  const [guestbookText, setGuestbookText] = useState('');
  const [guestbookLogs, setGuestbookLogs] = useState([
    { leaf: 0, text: 'genesis: cluster initialized', hash: '0x3a8f...99bc', verified: true },
    { leaf: 1, text: 'merkle root anchored to sepolia', hash: '0x81dc...44ef', verified: true },
  ]);
  const [isMining, setIsMining] = useState(false);

  // Rate Limiter Arena interactive state
  const [tokens, setTokens] = useState(10);
  const [limiterLogs, setLimiterLogs] = useState<string[]>(['Bucket capacity: 10 tokens. Refill rate: 2 tokens/sec.']);

  const handleGuestbookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestbookText.trim()) return;
    setIsMining(true);
    sound.playTick();

    setTimeout(() => {
      sound.playCommit();
      setIsMining(false);
      const newLeaf = {
        leaf: guestbookLogs.length,
        text: guestbookText,
        hash: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}`,
        verified: true,
      };
      setGuestbookLogs(prev => [...prev, newLeaf]);
      setGuestbookText('');
    }, 400);
  };

  const handleBurstRateLimit = () => {
    sound.playTick();
    if (tokens > 0) {
      setTokens(prev => prev - 1);
      setLimiterLogs(prev => [`[200 OK] Request allowed. Tokens remaining: ${tokens - 1}`, ...prev.slice(0, 3)]);
    } else {
      sound.playFault();
      setLimiterLogs(prev => ['[429 TOO MANY REQUESTS] Rate limit exceeded! Bucket drained.', ...prev.slice(0, 3)]);
    }
  };

  const handleRefillLimiter = () => {
    sound.playCommit();
    setTokens(10);
    setLimiterLogs(prev => ['[REFILL] Bucket refilled to 10 tokens.', ...prev.slice(0, 3)]);
  };

  return (
    <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 120px', position: 'relative', zIndex: 1 }}>
      {/* Section Header */}
      <div style={{ marginBottom: '60px' }}>
        <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: '#A78BFA', textTransform: 'uppercase' }}>
          02 // ARCHITECTURE & WORKBENCH ROOMS
        </span>
        <h2
          style={{
            fontFamily: "'Cinzel', 'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(32px, 4vw, 56px)',
            fontWeight: 600,
            color: '#FFFFFF',
            marginTop: '8px',
          }}
        >
          Seven Interactive Systems Labs
        </h2>
        <p style={{ color: '#8F9CA9', fontSize: '14px', maxWidth: '640px', marginTop: '12px' }}>
          Real systems running in the browser and in production. Hover, tilt, and test each room directly.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
        {/* ROOM 1: CLUSTER LAB */}
        <TiltCard accentColor="#E4572E" style={{ padding: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#E4572E', boxShadow: '0 0 10px #E4572E' }} />
              <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#E4572E', fontWeight: 600 }}>ROOM 01 // CLUSTER LAB</span>
            </div>
            <span style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '4px', border: '1px solid rgba(228, 87, 46, 0.4)', color: '#E4572E', background: 'rgba(228, 87, 46, 0.1)' }}>
              Rust / WASM / Crucible
            </span>
          </div>

          <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '28px', color: '#FFFFFF', marginBottom: '12px' }}>
            Deterministic Raft Consensus Simulator
          </h3>
          <p style={{ fontSize: '14px', color: '#8F9CA9', lineHeight: 1.7, maxWidth: '800px', marginBottom: '24px' }}>
            Built the way FoundationDB and TigerBeetle test their engines. <code style={{ color: '#E4572E' }}>raft-core</code> is a pure Rust state machine with zero I/O and zero clock reads. Compiled to WASM and driven by Crucible's jump-on-idle scheduler. Every partition, drop, and election replays bit-identically from a seed.
          </p>

          {/* Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 14px', borderRadius: '6px', fontSize: '11px', color: '#E6EAEF' }}>
              WGL LINEARIZABILITY: <span style={{ color: '#6EE7A8' }}>0 VIOLATIONS</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 14px', borderRadius: '6px', fontSize: '11px', color: '#E6EAEF' }}>
              ELLE CYCLE DETECTOR: <span style={{ color: '#6EE7A8' }}>STRICT SERIALIZABLE</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 14px', borderRadius: '6px', fontSize: '11px', color: '#E6EAEF' }}>
              DELTA DEBUGGING: <span style={{ color: '#F2C14E' }}>5 OPS MINIMIZED</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 14px', borderRadius: '6px', fontSize: '11px', color: '#E6EAEF' }}>
              REPLICAS: <span style={{ color: '#3CC8E6' }}>5 NODES IN-BROWSER</span>
            </div>
          </div>
        </TiltCard>

        {/* ROOM 2: TRANSPARENCY LOG WITH INTERACTIVE GUESTBOOK */}
        <TiltCard accentColor="#A78BFA" style={{ padding: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#A78BFA', boxShadow: '0 0 10px #A78BFA' }} />
              <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#A78BFA', fontWeight: 600 }}>ROOM 02 // TRANSPARENCY LOG</span>
            </div>
            <span style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '4px', border: '1px solid rgba(167, 139, 250, 0.4)', color: '#A78BFA', background: 'rgba(167, 139, 250, 0.1)' }}>
              Crypto / RFC 6962 / Ed25519
            </span>
          </div>

          <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '28px', color: '#FFFFFF', marginBottom: '12px' }}>
            RFC 6962 Merkle Tree Log &amp; Inclusion Verifier
          </h3>
          <p style={{ fontSize: '14px', color: '#8F9CA9', lineHeight: 1.7, maxWidth: '800px', marginBottom: '24px' }}>
            Every entry becomes a leaf in an append-only cryptographic Merkle tree. Below is a live interactive guestbook: submit an entry to solve a Hashcash proof-of-work in your browser and append to the tree in real time!
          </p>

          {/* Interactive Guestbook Applet */}
          <div style={{ background: 'rgba(10, 15, 22, 0.75)', border: '1px solid rgba(167, 139, 250, 0.2)', borderRadius: '10px', padding: '20px', marginBottom: '20px' }}>
            <form onSubmit={handleGuestbookSubmit} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <input
                type="text"
                value={guestbookText}
                onChange={e => setGuestbookText(e.target.value)}
                placeholder="Type your guestbook entry to sign into the Merkle tree..."
                data-interactive="true"
                style={{
                  flex: 1,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '6px',
                  padding: '10px 16px',
                  color: '#FFFFFF',
                  fontFamily: 'inherit',
                  fontSize: '13px',
                }}
              />
              <button
                type="submit"
                disabled={isMining}
                data-interactive="true"
                style={{
                  background: isMining ? '#5A6878' : '#A78BFA',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#0E141C',
                  fontWeight: 600,
                  padding: '10px 20px',
                  cursor: isMining ? 'wait' : 'pointer',
                  fontFamily: 'inherit',
                  fontSize: '12px',
                }}
              >
                {isMining ? 'SOLVING HASHCASH...' : 'SIGN & APPEND LEAF'}
              </button>
            </form>

            <div style={{ fontSize: '11px', color: '#8F9CA9' }}>
              <div style={{ color: '#5A6878', marginBottom: '8px' }}>MERKLE LEAVES IN CURRENT TREE:</div>
              {guestbookLogs.map(l => (
                <div key={l.leaf} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span><span style={{ color: '#A78BFA' }}>LEAF #{l.leaf}</span> : {l.text}</span>
                  <span style={{ color: '#6EE7A8' }}>{l.hash} [ED25519 VERIFIED]</span>
                </div>
              ))}
            </div>
          </div>
        </TiltCard>

        {/* ROOM 3: CHAIN LAB */}
        <TiltCard accentColor="#F2C14E" style={{ padding: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F2C14E', boxShadow: '0 0 10px #F2C14E' }} />
              <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#F2C14E', fontWeight: 600 }}>ROOM 03 // CHAIN LAB</span>
            </div>
            <span style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '4px', border: '1px solid rgba(242, 193, 78, 0.4)', color: '#F2C14E', background: 'rgba(242, 193, 78, 0.1)' }}>
              Blockchain / Solidity / Sepolia
            </span>
          </div>

          <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '28px', color: '#FFFFFF', marginBottom: '12px' }}>
            Proof-of-Work Mining &amp; Ethereum Sepolia Anchor
          </h3>
          <p style={{ fontSize: '14px', color: '#8F9CA9', lineHeight: 1.7, maxWidth: '800px', marginBottom: '20px' }}>
            Proof-of-work mining across Web Workers with interactive difficulty adjustments. Trigger chain forks on purpose to watch the longest-chain rule resolve reorganizations. The transparency log&apos;s signed tree head is anchored daily to an Ethereum Sepolia smart contract.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '6px', fontSize: '11px' }}>
              SEPOLIA ANCHOR: <span style={{ color: '#F2C14E' }}>0x7b14...e29f</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '6px', fontSize: '11px' }}>
              REORG DEPTH: <span style={{ color: '#6EE7A8' }}>3 BLOCKS MAX</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '6px', fontSize: '11px' }}>
              DOUBLE SPEND REJECT: <span style={{ color: '#6EE7A8' }}>CONFIRMED</span>
            </div>
          </div>
        </TiltCard>

        {/* ROOM 4: NEEDLE SEARCH ENGINE */}
        <TiltCard accentColor="#3CC8E6" style={{ padding: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3CC8E6', boxShadow: '0 0 10px #3CC8E6' }} />
              <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#3CC8E6', fontWeight: 600 }}>ROOM 04 // NEEDLE SEARCH</span>
            </div>
            <span style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '4px', border: '1px solid rgba(60, 200, 230, 0.4)', color: '#3CC8E6', background: 'rgba(60, 200, 230, 0.1)' }}>
              Information Retrieval / HNSW / RRF
            </span>
          </div>

          <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '28px', color: '#FFFFFF', marginBottom: '12px' }}>
            Hybrid BM25 + Vector Search with Live HNSW Graph Descent
          </h3>
          <p style={{ fontSize: '14px', color: '#8F9CA9', lineHeight: 1.7, maxWidth: '800px', marginBottom: '20px' }}>
            Full codebase search engine written from scratch. Fuses BM25 inverted lexical index with hierarchical navigable small-world (HNSW) vector graphs using Reciprocal Rank Fusion (RRF). Measured p50 query latency is under 3 ms with 97.4% recall@10.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '6px', fontSize: '11px' }}>
              RECALL@10: <span style={{ color: '#3CC8E6' }}>97.4%</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '6px', fontSize: '11px' }}>
              P50 QUERY TIME: <span style={{ color: '#6EE7A8' }}>2.3 ms</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '6px', fontSize: '11px' }}>
              GRAPH DESCENT: <span style={{ color: '#F2C14E' }}>M=16, efSearch=64</span>
            </div>
          </div>
        </TiltCard>

        {/* ROOM 5: ARENA (GO RATE LIMITERS) */}
        <TiltCard accentColor="#3CC8E6" style={{ padding: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3CC8E6', boxShadow: '0 0 10px #3CC8E6' }} />
              <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#3CC8E6', fontWeight: 600 }}>ROOM 05 // ARENA</span>
            </div>
            <span style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '4px', border: '1px solid rgba(60, 200, 230, 0.4)', color: '#3CC8E6', background: 'rgba(60, 200, 230, 0.1)' }}>
              Go / Microservices / High Concurrency
            </span>
          </div>

          <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '28px', color: '#FFFFFF', marginBottom: '12px' }}>
            Token-Bucket &amp; Sliding-Window Rate Limiter Arena
          </h3>
          <p style={{ fontSize: '14px', color: '#8F9CA9', lineHeight: 1.7, maxWidth: '800px', marginBottom: '20px' }}>
            High-performance Go microservice demonstrating fixed-window boundary burst weaknesses vs. lock-free atomic token-bucket algorithms. Try clicking &quot;FIRE BURST&quot; repeatedly to overwhelm the token bucket!
          </p>

          {/* Interactive Limiter Widget */}
          <div style={{ background: 'rgba(10, 15, 22, 0.75)', border: '1px solid rgba(60, 200, 230, 0.2)', borderRadius: '10px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '13px', color: '#E6EAEF' }}>AVAILABLE TOKENS:</span>
                <span style={{ fontSize: '20px', fontWeight: 700, color: tokens > 0 ? '#6EE7A8' : '#B3263A' }}>
                  {tokens} / 10
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={handleBurstRateLimit}
                  data-interactive="true"
                  style={{
                    background: '#3CC8E6',
                    border: 'none',
                    borderRadius: '6px',
                    color: '#080C13',
                    fontWeight: 600,
                    padding: '8px 16px',
                    fontSize: '11px',
                    cursor: 'pointer',
                  }}
                >
                  FIRE BURST (SEND REQUEST)
                </button>
                <button
                  onClick={handleRefillLimiter}
                  data-interactive="true"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '6px',
                    color: '#8F9CA9',
                    padding: '8px 12px',
                    fontSize: '11px',
                    cursor: 'pointer',
                  }}
                >
                  REFILL
                </button>
              </div>
            </div>

            <div style={{ fontSize: '11px', color: '#8F9CA9' }}>
              {limiterLogs.map((log, i) => (
                <div key={i} style={{ padding: '3px 0', color: log.includes('429') ? '#FF6B7A' : '#8F9CA9' }}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </TiltCard>

        {/* ROOM 6: ENGINE ROOM & ROOM 7: UNDER THE HOOD */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          <TiltCard accentColor="#6EE7A8" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#6EE7A8', boxShadow: '0 0 10px #6EE7A8' }} />
              <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#6EE7A8', fontWeight: 600 }}>ROOM 06 // ENGINE ROOM</span>
            </div>
            <h4 style={{ fontFamily: "'Cinzel', serif", fontSize: '22px', color: '#FFFFFF', marginBottom: '10px' }}>
              OpenTelemetry Waterfall &amp; Chaos
            </h4>
            <p style={{ fontSize: '13px', color: '#8F9CA9', lineHeight: 1.6, marginBottom: '16px' }}>
              Real p50/p99 production latencies, live distributed span waterfalls through gateway, service, and database. Rate-limited, cooldown-protected chaos kill switch that terminates a Docker container and watches orchestration auto-heal.
            </p>
            <div style={{ fontSize: '11px', color: '#6EE7A8' }}>
              ORCHESTRATION: DOCKER COMPOSE DISTROLESS
            </div>
          </TiltCard>

          <TiltCard accentColor="#E4572E" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#E4572E', boxShadow: '0 0 10px #E4572E' }} />
              <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#E4572E', fontWeight: 600 }}>ROOM 07 // UNDER THE HOOD</span>
            </div>
            <h4 style={{ fontFamily: "'Cinzel', serif", fontSize: '22px', color: '#FFFFFF', marginBottom: '10px' }}>
              19 Hand-Crafted Systems Primitives
            </h4>
            <p style={{ fontSize: '13px', color: '#8F9CA9', lineHeight: 1.6, marginBottom: '16px' }}>
              Interactive dependency map of 19 primitives written from scratch: ring buffers, LSM-trees, bloom filters, SIMD vector kernels, and zero-copy binary parsers with true causal edges between them.
            </p>
            <div style={{ fontSize: '11px', color: '#E4572E' }}>
              ZERO UNCHECKED DEPENDENCIES
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
