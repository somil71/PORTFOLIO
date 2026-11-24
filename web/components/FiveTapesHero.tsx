'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RaftTapeCluster, NodeState } from '../lib/consensus-engine';

interface FiveTapesHeroProps {
  onSwitchToClassic: () => void;
}

export default function FiveTapesHero({ onSwitchToClassic }: FiveTapesHeroProps) {
  const [seed, setSeed] = useState(42891);
  const [cluster, setCluster] = useState<RaftTapeCluster>(() => new RaftTapeCluster(42891));
  const [liveAriaMessage, setLiveAriaMessage] = useState('Cluster online. 5 nodes running.');
  const [eventsPerSec, setEventsPerSec] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Keep cluster ref for animation loop
  const clusterRef = useRef(cluster);
  clusterRef.current = cluster;

  const eventCounterRef = useRef({ count: 0, lastTime: performance.now() });

  const resetWithSeed = (newSeed: number) => {
    const c = new RaftTapeCluster(newSeed);
    setCluster(c);
    setSeed(newSeed);
    setLiveAriaMessage(`Cluster reset with seed ${newSeed}`);
  };

  useEffect(() => {
    let animId: number;
    let stepAccumulator = 0;

    const render = (time: number) => {
      const c = clusterRef.current;
      if (!isPaused) {
        stepAccumulator++;
        if (stepAccumulator % 4 === 0) {
          c.tick();
          eventCounterRef.current.count++;
        }
      }

      // Calculate events per second
      const now = performance.now();
      if (now - eventCounterRef.current.lastTime >= 1000) {
        setEventsPerSec(eventCounterRef.current.count);
        eventCounterRef.current.count = 0;
        eventCounterRef.current.lastTime = now;
      }

      // Draw canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawScene(ctx, canvas.width, canvas.height, c);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isPaused]);

  const drawScene = (ctx: CanvasRenderingContext2D, width: number, height: number, c: RaftTapeCluster) => {
    // Clear background: Pale tape stock
    ctx.fillStyle = '#DCE0D6';
    ctx.fillRect(0, 0, width, height);

    // Subtle paper fiber grain
    ctx.fillStyle = 'rgba(22, 32, 43, 0.02)';
    for (let i = 0; i < width; i += 24) {
      ctx.fillRect(i, 0, 1, height);
    }

    const tapeHeight = 72;
    const tapeSpacing = 28;
    const startY = 120;

    c.nodes.forEach((node, idx) => {
      const y = startY + idx * (tapeHeight + tapeSpacing);

      // Shadow under paper tape
      ctx.fillStyle = 'rgba(22, 32, 43, 0.08)';
      ctx.fillRect(40, y + 4, width - 80, tapeHeight);

      // Paper tape strip
      ctx.fillStyle = node.isCrashed ? '#D2D6CC' : '#F5F7F2';
      ctx.fillRect(40, y, width - 80, tapeHeight);

      // Sprocket holes along top and bottom
      ctx.fillStyle = '#DCE0D6';
      for (let x = 60; x < width - 80; x += 32) {
        ctx.fillRect(x, y + 6, 8, 8);
        ctx.fillRect(x, y + tapeHeight - 14, 8, 8);
      }

      // Replica metadata badge
      ctx.font = '300 12px "JetBrains Mono", monospace';
      ctx.fillStyle = node.isCrashed ? '#B3263A' : '#7B8794';
      ctx.fillText(`REPLICA 0${node.id}`, 90, y + 26);

      // Role stamp
      if (node.isCrashed) {
        ctx.fillStyle = '#B3263A';
        ctx.fillText('[STOPPED / FAULT]', 200, y + 26);
      } else if (node.role === 'Leader') {
        ctx.fillStyle = '#E4572E';
        ctx.fillText(`[LEADER / TERM ${node.term}]`, 200, y + 26);
      } else if (node.role === 'Candidate') {
        ctx.fillStyle = '#E4572E';
        ctx.fillText(`[CANDIDATE: ${node.votes.size}/5]`, 200, y + 26);
      } else {
        ctx.fillStyle = '#7B8794';
        ctx.fillText(`[FOLLOWER / TERM ${node.term}]`, 200, y + 26);
      }

      // Render tape character entries
      const visibleEntries = node.log.slice(Math.max(0, node.log.length - 42));
      let charX = 90;
      const charY = y + 52;

      ctx.font = '400 18px "JetBrains Mono", monospace';

      for (const entry of visibleEntries) {
        if (entry.isCommitted) {
          // Committed: Solid blue-black ink with slight bleed
          ctx.fillStyle = '#16202B';
        } else {
          // Uncommitted: Pencil grey
          ctx.fillStyle = '#7B8794';
        }
        ctx.fillText(entry.char, charX, charY);
        charX += 20;
      }
    });

    // Wire threads between tapes
    for (let i = 0; i < 4; i++) {
      const y1 = startY + i * (tapeHeight + tapeSpacing) + tapeHeight;
      const y2 = y1 + tapeSpacing;
      const isCut = c.isPartitioned(i + 1, i + 2);

      ctx.strokeStyle = isCut ? '#B3263A' : '#7B8794';
      ctx.setLineDash(isCut ? [4, 4] : []);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width / 2, y1);
      ctx.lineTo(width / 2, y2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleY = canvas.height / rect.height;
    const y = (e.clientY - rect.top) * scaleY;

    const tapeHeight = 72;
    const tapeSpacing = 28;
    const startY = 120;

    for (let i = 0; i < 5; i++) {
      const top = startY + i * (tapeHeight + tapeSpacing);
      const bottom = top + tapeHeight;
      if (y >= top && y <= bottom) {
        const nodeId = i + 1;
        cluster.toggleNodeCrash(nodeId);
        setLiveAriaMessage(`Toggled node ${nodeId}`);
        return;
      }
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: '#DCE0D6' }}>
      {/* Polite live region for screen readers */}
      <div role="status" aria-live="polite" className="sr-only">
        {liveAriaMessage}
      </div>

      {/* Top Header & Navigation HUD */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '24px 40px',
          borderBottom: '1px solid rgba(22, 32, 43, 0.1)',
        }}
      >
        <div>
          <h1 style={{ fontSize: '24px', letterSpacing: '0.08em', color: '#16202B', fontWeight: 300 }}>
            SOMIL JHA
          </h1>
          <p style={{ fontSize: '13px', color: '#7B8794', marginTop: '4px', letterSpacing: '0.04em' }}>
            DISTRIBUTED SYSTEMS // CONSENSUS // MERKLE LOGS // CRUCIBLE
          </p>
        </div>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontSize: '13px' }}>
          <span style={{ color: '#7B8794' }}>
            SPEED: <span style={{ color: '#16202B' }}>{eventsPerSec} ev/s</span>
          </span>
          <span style={{ color: '#7B8794' }}>
            SEED: <span style={{ color: '#16202B' }}>{seed}</span>
          </span>
          <button
            onClick={() => resetWithSeed(Math.floor(Math.random() * 90000) + 10000)}
            style={{
              padding: '6px 14px',
              background: 'transparent',
              border: '1px solid #7B8794',
              color: '#16202B',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: '12px',
            }}
          >
            REPLAY NEW SEED
          </button>
          <button
            onClick={onSwitchToClassic}
            style={{
              padding: '6px 14px',
              background: '#16202B',
              border: '1px solid #16202B',
              color: '#F5F7F2',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: '12px',
            }}
          >
            CLASSIC MODE
          </button>
        </div>
      </header>

      {/* Hero Canvas Area */}
      <main style={{ padding: '20px 40px' }}>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '13px', color: '#7B8794' }}>
            <span style={{ color: '#E4572E' }}>NOTE:</span> Click any tape to kill/revive a replica. Quorum is 3/5. Characters ink only when committed.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => {
                cluster.toggleNodeCrash(1);
                setLiveAriaMessage('Killed leader node 1');
              }}
              style={{
                background: 'transparent',
                border: '1px solid #B3263A',
                color: '#B3263A',
                padding: '4px 10px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              KILL LEADER
            </button>
            <button
              onClick={() => {
                cluster.toggleNodeCrash(3);
                cluster.toggleNodeCrash(4);
                cluster.toggleNodeCrash(5);
                setLiveAriaMessage('Killed 3 nodes - Quorum severed');
              }}
              style={{
                background: 'transparent',
                border: '1px solid #B3263A',
                color: '#B3263A',
                padding: '4px 10px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              BREAK QUORUM (KILL 3)
            </button>
            <button
              onClick={() => {
                cluster.initCluster();
                setLiveAriaMessage('Healed all replicas');
              }}
              style={{
                background: 'transparent',
                border: '1px solid #16202B',
                color: '#16202B',
                padding: '4px 10px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              HEAL ALL
            </button>
            <button
              onClick={() => setIsPaused(!isPaused)}
              style={{
                background: 'transparent',
                border: '1px solid #7B8794',
                color: '#16202B',
                padding: '4px 10px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              {isPaused ? 'RESUME' : 'PAUSE'}
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={1280}
          height={620}
          onClick={handleCanvasClick}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            border: '1px solid rgba(22, 32, 43, 0.15)',
            boxShadow: '0 4px 20px rgba(22, 32, 43, 0.05)',
            cursor: 'pointer',
          }}
        />

        {/* Live Cluster Event Log Feed */}
        <section
          style={{
            marginTop: '24px',
            padding: '16px 20px',
            backgroundColor: 'rgba(255, 255, 255, 0.4)',
            border: '1px solid rgba(22, 32, 43, 0.1)',
            fontSize: '12px',
            color: '#16202B',
          }}
        >
          <div style={{ color: '#7B8794', marginBottom: '8px', letterSpacing: '0.05em' }}>
            CLUSTER TELEMETRY STREAM (LAST 4 EVENTS)
          </div>
          {cluster.eventLogs.slice(-4).map((log, i) => (
            <div key={i} style={{ padding: '2px 0' }}>
              <span style={{ color: '#7B8794', marginRight: '10px' }}>T+{log.tick.toString().padStart(5, '0')}</span>
              <span>{log.description}</span>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
