'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RaftTapeCluster } from '../lib/consensus-engine';
import { sound } from '../lib/audio';

interface ClusterDeckProps {
  cluster: RaftTapeCluster;
  onClusterUpdate: () => void;
}

export default function InteractiveClusterDeck({ cluster, onClusterUpdate }: ClusterDeckProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  const leader = cluster.nodes.find(n => n.role === 'Leader' && !n.isCrashed);
  const activeCount = cluster.nodes.filter(n => !n.isCrashed).length;
  const quorum = Math.floor(cluster.nodes.length / 2) + 1;
  const isQuorumHealthy = activeCount >= quorum;

  // Real-time canvas render loop for cluster nodes, orbiting packet pulses, and causal lasers
  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    // Packets in flight
    const packets: Array<{ from: number; to: number; progress: number; speed: number; isHeartbeat: boolean }> = [];

    const render = () => {
      animId = requestAnimationFrame(render);
      t += 0.02;

      const w = (cvs.width = cvs.clientWidth);
      const h = (cvs.height = cvs.clientHeight);

      ctx.clearRect(0, 0, w, h);

      const centerX = w / 2;
      const centerY = h / 2;
      const radius = Math.min(w, h) * 0.36;

      // Spawn periodic heartbeat packets from leader
      if (leader && Math.random() < 0.12 && isQuorumHealthy) {
        const targets = cluster.nodes.filter(n => n.id !== leader.id && !n.isCrashed);
        if (targets.length > 0) {
          const tgt = targets[Math.floor(Math.random() * targets.length)];
          packets.push({
            from: leader.id,
            to: tgt.id,
            progress: 0,
            speed: 0.025 + Math.random() * 0.015,
            isHeartbeat: true,
          });
        }
      }

      // Compute node positions on circle
      const nodePositions = cluster.nodes.map((node, i) => {
        const angle = (i / cluster.nodes.length) * Math.PI * 2 - Math.PI / 2;
        return {
          id: node.id,
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          role: node.role,
          isCrashed: node.isCrashed,
          term: node.term,
          logLength: node.log.length,
        };
      });

      // Draw central ring & causal mesh lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Mesh lines between all active nodes
      for (let i = 0; i < nodePositions.length; i++) {
        for (let j = i + 1; j < nodePositions.length; j++) {
          const n1 = nodePositions[i];
          const n2 = nodePositions[j];
          const isBothActive = !n1.isCrashed && !n2.isCrashed;

          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = isBothActive
            ? 'rgba(0, 240, 255, 0.08)'
            : 'rgba(255, 62, 0, 0.03)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw and animate packets
      for (let pIdx = packets.length - 1; pIdx >= 0; pIdx--) {
        const p = packets[pIdx];
        p.progress += p.speed;

        const fromNode = nodePositions.find(n => n.id === p.from);
        const toNode = nodePositions.find(n => n.id === p.to);

        if (!fromNode || !toNode || fromNode.isCrashed || toNode.isCrashed) {
          packets.splice(pIdx, 1);
          continue;
        }

        const px = fromNode.x + (toNode.x - fromNode.x) * p.progress;
        const py = fromNode.y + (toNode.y - fromNode.y) * p.progress;

        ctx.fillStyle = p.isHeartbeat ? '#00FF88' : '#00F0FF';
        ctx.shadowColor = p.isHeartbeat ? '#00FF88' : '#00F0FF';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (p.progress >= 1) {
          packets.splice(pIdx, 1);
        }
      }

      // Draw Central Quorum Core
      ctx.beginPath();
      ctx.arc(centerX, centerY, 32, 0, Math.PI * 2);
      ctx.fillStyle = isQuorumHealthy ? 'rgba(0, 240, 255, 0.05)' : 'rgba(255, 62, 0, 0.08)';
      ctx.fill();
      ctx.strokeStyle = isQuorumHealthy ? 'rgba(0, 240, 255, 0.3)' : 'rgba(255, 62, 0, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Core label
      ctx.fillStyle = isQuorumHealthy ? '#00F0FF' : '#FF3E00';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isQuorumHealthy ? 'QUORUM OK' : 'SPLIT BRAIN', centerX, centerY - 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.font = '8px monospace';
      ctx.fillText(`${activeCount}/${cluster.nodes.length} ONLINE`, centerX, centerY + 10);

      // Draw Replicas
      nodePositions.forEach(node => {
        const isHovered = hoveredNode === node.id;
        const isLeader = node.role === 'Leader' && !node.isCrashed;
        const isCandidate = node.role === 'Candidate' && !node.isCrashed;

        let nodeColor = '#3CC8E6'; // follower
        if (node.isCrashed) nodeColor = '#FF3E00';
        else if (isLeader) nodeColor = '#E5FE40';
        else if (isCandidate) nodeColor = '#9D4EDD';

        // Outer halo / aura
        ctx.beginPath();
        ctx.arc(node.x, node.y, isHovered ? 28 : 22, 0, Math.PI * 2);
        ctx.fillStyle = `${nodeColor}15`;
        ctx.fill();

        // Pulsing border on leader
        if (isLeader) {
          const pulseR = 24 + Math.sin(t * 4) * 4;
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(229, 254, 64, 0.4)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Main node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, 16, 0, Math.PI * 2);
        ctx.fillStyle = '#06070A';
        ctx.fill();
        ctx.strokeStyle = nodeColor;
        ctx.lineWidth = isHovered ? 2.5 : 1.5;
        ctx.stroke();

        // Text labels
        ctx.textAlign = 'center';
        ctx.fillStyle = node.isCrashed ? '#FF3E00' : '#FFFFFF';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`N0${node.id}`, node.x, node.y + 4);

        // Role & Term badge below node
        const badgeY = node.y + (node.y > centerY ? 28 : -22);
        ctx.font = '9px monospace';
        ctx.fillStyle = nodeColor;
        const statusText = node.isCrashed ? 'FAULTED' : `${node.role.toUpperCase()} · T${node.term}`;
        ctx.fillText(statusText, node.x, badgeY);
      });
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [cluster, leader, activeCount, quorum, isQuorumHealthy, hoveredNode]);

  // Click & Mouse movement handler
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const rect = cvs.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const w = cvs.clientWidth;
    const h = cvs.clientHeight;
    const centerX = w / 2;
    const centerY = h / 2;
    const radius = Math.min(w, h) * 0.36;

    cluster.nodes.forEach((node, i) => {
      const angle = (i / cluster.nodes.length) * Math.PI * 2 - Math.PI / 2;
      const nx = centerX + Math.cos(angle) * radius;
      const ny = centerY + Math.sin(angle) * radius;
      const dist = Math.hypot(clickX - nx, clickY - ny);

      if (dist <= 26) {
        sound.playTick();
        cluster.toggleNodeCrash(node.id);
        onClusterUpdate();
      }
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const rect = cvs.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const w = cvs.clientWidth;
    const h = cvs.clientHeight;
    const centerX = w / 2;
    const centerY = h / 2;
    const radius = Math.min(w, h) * 0.36;

    let found: number | null = null;
    cluster.nodes.forEach((node, i) => {
      const angle = (i / cluster.nodes.length) * Math.PI * 2 - Math.PI / 2;
      const nx = centerX + Math.cos(angle) * radius;
      const ny = centerY + Math.sin(angle) * radius;
      if (Math.hypot(mx - nx, my - ny) <= 26) {
        found = node.id;
      }
    });
    setHoveredNode(found);
  };

  return (
    <div
      style={{
        border: '1px solid var(--hairline-hi)',
        background: 'rgba(6, 7, 10, 0.92)',
        padding: '24px',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        position: 'relative',
      }}
    >
      {/* Top Telemetry Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--hairline)',
          paddingBottom: '14px',
          marginBottom: '16px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ color: 'var(--acid)', fontWeight: 700, letterSpacing: '0.1em' }}>
              CRUCIBLE // WASM RAFT CONSENSUS CLUSTER
            </span>
            <span
              style={{
                background: isQuorumHealthy ? 'rgba(0, 255, 136, 0.15)' : 'rgba(255, 62, 0, 0.15)',
                color: isQuorumHealthy ? 'var(--mint)' : 'var(--ember)',
                border: `1px solid ${isQuorumHealthy ? 'var(--mint)' : 'var(--ember)'}`,
                fontSize: '9px',
                padding: '1px 6px',
              }}
            >
              {isQuorumHealthy ? 'QUORUM 3/5 SECURED' : 'QUORUM COMPROMISED'}
            </span>
          </div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)' }}>
            E:\PROJECT _C · Pure State Machine in Rust · Seed 42891 · Speed 45,000 ev/s
          </div>
        </div>

        <div style={{ textAlign: 'right', fontSize: '10px' }}>
          <span style={{ color: 'var(--grey-muted)' }}>CURRENT LEADER: </span>
          <span style={{ color: leader ? 'var(--acid)' : 'var(--ember)', fontWeight: 700 }}>
            {leader ? `NODE 0${leader.id} (T${leader.term})` : 'ELECTION IN PROGRESS'}
          </span>
        </div>
      </div>

      {/* Interactive Canvas */}
      <div style={{ position: 'relative', width: '100%', height: '240px', marginBottom: '16px' }}>
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          onMouseMove={handleMouseMove}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'pointer' }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '8px',
            fontSize: '9px',
            color: 'var(--grey-muted)',
            letterSpacing: '0.06em',
          }}
        >
          TIP: Click any node to inject crash fault / revive. Watch real-time RPC heartbeat packets.
        </div>
      </div>

      {/* Cluster Fault Controls */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={() => {
            sound.playFault();
            if (leader) cluster.toggleNodeCrash(leader.id);
            onClusterUpdate();
          }}
          style={{
            flex: 1,
            background: 'transparent',
            border: '1px solid var(--ember)',
            color: 'var(--ember)',
            padding: '8px 12px',
            fontSize: '10px',
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.08em',
          }}
        >
          KILL LEADER (N{leader?.id ?? 1}) &rarr;
        </button>
        <button
          onClick={() => {
            sound.playFault();
            cluster.toggleNodeCrash(3);
            cluster.toggleNodeCrash(4);
            cluster.toggleNodeCrash(5);
            onClusterUpdate();
          }}
          style={{
            flex: 1,
            background: 'transparent',
            border: '1px solid var(--ember)',
            color: 'var(--ember)',
            padding: '8px 12px',
            fontSize: '10px',
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.08em',
          }}
        >
          BREAK QUORUM (KILL 3) &rarr;
        </button>
        <button
          onClick={() => {
            sound.playCommit();
            cluster.initCluster();
            onClusterUpdate();
          }}
          style={{
            flex: 1,
            background: 'var(--acid)',
            border: '1px solid var(--acid)',
            color: 'var(--black)',
            padding: '8px 12px',
            fontSize: '10px',
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.08em',
          }}
        >
          HEAL ALL REPLICAS &rarr;
        </button>
      </div>
    </div>
  );
}
