'use client';

import React, { useState } from 'react';
import { sound } from '../lib/audio';

export default function RasterCompilerWorkbench() {
  const [cutIndex, setCutIndex] = useState(4);
  const [spillEnabled, setSpillEnabled] = useState(true);

  // Peak commit and latency based on actual Phase 7 results from PROJECT_M!
  const ramCommit = 218.37;
  const diskCommit = spillEnabled ? 168.03 : 218.37;
  const elapsed = spillEnabled ? '1,410 ms' : '323 ms';

  return (
    <div style={{ border: '1px solid var(--hairline)', background: 'var(--grey-1)', padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--acid)', fontWeight: 700, fontSize: '12px' }}>
              [RASTER-COMPILER]
            </span>
            <span style={{ color: 'var(--white)', fontSize: '12px' }}>
              MEMORY-BOUNDED ONNX EXECUTION PLANNER FOR GEO-TIFF RASTERS
            </span>
          </div>
          <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: 'var(--white)', marginTop: '8px' }}>
            Satellite Scene Planning (Sentinel-2 · 8192×8192 · 12 Bands · U-Net)
          </h4>
        </div>

        <div style={{ textAlign: 'right', fontSize: '10px', color: 'var(--grey-muted)' }}>
          <div>MEMORY CAP: <span style={{ color: 'var(--mint)' }}>128 MiB (JOB OBJECT)</span></div>
          <div>CORRECTNESS: <span style={{ color: 'var(--mint)' }}>0 DIFFERING FP32 VALUES</span></div>
          <div>ORCHESTRATOR: <span style={{ color: 'var(--acid)' }}>HYDROFLOW PERSISTENT WORKER</span></div>
        </div>
      </div>

      {/* Graph Cut Slider & Spill Toggle */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div style={{ border: '1px solid var(--hairline)', background: 'var(--black)', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--grey-muted)', marginBottom: '8px' }}>
            <span>GRAPH CUT SELECTOR (U-NET ENCODER/DECODER BOUNDARY)</span>
            <span style={{ color: 'var(--acid)' }}>CUT #{cutIndex} SELECTED</span>
          </div>

          <input
            type="range"
            min="1"
            max="16"
            value={cutIndex}
            onChange={e => {
              sound.playTick();
              setCutIndex(Number(e.target.value));
            }}
            style={{ width: '100%', accentColor: 'var(--acid)', cursor: 'pointer' }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--grey-muted)', marginTop: '6px' }}>
            <span>HEAD SUBGRAPH (CONV/MAXPOOL)</span>
            <span>BOUNDARY TENSOR (CONCAT)</span>
            <span>TAIL SUBGRAPH (CONVTRANSPOSE)</span>
          </div>
        </div>

        {/* Boundary Spill Mode Toggle */}
        <div style={{ border: '1px solid var(--hairline)', background: 'var(--black)', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)', letterSpacing: '0.1em' }}>
            BOUNDARY STORAGE MODE
          </div>
          <button
            onClick={() => {
              sound.playCommit();
              setSpillEnabled(prev => !prev);
            }}
            style={{
              background: spillEnabled ? 'var(--acid)' : 'transparent',
              color: spillEnabled ? 'var(--black)' : 'var(--white)',
              border: '1px solid var(--hairline-hi)',
              padding: '8px 12px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {spillEnabled ? 'BOUNDARY DISK SPILL: ACTIVE' : 'RAM ONLY PATH'}
          </button>
        </div>
      </div>

      {/* Memory Pressure Visualizer */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        <div style={{ border: '1px solid var(--hairline)', background: 'var(--black)', padding: '12px' }}>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)' }}>PEAK COMMITTED RAM</div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: spillEnabled ? 'var(--mint)' : 'var(--ember)', marginTop: '4px' }}>
            {diskCommit.toFixed(2)} MB
          </div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)', marginTop: '2px' }}>
            {spillEnabled ? '(-50.34 MB memory savings)' : '(High memory pressure)'}
          </div>
        </div>

        <div style={{ border: '1px solid var(--hairline)', background: 'var(--black)', padding: '12px' }}>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)' }}>SCHEDULED RUNTIME</div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--white)', marginTop: '4px' }}>
            {elapsed}
          </div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)', marginTop: '2px' }}>
            Tile size: 256x256 georeferenced
          </div>
        </div>

        <div style={{ border: '1px solid var(--hairline)', background: 'var(--black)', padding: '12px' }}>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)' }}>FP32 NUMERICAL ORACLE</div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--mint)', marginTop: '4px' }}>
            EXACT MATCH
          </div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)', marginTop: '2px' }}>
            Zero error vs full reference
          </div>
        </div>
      </div>
    </div>
  );
}
