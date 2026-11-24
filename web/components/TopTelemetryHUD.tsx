'use client';

import React, { useEffect, useState, useRef } from 'react';
import { sound } from '../lib/audio';

interface TopHUDProps {
  onSwitchToTeletype?: () => void;
  clusterState?: {
    term: number;
    activeNodes: number;
    committed: number;
    seed: number;
  };
}

export default function TopTelemetryHUD({ onSwitchToTeletype, clusterState }: TopHUDProps) {
  const [fps, setFps] = useState(60);
  const [soundActive, setSoundActive] = useState(false);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    let animId: number;
    const calcFps = () => {
      frameCount.current++;
      const now = performance.now();
      if (now - lastTime.current >= 1000) {
        setFps(Math.round((frameCount.current * 1000) / (now - lastTime.current)));
        frameCount.current = 0;
        lastTime.current = now;
      }
      animId = requestAnimationFrame(calcFps);
    };
    animId = requestAnimationFrame(calcFps);
    return () => cancelAnimationFrame(animId);
  }, []);

  const toggleSound = () => {
    const next = sound.toggle();
    setSoundActive(next);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '10px 24px',
        background: 'rgba(14, 20, 28, 0.75)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '999px',
        boxShadow: '0 12px 36px rgba(0, 0, 0, 0.45), 0 0 20px rgba(60, 200, 230, 0.1)',
        color: '#E6EAEF',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11px',
        letterSpacing: '0.06em',
        maxWidth: '95vw',
        whiteSpace: 'nowrap',
      }}
    >
      {/* Brand & Identity */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#6EE7A8', boxShadow: '0 0 8px #6EE7A8' }} />
        <span style={{ fontWeight: 500, letterSpacing: '0.1em', color: '#FFFFFF' }}>SOMIL JHA</span>
        <span style={{ color: '#5A6878' }}>//</span>
        <span style={{ color: '#3CC8E6', opacity: 0.9 }}>THE WORKBENCH</span>
      </div>

      <div style={{ width: '1px', height: '16px', backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Live Cluster Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ color: '#8F9CA9' }}>
          TERM <span style={{ color: '#E4572E' }}>T{clusterState?.term ?? 1}</span>
        </span>
        <span style={{ color: '#8F9CA9' }}>
          NODES <span style={{ color: '#6EE7A8' }}>{clusterState?.activeNodes ?? 5}/5 ONLINE</span>
        </span>
        <span style={{ color: '#8F9CA9' }}>
          COMMITTED <span style={{ color: '#F2C14E' }}>{clusterState?.committed ?? 28}</span>
        </span>
      </div>

      <div style={{ width: '1px', height: '16px', backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Telemetry (FPS & Sound) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ color: '#5A6878' }}>
          {fps} <span style={{ fontSize: '9px' }}>FPS</span>
        </span>
        <button
          onClick={toggleSound}
          data-interactive="true"
          style={{
            background: soundActive ? 'rgba(60, 200, 230, 0.2)' : 'transparent',
            border: `1px solid ${soundActive ? '#3CC8E6' : 'rgba(255, 255, 255, 0.15)'}`,
            color: soundActive ? '#3CC8E6' : '#8F9CA9',
            padding: '3px 10px',
            borderRadius: '999px',
            cursor: 'pointer',
            fontSize: '10px',
            fontFamily: 'inherit',
            transition: 'all 0.2s',
          }}
        >
          SOUND: {soundActive ? 'ON' : 'OFF'}
        </button>
      </div>

      {onSwitchToTeletype && (
        <>
          <div style={{ width: '1px', height: '16px', backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />
          <button
            onClick={onSwitchToTeletype}
            data-interactive="true"
            style={{
              background: 'rgba(228, 87, 46, 0.15)',
              border: '1px solid rgba(228, 87, 46, 0.4)',
              color: '#E4572E',
              padding: '4px 12px',
              borderRadius: '999px',
              cursor: 'pointer',
              fontSize: '10px',
              fontFamily: 'inherit',
              transition: 'all 0.2s',
            }}
          >
            RAW TAPE MODE
          </button>
        </>
      )}
    </header>
  );
}
