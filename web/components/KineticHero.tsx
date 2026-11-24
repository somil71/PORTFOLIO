'use client';

import React, { useEffect, useState, useRef } from 'react';
import { RaftTapeCluster } from '../lib/consensus-engine';
import { sound } from '../lib/audio';

interface KineticHeroProps {
  cluster: RaftTapeCluster;
  onClusterUpdate: () => void;
}

export default function KineticHero({ cluster, onClusterUpdate }: KineticHeroProps) {
  const [typedTitle, setTypedTitle] = useState('DISTRIBUTED SYSTEMS // CONSENSUS ENGINE // WASM');
  const [clusterLog, setClusterLog] = useState<string[]>([]);
  const [activeLeader, setActiveLeader] = useState<number>(1);
  const [selectedNode, setSelectedNode] = useState<number | null>(null);

  // Mouse tilt for hero title
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 16;
      const y = (e.clientY / innerHeight - 0.5) * -16;
      setMouseTilt({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Update cluster state loop
  useEffect(() => {
    const interval = setInterval(() => {
      cluster.tick();
      onClusterUpdate();

      const leader = cluster.nodes.find(n => n.role === 'Leader' && !n.isCrashed);
      if (leader) {
        setActiveLeader(leader.id);
      }

      setClusterLog(cluster.eventLogs.slice(-4).map(l => `T+${l.tick.toString().padStart(4, '0')} : ${l.description}`));
    }, 120);

    return () => clearInterval(interval);
  }, [cluster, onClusterUpdate]);

  const handleKillLeader = () => {
    sound.playFault();
    cluster.toggleNodeCrash(activeLeader);
    onClusterUpdate();
  };

  const handleBreakQuorum = () => {
    sound.playFault();
    cluster.toggleNodeCrash(3);
    cluster.toggleNodeCrash(4);
    cluster.toggleNodeCrash(5);
    onClusterUpdate();
  };

  const handleHealAll = () => {
    sound.playCommit();
    cluster.initCluster();
    onClusterUpdate();
  };

  const handleNodeClick = (nodeId: number) => {
    sound.playTick();
    cluster.toggleNodeCrash(nodeId);
    onClusterUpdate();
  };

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 60px',
        zIndex: 1,
      }}
    >
      {/* Upper Status Tag */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: '999px',
          background: 'rgba(60, 200, 230, 0.08)',
          border: '1px solid rgba(60, 200, 230, 0.25)',
          color: '#3CC8E6',
          fontSize: '11px',
          letterSpacing: '0.12em',
          marginBottom: '28px',
        }}
      >
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#3CC8E6', animation: 'pulseLed 1.8s infinite' }} />
        CRUCIBLE WASM CLUSTER SIMULATOR // ONLINE
      </div>

      {/* Massive Monumental Kinetic Heading with 3D Tilt */}
      <div
        style={{
          transform: `perspective(1000px) rotateX(${mouseTilt.y}deg) rotateY(${mouseTilt.x}deg)`,
          transition: 'transform 0.15s ease-out',
          textAlign: 'center',
          marginBottom: '20px',
        }}
      >
        <h1
          style={{
            fontFamily: "'Cinzel', 'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(52px, 8.5vw, 118px)',
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: '0.04em',
            background: 'linear-gradient(180deg, #FFFFFF 20%, #A0B2C6 80%, #526274 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 10px 40px rgba(0, 0, 0, 0.8)',
          }}
        >
          SOMIL JHA
        </h1>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 'clamp(12px, 1.6vw, 16px)',
            color: '#3CC8E6',
            letterSpacing: '0.22em',
            marginTop: '16px',
            textTransform: 'uppercase',
            opacity: 0.9,
          }}
        >
          {typedTitle}
        </div>
      </div>

      {/* Subtitle statement */}
      <p
        style={{
          maxWidth: '680px',
          textAlign: 'center',
          fontSize: '15px',
          lineHeight: 1.7,
          color: '#8F9CA9',
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 300,
          marginBottom: '48px',
        }}
      >
        Most portfolios describe work. <span style={{ color: '#E4572E', fontWeight: 500 }}>This one runs it.</span> Below is a deterministic 5-replica consensus cluster running in your browser. Break quorums, inject network partitions, or trigger instant failovers.
      </p>

      {/* ── Holographic Consensus Lab Interactive Visualizer ── */}
      <div
        style={{
          width: '100%',
          maxWidth: '1080px',
          background: 'linear-gradient(180deg, rgba(20, 29, 41, 0.75), rgba(10, 15, 23, 0.9))',
          border: '1px solid rgba(60, 200, 230, 0.2)',
          borderRadius: '16px',
          padding: '28px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(60, 200, 230, 0.08)',
          backdropFilter: 'blur(16px)',
          marginBottom: '40px',
        }}
      >
        {/* Lab Top Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '16px',
            marginBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#E4572E', boxShadow: '0 0 10px #E4572E' }} />
            <span style={{ fontSize: '12px', fontWeight: 500, color: '#E6EAEF', letterSpacing: '0.08em' }}>
              RAFT CLUSTER TOPOLOGY (N=5, QUORUM=3)
            </span>
          </div>

          {/* Fault Injection Buttons */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handleKillLeader}
              data-interactive="true"
              style={{
                background: 'rgba(228, 87, 46, 0.15)',
                border: '1px solid #E4572E',
                color: '#E4572E',
                padding: '6px 14px',
                borderRadius: '6px',
                fontSize: '11px',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
              }}
            >
              KILL LEADER (N{activeLeader})
            </button>
            <button
              onClick={handleBreakQuorum}
              data-interactive="true"
              style={{
                background: 'rgba(179, 38, 58, 0.15)',
                border: '1px solid #B3263A',
                color: '#FF6B7A',
                padding: '6px 14px',
                borderRadius: '6px',
                fontSize: '11px',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
              }}
            >
              SEVER QUORUM (KILL 3)
            </button>
            <button
              onClick={handleHealAll}
              data-interactive="true"
              style={{
                background: 'rgba(110, 231, 168, 0.15)',
                border: '1px solid #6EE7A8',
                color: '#6EE7A8',
                padding: '6px 14px',
                borderRadius: '6px',
                fontSize: '11px',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
              }}
            >
              HEAL CLUSTER
            </button>
          </div>
        </div>

        {/* 5 Holographic Replica Nodes */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
            marginBottom: '24px',
          }}
        >
          {cluster.nodes.map(node => {
            const isLeader = node.role === 'Leader' && !node.isCrashed;
            const isCrashed = node.isCrashed;

            let borderColor = isLeader ? '#E4572E' : isCrashed ? '#B3263A' : 'rgba(60, 200, 230, 0.3)';
            let bgColor = isLeader ? 'rgba(228, 87, 46, 0.12)' : isCrashed ? 'rgba(179, 38, 58, 0.12)' : 'rgba(20, 30, 42, 0.6)';

            return (
              <div
                key={node.id}
                onClick={() => handleNodeClick(node.id)}
                data-interactive="true"
                style={{
                  padding: '16px',
                  borderRadius: '10px',
                  border: `1.5px solid ${borderColor}`,
                  backgroundColor: bgColor,
                  boxShadow: isLeader ? '0 0 20px rgba(228, 87, 46, 0.3)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
                    NODE 0{node.id}
                  </span>
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: isCrashed ? '#B3263A' : isLeader ? '#E4572E' : '#6EE7A8',
                      boxShadow: isCrashed ? '0 0 8px #B3263A' : isLeader ? '0 0 10px #E4572E' : '0 0 6px #6EE7A8',
                    }}
                  />
                </div>

                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    color: isCrashed ? '#FF6B7A' : isLeader ? '#E4572E' : '#3CC8E6',
                    marginBottom: '6px',
                  }}
                >
                  {isCrashed ? '[FAULTED / OFF]' : isLeader ? '[LEADER / PRIMARY]' : '[FOLLOWER]'}
                </div>

                <div style={{ fontSize: '10px', color: '#8F9CA9', display: 'flex', justifyContent: 'space-between' }}>
                  <span>TERM: T{node.term}</span>
                  <span>LOG: #{node.log.length - 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Replicated Stream Log */}
        <div
          style={{
            background: 'rgba(8, 12, 18, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '8px',
            padding: '14px 18px',
            fontSize: '11px',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <div style={{ color: '#5A6878', marginBottom: '6px', display: 'flex', justifyContent: 'space-between' }}>
            <span>RAFT EVENT STREAM (REAL-TIME CASUAL ORDER)</span>
            <span style={{ color: '#6EE7A8' }}>LINEARIZABLE (WGL PASS)</span>
          </div>
          {clusterLog.map((log, i) => (
            <div key={i} style={{ color: i === clusterLog.length - 1 ? '#3CC8E6' : '#8F9CA9', padding: '2px 0' }}>
              {log}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator prompt */}
      <a
        href="#telemetry"
        data-interactive="true"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: '#5A6878',
          textDecoration: 'none',
          fontSize: '11px',
          letterSpacing: '0.12em',
          marginTop: '12px',
          transition: 'color 0.2s',
        }}
      >
        <span>SCROLL FOR VERIFIED SYSTEM RECEIPTS</span>
        <span style={{ fontSize: '16px', animation: 'bounce 1.5s infinite' }}>↓</span>
      </a>
    </section>
  );
}
