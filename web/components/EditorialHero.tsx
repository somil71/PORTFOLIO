'use client';

import React, { useState, useEffect } from 'react';
import { RaftTapeCluster } from '../lib/consensus-engine';
import { sound } from '../lib/audio';

interface HeroProps {
  cluster: RaftTapeCluster;
  onUpdate: () => void;
}

export default function EditorialHero({ cluster, onUpdate }: HeroProps) {
  const [activeLeader, setActiveLeader] = useState(1);
  const [quorumBroken, setQuorumBroken] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // Tick consensus cluster loop
  useEffect(() => {
    const timer = setInterval(() => {
      cluster.tick();
      onUpdate();

      const leader = cluster.nodes.find(n => n.role === 'Leader' && !n.isCrashed);
      if (leader) setActiveLeader(leader.id);

      const activeNodes = cluster.nodes.filter(n => !n.isCrashed).length;
      setQuorumBroken(activeNodes < 3);
    }, 110);

    return () => clearInterval(timer);
  }, [cluster, onUpdate]);

  const handleKillLeader = () => {
    sound.playFault();
    cluster.toggleNodeCrash(activeLeader);
    onUpdate();
  };

  const handleBreakQuorum = () => {
    sound.playFault();
    cluster.toggleNodeCrash(3);
    cluster.toggleNodeCrash(4);
    cluster.toggleNodeCrash(5);
    onUpdate();
  };

  const handleHealAll = () => {
    sound.playCommit();
    cluster.initCluster();
    onUpdate();
  };

  const activeCount = cluster.nodes.filter(n => !n.isCrashed).length;

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '110px 32px 40px',
        borderBottom: '1px solid var(--hairline)',
        zIndex: 1,
      }}
    >
      {/* ── Top Statement & Coordinates ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'baseline',
          borderBottom: '1px solid var(--hairline)',
          paddingBottom: '20px',
          marginBottom: '32px',
        }}
      >
        <div>
          <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: 'var(--acid)' }}>
            [MANIFESTO // 2026]
          </span>
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(18px, 2.8vw, 36px)',
              fontWeight: 400,
              color: 'var(--white)',
              lineHeight: 1.25,
              marginTop: '6px',
            }}
          >
            MOST PORTFOLIOS DESCRIBE WORK. <br />
            <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: 'var(--acid)', fontSize: '1.25em' }}>
              This one runs it.
            </span>
          </div>
        </div>

        <div style={{ textAlign: 'right', fontSize: '10px', letterSpacing: '0.12em', color: 'var(--grey-muted)' }}>
          <div>LOCATION: 28.5355° N, 77.3910° E</div>
          <div>TARGET: WASM / LINUX ELF / DISTRIBUTED CORE</div>
          <div>SEED: #{cluster.seed}</div>
        </div>
      </div>

      {/* ── Monumental Full-Bleed Name ── */}
      <div style={{ overflow: 'hidden', margin: '20px 0 40px' }}>
        <h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(68px, 16vw, 240px)',
            fontWeight: 800,
            lineHeight: 0.85,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            color: 'var(--white)',
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            userSelect: 'none',
          }}
        >
          <span>S</span>
          <span>O</span>
          <span>M</span>
          <span>I</span>
          <span>L</span>
          <span style={{ color: 'var(--acid)' }}>.</span>
          <span>J</span>
          <span>H</span>
          <span>A</span>
        </h1>
      </div>

      {/* ── Interactive 5-Channel Consensus Stream ── */}
      <div
        style={{
          border: '1px solid var(--hairline)',
          backgroundColor: 'var(--grey-1)',
          marginBottom: '28px',
        }}
      >
        {/* Stream Header & Controls */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 20px',
            borderBottom: '1px solid var(--hairline)',
            fontSize: '11px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: 'var(--acid)', fontWeight: 700 }}>[STREAM 00]</span>
            <span style={{ color: 'var(--white)' }}>REPLICATED RAFT LOG // FIVE PARALLEL CHANNELS</span>
            <span style={{ color: activeCount >= 3 ? 'var(--mint)' : 'var(--ember)' }}>
              {activeCount >= 3 ? '● QUORUM ACTIVE' : '✖ QUORUM SEVERED'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleKillLeader}
              style={{
                background: 'transparent',
                border: '1px solid var(--ember)',
                color: 'var(--ember)',
                padding: '5px 12px',
                fontSize: '10px',
                fontFamily: 'inherit',
                cursor: 'pointer',
                letterSpacing: '0.08em',
              }}
            >
              FAULT LEADER (N{activeLeader})
            </button>
            <button
              onClick={handleBreakQuorum}
              style={{
                background: 'transparent',
                border: '1px solid var(--ember)',
                color: 'var(--ember)',
                padding: '5px 12px',
                fontSize: '10px',
                fontFamily: 'inherit',
                cursor: 'pointer',
                letterSpacing: '0.08em',
              }}
            >
              SEVER QUORUM (KILL 3)
            </button>
            <button
              onClick={handleHealAll}
              style={{
                background: 'var(--acid)',
                border: '1px solid var(--acid)',
                color: 'var(--black)',
                fontWeight: 700,
                padding: '5px 14px',
                fontSize: '10px',
                fontFamily: 'inherit',
                cursor: 'pointer',
                letterSpacing: '0.08em',
              }}
            >
              RESTORE ALL
            </button>
          </div>
        </div>

        {/* The 5 Channel Streams */}
        <div>
          {cluster.nodes.map(node => {
            const isLeader = node.role === 'Leader' && !node.isCrashed;
            const isCrashed = node.isCrashed;
            const logEntries = node.log.slice(Math.max(1, node.log.length - 28));

            return (
              <div
                key={node.id}
                onClick={() => {
                  sound.playTick();
                  cluster.toggleNodeCrash(node.id);
                  onUpdate();
                }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '140px 1fr',
                  alignItems: 'center',
                  padding: '10px 20px',
                  borderBottom: '1px solid var(--hairline)',
                  backgroundColor: isCrashed ? 'rgba(255, 62, 0, 0.05)' : isLeader ? 'rgba(229, 254, 64, 0.04)' : 'transparent',
                  cursor: 'pointer',
                  transition: 'background-color 0.15s',
                }}
              >
                {/* Node Metadata Column */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      backgroundColor: isCrashed ? 'var(--ember)' : isLeader ? 'var(--acid)' : 'var(--mint)',
                    }}
                  />
                  <span style={{ fontWeight: 700, color: isLeader ? 'var(--acid)' : 'var(--white)' }}>
                    CHANNEL 0{node.id}
                  </span>
                  <span style={{ color: 'var(--grey-muted)', fontSize: '9px' }}>
                    {isCrashed ? '[FAULT]' : isLeader ? '[LEAD]' : '[FOL]'}
                  </span>
                </div>

                {/* Log Stream Characters */}
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '14px',
                    letterSpacing: '0.12em',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                  }}
                >
                  {isCrashed ? (
                    <span style={{ color: 'var(--ember)' }} className="glitch-text">
                      ERR_BUS_FAULT // UNREACHABLE // LOG_HALTED_AT_INDEX_#{node.log.length} // MEM_DUMP_0x{node.id}F99A
                    </span>
                  ) : quorumBroken ? (
                    <span style={{ color: 'var(--grey-muted)' }}>
                      {logEntries.map(e => e.char).join('')}
                      <span style={{ color: 'var(--acid)', animation: 'glitchFlicker 0.4s infinite' }}> █ [WAITING_FOR_QUORUM_MAJORITY]</span>
                    </span>
                  ) : (
                    <span>
                      {logEntries.map((e, idx) => (
                        <span
                          key={idx}
                          style={{
                            color: e.isCommitted ? 'var(--white)' : 'var(--grey-muted)',
                            fontWeight: e.isCommitted ? 500 : 300,
                          }}
                        >
                          {e.char}
                        </span>
                      ))}
                      <span style={{ color: isLeader ? 'var(--acid)' : 'transparent' }}>█</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Bottom Footnote Bar ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--grey-muted)', letterSpacing: '0.08em' }}>
        <span>CLICK ANY CHANNEL TO TOGGLE FAULT INJECTION</span>
        <a href="#receipts" style={{ color: 'var(--white)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>SCROLL FOR 08 VERIFIED TEST RECEIPTS</span>
          <span style={{ color: 'var(--acid)' }}>&darr;</span>
        </a>
      </div>
    </section>
  );
}
