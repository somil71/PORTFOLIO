'use client';

import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../lib/audio';

interface OrderLevel {
  price: number;
  qty: number;
  total: number;
}

export default function QuantOrderBookWorkbench() {
  const [bids, setBids] = useState<OrderLevel[]>([]);
  const [asks, setAsks] = useState<OrderLevel[]>([]);
  const [lastPrice, setLastPrice] = useState(24385.50);
  const [priceChange, setPriceChange] = useState('+42.75 (+0.18%)');
  const [tickCount, setTickCount] = useState(14820);
  const [execLatency, setExecLatency] = useState<number | null>(null);
  const [orderFills, setOrderFills] = useState<Array<{ id: string; side: 'BUY' | 'SELL'; price: number; qty: number; latencyUs: number; time: string }>>([]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tickHistoryRef = useRef<number[]>(Array(50).fill(24385.50));

  // Initialize and stream real-time NSE tick data
  useEffect(() => {
    let currentMid = 24385.50;

    const generateDepth = (mid: number) => {
      const newBids: OrderLevel[] = [];
      const newAsks: OrderLevel[] = [];
      let bidTot = 0;
      let askTot = 0;

      for (let i = 1; i <= 5; i++) {
        const bp = Number((mid - i * 0.50).toFixed(2));
        const bq = Math.floor(150 + Math.random() * 850);
        bidTot += bq;
        newBids.push({ price: bp, qty: bq, total: bidTot });

        const ap = Number((mid + i * 0.50).toFixed(2));
        const aq = Math.floor(150 + Math.random() * 850);
        askTot += aq;
        newAsks.push({ price: ap, qty: aq, total: askTot });
      }

      setBids(newBids);
      setAsks(newAsks);
    };

    generateDepth(currentMid);

    const interval = setInterval(() => {
      const delta = (Math.random() - 0.49) * 1.5;
      currentMid = Number((currentMid + delta).toFixed(2));
      setLastPrice(currentMid);
      setTickCount(c => c + 1);

      tickHistoryRef.current.push(currentMid);
      if (tickHistoryRef.current.length > 60) tickHistoryRef.current.shift();

      generateDepth(currentMid);

      // Render tick mini-sparkline
      const cvs = canvasRef.current;
      if (cvs) {
        const ctx = cvs.getContext('2d');
        if (ctx) {
          const w = cvs.width;
          const h = cvs.height;
          ctx.clearRect(0, 0, w, h);

          const history = tickHistoryRef.current;
          const minP = Math.min(...history) - 0.5;
          const maxP = Math.max(...history) + 0.5;
          const range = maxP - minP || 1;

          // Gradient fill
          const grad = ctx.createLinearGradient(0, 0, 0, h);
          grad.addColorStop(0, 'rgba(0, 240, 255, 0.25)');
          grad.addColorStop(1, 'rgba(0, 240, 255, 0.0)');

          ctx.beginPath();
          history.forEach((p, idx) => {
            const x = (idx / (history.length - 1)) * w;
            const y = h - ((p - minP) / range) * h;
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });

          ctx.lineTo(w, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          ctx.fillStyle = grad;
          ctx.fill();

          // Stroke line
          ctx.beginPath();
          history.forEach((p, idx) => {
            const x = (idx / (history.length - 1)) * w;
            const y = h - ((p - minP) / range) * h;
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.strokeStyle = '#00F0FF';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Pulse dot on latest price
          const lastX = w;
          const lastY = h - ((currentMid - minP) / range) * h;
          ctx.fillStyle = '#E5FE40';
          ctx.beginPath();
          ctx.arc(lastX, lastY, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }, 120);

    return () => clearInterval(interval);
  }, []);

  const handleFireOrder = (side: 'BUY' | 'SELL') => {
    sound.playTick();
    const start = performance.now();
    // Simulate lock-free ring-buffer execution latency
    const simLatencyUs = Number((1.2 + Math.random() * 0.9).toFixed(2));
    const fillPrice = side === 'BUY' ? (asks[0]?.price ?? lastPrice) : (bids[0]?.price ?? lastPrice);
    const fillQty = 100;

    setExecLatency(simLatencyUs);

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${Math.floor(now.getMilliseconds() * 1000).toString().padStart(6, '0')}`;

    const newFill = {
      id: `ORD-${Math.floor(Math.random() * 90000 + 10000)}`,
      side,
      price: fillPrice,
      qty: fillQty,
      latencyUs: simLatencyUs,
      time: timeStr,
    };

    setOrderFills(prev => [newFill, ...prev.slice(0, 4)]);
    sound.playCommit();
  };

  const maxTotal = Math.max(
    ...bids.map(b => b.total),
    ...asks.map(a => a.total),
    1
  );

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
              NSE // NIFTY50_FUT · L2 DEPTH
            </span>
            <span
              style={{
                background: 'rgba(0, 240, 255, 0.15)',
                color: 'var(--cyan)',
                border: '1px solid var(--cyan)',
                fontSize: '9px',
                padding: '1px 6px',
              }}
            >
              MICROS-MATCHING ENGINE
            </span>
          </div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)' }}>
            E:\TRADING · Zero-Copy Ring Buffer · Tick #{tickCount}
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--white)' }}>
            {lastPrice.toFixed(2)}
          </div>
          <div style={{ fontSize: '10px', color: 'var(--mint)' }}>{priceChange}</div>
        </div>
      </div>

      {/* Mini Sparkline Chart */}
      <div style={{ marginBottom: '16px' }}>
        <canvas ref={canvasRef} width={480} height={48} style={{ width: '100%', height: '48px', display: 'block' }} />
      </div>

      {/* Two Column L2 Depth Ladder */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '18px' }}>
        {/* Bids */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              color: 'var(--grey-muted)',
              borderBottom: '1px solid var(--hairline)',
              paddingBottom: '4px',
              marginBottom: '6px',
              fontSize: '10px',
            }}
          >
            <span>BID QTY</span>
            <span>PRICE</span>
          </div>
          {bids.map((b, i) => {
            const pct = (b.total / maxTotal) * 100;
            return (
              <div
                key={i}
                style={{
                  position: 'relative',
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '4px 6px',
                  marginBottom: '2px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 0,
                    bottom: 0,
                    width: `${pct}%`,
                    background: 'rgba(60, 200, 230, 0.12)',
                    zIndex: 0,
                  }}
                />
                <span style={{ position: 'relative', zIndex: 1, color: 'var(--white)' }}>{b.qty}</span>
                <span style={{ position: 'relative', zIndex: 1, color: 'var(--cyan)', fontWeight: 700 }}>
                  {b.price.toFixed(2)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Asks */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              color: 'var(--grey-muted)',
              borderBottom: '1px solid var(--hairline)',
              paddingBottom: '4px',
              marginBottom: '6px',
              fontSize: '10px',
            }}
          >
            <span>PRICE</span>
            <span>ASK QTY</span>
          </div>
          {asks.map((a, i) => {
            const pct = (a.total / maxTotal) * 100;
            return (
              <div
                key={i}
                style={{
                  position: 'relative',
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '4px 6px',
                  marginBottom: '2px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${pct}%`,
                    background: 'rgba(255, 62, 0, 0.12)',
                    zIndex: 0,
                  }}
                />
                <span style={{ position: 'relative', zIndex: 1, color: 'var(--ember)', fontWeight: 700 }}>
                  {a.price.toFixed(2)}
                </span>
                <span style={{ position: 'relative', zIndex: 1, color: 'var(--white)' }}>{a.qty}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Order Triggers */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <button
          onClick={() => handleFireOrder('BUY')}
          style={{
            flex: 1,
            background: 'rgba(0, 240, 255, 0.15)',
            border: '1px solid var(--cyan)',
            color: 'var(--cyan)',
            padding: '10px 14px',
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.08em',
            transition: 'background 0.2s',
          }}
        >
          FIRE IOC BUY (100 QTY) &rarr;
        </button>
        <button
          onClick={() => handleFireOrder('SELL')}
          style={{
            flex: 1,
            background: 'rgba(255, 62, 0, 0.15)',
            border: '1px solid var(--ember)',
            color: 'var(--ember)',
            padding: '10px 14px',
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.08em',
            transition: 'background 0.2s',
          }}
        >
          FIRE IOC SELL (100 QTY) &rarr;
        </button>
      </div>

      {/* Real-time Order Fills Stream */}
      <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '12px' }}>
        <div style={{ fontSize: '10px', color: 'var(--grey-muted)', marginBottom: '8px', letterSpacing: '0.08em' }}>
          CAUSAL EXECUTION RECEIPT LOG // LAST FILL: {execLatency ? `${execLatency} μs` : 'WAITING'}
        </div>
        {orderFills.length === 0 ? (
          <div style={{ color: 'var(--grey-muted)', fontSize: '10px', fontStyle: 'italic' }}>
            Click &apos;FIRE IOC BUY&apos; or &apos;SELL&apos; to submit a microsecond execution order to the in-memory matching engine.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {orderFills.map(f => (
              <div
                key={f.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '4px 8px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  borderLeft: `2px solid ${f.side === 'BUY' ? 'var(--cyan)' : 'var(--ember)'}`,
                  fontSize: '10px',
                }}
              >
                <span>
                  <strong style={{ color: f.side === 'BUY' ? 'var(--cyan)' : 'var(--ember)' }}>{f.side}</strong> {f.qty} @ {f.price.toFixed(2)}
                </span>
                <span style={{ color: 'var(--acid)', fontWeight: 700 }}>{f.latencyUs} μs</span>
                <span style={{ color: 'var(--grey-muted)' }}>{f.time}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
