'use client';

import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../lib/audio';

export default function NeurotechEegWorkbench() {
  const [filterEnabled, setFilterEnabled] = useState(true);
  const [subject, setSubject] = useState('sub-004');
  const [samplingRate] = useState(250); // Hz
  const [activeBand, setActiveBand] = useState<'alpha' | 'beta' | 'theta' | 'gamma'>('alpha');
  const [artifactTriggered, setArtifactTriggered] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeStepRef = useRef(0);

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const channels = [
      { name: 'Fp1-Cz', baseFreq: 1.2, amp: 22, color: '#E5FE40' },
      { name: 'Fp2-Cz', baseFreq: 1.4, amp: 20, color: '#00F0FF' },
      { name: 'C3-A1', baseFreq: 10.5, amp: 35, color: '#3CC8E6' },
      { name: 'C4-A2', baseFreq: 10.2, amp: 32, color: '#9D4EDD' },
      { name: 'O1-Pz', baseFreq: 9.8, amp: 45, color: '#FF3E00' },
      { name: 'O2-Pz', baseFreq: 10.0, amp: 44, color: '#00FF88' },
    ];

    const render = () => {
      animId = requestAnimationFrame(render);
      timeStepRef.current += 0.04;
      const t = timeStepRef.current;

      const w = cvs.width;
      const h = cvs.height;
      ctx.fillStyle = 'rgba(6, 7, 10, 0.15)';
      ctx.fillRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const chHeight = h / channels.length;

      channels.forEach((ch, idx) => {
        const yCenter = idx * chHeight + chHeight / 2;

        // Baseline rule
        ctx.beginPath();
        ctx.moveTo(0, yCenter);
        ctx.lineTo(w, yCenter);
        ctx.stroke();

        // Channel label
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.font = '9px monospace';
        ctx.fillText(ch.name, 8, yCenter - 8);

        // Compute signal waveform
        ctx.beginPath();
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 1.2;

        for (let x = 0; x < w; x += 3) {
          const sampleT = t - (w - x) * 0.015;
          // Composite EEG: Alpha (10Hz) + Theta (6Hz) + Beta (20Hz) + noise
          let yVal =
            Math.sin(sampleT * ch.baseFreq * 2) * ch.amp * 0.3 +
            Math.sin(sampleT * 10.2) * (ch.name.startsWith('O') ? 18 : 6) +
            Math.sin(sampleT * 22.0) * 3 +
            (Math.random() - 0.5) * 4;

          // If artifact is triggered and frontal channel
          if (artifactTriggered && ch.name.startsWith('Fp')) {
            const artifactOffset = Math.exp(-Math.pow((x - w * 0.75) / 30, 2)) * 60;
            if (!filterEnabled) {
              yVal += artifactOffset; // raw blink spike
            } else {
              yVal += artifactOffset * 0.08; // ICA filtered!
            }
          }

          const y = yCenter + yVal;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [filterEnabled, artifactTriggered]);

  const handleBlinkArtifact = () => {
    sound.playFault();
    setArtifactTriggered(true);
    setTimeout(() => setArtifactTriggered(false), 2400);
  };

  const handleToggleFilter = () => {
    sound.playCommit();
    setFilterEnabled(prev => !prev);
  };

  return (
    <div
      style={{
        border: '1px solid var(--hairline-hi)',
        background: 'rgba(6, 7, 10, 0.92)',
        padding: '24px',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
      }}
    >
      {/* Header bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          borderBottom: '1px solid var(--hairline)',
          paddingBottom: '14px',
          marginBottom: '16px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ color: 'var(--acid)', fontWeight: 700, letterSpacing: '0.1em' }}>
              OPENNEURO // 16-CH EEG SPECTRAL DSP
            </span>
            <span
              style={{
                background: filterEnabled ? 'rgba(0, 255, 136, 0.15)' : 'rgba(255, 62, 0, 0.15)',
                color: filterEnabled ? 'var(--mint)' : 'var(--ember)',
                border: `1px solid ${filterEnabled ? 'var(--mint)' : 'var(--ember)'}`,
                fontSize: '9px',
                padding: '1px 6px',
              }}
            >
              ICA FILTER: {filterEnabled ? 'ACTIVE (ARTIFACT-REJECT)' : 'BYPASS (RAW BLINK)'}
            </span>
          </div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)' }}>
            E:\OpenNeuro_EEG · BIDS Dataset {subject} · {samplingRate} Hz Fs · 10-20 Montage
          </div>
        </div>

        {/* Band power selector */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {(['theta', 'alpha', 'beta', 'gamma'] as const).map(b => (
            <button
              key={b}
              onClick={() => {
                sound.playTick();
                setActiveBand(b);
              }}
              style={{
                background: activeBand === b ? 'var(--acid)' : 'transparent',
                color: activeBand === b ? 'var(--black)' : 'var(--grey-muted)',
                border: '1px solid var(--hairline)',
                padding: '3px 8px',
                fontSize: '9px',
                cursor: 'pointer',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Multichannel Oscilloscope Canvas */}
      <div style={{ marginBottom: '16px', position: 'relative' }}>
        <canvas
          ref={canvasRef}
          width={540}
          height={200}
          style={{ width: '100%', height: '200px', display: 'block', background: '#05070a' }}
        />
        {artifactTriggered && (
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: filterEnabled ? 'rgba(0, 255, 136, 0.2)' : 'rgba(255, 62, 0, 0.25)',
              border: `1px solid ${filterEnabled ? 'var(--mint)' : 'var(--ember)'}`,
              color: filterEnabled ? 'var(--mint)' : 'var(--ember)',
              padding: '4px 10px',
              fontSize: '10px',
              letterSpacing: '0.08em',
              fontWeight: 700,
            }}
          >
            {filterEnabled ? 'OCULAR BLINK SUPPRESSED (-28 dB)' : 'RAW BLINK SPIKE DETECTED (+140 μV)'}
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
        <button
          onClick={handleBlinkArtifact}
          style={{
            flex: 1,
            background: 'rgba(255, 62, 0, 0.15)',
            border: '1px solid var(--ember)',
            color: 'var(--ember)',
            padding: '8px 12px',
            fontSize: '10px',
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.08em',
          }}
        >
          TRIGGER OCULAR BLINK ARTIFACT &rarr;
        </button>
        <button
          onClick={handleToggleFilter}
          style={{
            flex: 1,
            background: filterEnabled ? 'var(--acid)' : 'transparent',
            border: '1px solid var(--acid)',
            color: filterEnabled ? 'var(--black)' : 'var(--acid)',
            padding: '8px 12px',
            fontSize: '10px',
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.08em',
          }}
        >
          {filterEnabled ? 'BYPASS ICA FILTER (SHOW RAW NOISE)' : 'ENABLE ICA FILTER (PURGE NOISE)'}
        </button>
      </div>

      {/* Spectral Power Distribution */}
      <div
        style={{
          borderTop: '1px solid var(--hairline)',
          paddingTop: '12px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px',
          textAlign: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: '9px', color: 'var(--grey-muted)' }}>DELTA (0.5-4Hz)</div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--white)', marginTop: '2px' }}>14.2 μV²</div>
        </div>
        <div>
          <div style={{ fontSize: '9px', color: 'var(--grey-muted)' }}>THETA (4-8Hz)</div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--cyan)', marginTop: '2px' }}>8.9 μV²</div>
        </div>
        <div>
          <div style={{ fontSize: '9px', color: 'var(--grey-muted)' }}>ALPHA (8-13Hz)</div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--acid)', marginTop: '2px' }}>48.7 μV² (PEAK)</div>
        </div>
        <div>
          <div style={{ fontSize: '9px', color: 'var(--grey-muted)' }}>BETA (13-30Hz)</div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--mint)', marginTop: '2px' }}>6.1 μV²</div>
        </div>
      </div>
    </div>
  );
}
