'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { RaftTapeCluster } from '../lib/consensus-engine';
import MagneticButton from './MagneticButton';

interface Props {
  onSwitchToClassic: () => void;
}

// Sprocket hole constants
const HOLE_PITCH = 32;

// Colour palette — authentic teletype cardstock & ink
const C = {
  bg: '#D8DDD4',
  tape: '#EEF0EA',
  tapeHighlight: '#FAF6EE',
  tapeCurl: '#DDD4C5',
  tapeSh: 'rgba(22, 32, 43, 0.10)',
  ink: '#16202B',
  inkCore: '#0F1620',
  pencil: '#8392A2',
  ember: '#E4572E',
  emberGlow: 'rgba(228, 87, 46, 0.42)',
  rose: '#B3263A',
  wire: '#A8B3BD',
  wireCut: '#B3263A',
  label: '#7B8794',
  faultBg: '#CDD2C8',
  chassisHole: '#141A22',
};

interface MouseTelemetry {
  x: number;
  y: number;
  active: boolean;
  vx: number;
  vy: number;
  lastX: number;
  lastY: number;
  lastT: number;
}

// Dynamic tape geometry calculation based on available canvas height
function getTapeLayout(H: number) {
  const topPad = Math.max(68, Math.min(92, H * 0.088));
  const bottomPad = Math.max(34, Math.min(48, H * 0.05));
  const hAvail = Math.max(200, H - topPad - bottomPad);
  const gap = Math.max(10, Math.min(22, hAvail * 0.024));
  const tapeH = Math.max(60, (hAvail - 4 * gap) / 5);
  return { topPad, bottomPad, gap, tapeH };
}

// Procedural monochromatic paper fiber grain pattern (cached offscreen)
function createPaperNoisePattern(): CanvasPattern | null {
  if (typeof window === 'undefined') return null;
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 256;
  pCanvas.height = 256;
  const pCtx = pCanvas.getContext('2d');
  if (!pCtx) return null;
  const imgData = pCtx.createImageData(256, 256);
  const data = imgData.data;

  // Monochromatic fiber grain
  for (let i = 0; i < data.length; i += 4) {
    const n = 242 + Math.floor(Math.random() * 14);
    data[i] = n;
    data[i + 1] = n;
    data[i + 2] = n;
    data[i + 3] = 255;
  }

  // Micro-fibers for authentic teletype cardstock
  for (let f = 0; f < 140; f++) {
    const fx = Math.floor(Math.random() * 256);
    const fy = Math.floor(Math.random() * 256);
    const fLen = 4 + Math.floor(Math.random() * 8);
    const darkness = 215 + Math.floor(Math.random() * 25);
    for (let k = 0; k < fLen; k++) {
      const px = (fx + k) % 256;
      const py = (fy + (k % 2 === 0 ? 0 : 1)) % 256;
      const idx = (py * 256 + px) * 4;
      data[idx] = darkness;
      data[idx + 1] = darkness;
      data[idx + 2] = darkness;
      data[idx + 3] = 255;
    }
  }

  pCtx.putImageData(imgData, 0, 0);
  return pCtx.createPattern(pCanvas, 'repeat');
}

// 3D Sprocket Punch Hole with chassis depth & embossed rim
function drawSprocketHole(ctx: CanvasRenderingContext2D, hx: number, hy: number, r: number) {
  // 1. Dark chassis cutout interior
  ctx.fillStyle = C.chassisHole;
  ctx.beginPath();
  ctx.arc(hx, hy, r, 0, Math.PI * 2);
  ctx.fill();

  // 2. Upper interior punch shadow arc (depth)
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(hx, hy, r - 0.5, 0.8 * Math.PI, 2.2 * Math.PI);
  ctx.stroke();

  // 3. Lower embossed highlight rim (light catching the bottom edge)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.arc(hx, hy, r + 0.5, 0.05 * Math.PI, 0.95 * Math.PI);
  ctx.stroke();
}

// Helper to fill tape contour with harmonic ribbon wobble
function fillTapeContour(
  ctx: CanvasRenderingContext2D,
  y: number,
  h: number,
  w: number,
  getWobble: (x: number) => number,
) {
  ctx.beginPath();
  // Top edge
  ctx.moveTo(0, y + getWobble(0));
  const step = 28;
  for (let x = step; x < w; x += step) {
    ctx.lineTo(x, y + getWobble(x));
  }
  ctx.lineTo(w, y + getWobble(w));

  // Right edge
  ctx.lineTo(w, y + h + getWobble(w));

  // Bottom edge
  for (let x = w - step; x > 0; x -= step) {
    ctx.lineTo(x, y + h + getWobble(x));
  }
  ctx.lineTo(0, y + h + getWobble(0));

  ctx.closePath();
  ctx.fill();
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  cluster: RaftTapeCluster,
  frame: number,
  lift: number[],
  wobbleAmp: number[],
  wobblePhase: number[],
  wobbleOriginX: number[],
  mouse: MouseTelemetry,
  noisePattern: CanvasPattern | null,
) {
  // ── Background chassis fill
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle paper drafting grid
  ctx.fillStyle = 'rgba(22, 32, 43, 0.025)';
  for (let x = 0; x < W; x += 20) ctx.fillRect(x, 0, 1, H);
  for (let y = 0; y < H; y += 20) ctx.fillRect(0, y, W, 1);

  // Layout calculations
  const { topPad, gap, tapeH } = getTapeLayout(H);
  const totalTapes = cluster.nodes.length;
  const padLeft = Math.max(88, Math.min(124, Math.round(W * 0.076)));
  const charSize = Math.max(16, Math.min(30, Math.round(tapeH * 0.23)));
  const sprocketR = Math.max(3.8, Math.min(6.5, tapeH * 0.042));
  const sprocketMargin = Math.max(10, Math.min(18, tapeH * 0.13));

  // Find hovered tape index
  let hoverTapeIdx = -1;
  if (mouse.active) {
    for (let i = 0; i < totalTapes; i++) {
      const baseY = topPad + i * (tapeH + gap);
      const elevY = -lift[i] * 6;
      if (mouse.y >= baseY + elevY && mouse.y <= baseY + elevY + tapeH) {
        hoverTapeIdx = i;
        break;
      }
    }
  }

  // ── Inter-tape data bus wires & Raft Heartbeat packets
  for (let i = 0; i < totalTapes - 1; i++) {
    const y1 = topPad + i * (tapeH + gap) + tapeH - lift[i] * 6;
    const y2 = topPad + (i + 1) * (tapeH + gap) - lift[i + 1] * 6;
    const isCut = cluster.isPartitioned(i + 1, i + 2);

    ctx.strokeStyle = isCut ? C.wireCut : C.wire;
    ctx.lineWidth = 1;
    ctx.setLineDash(isCut ? [3, 5] : [2, 6]);
    ctx.beginPath();

    const wireXs = [W * 0.22, W * 0.44, W * 0.66, W * 0.88];
    for (const xw of wireXs) {
      ctx.moveTo(xw, y1);
      ctx.lineTo(xw, y2);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    if (isCut) {
      ctx.font = `200 9px 'JetBrains Mono', monospace`;
      ctx.fillStyle = C.rose;
      ctx.fillText('PARTITION SEVERED', W * 0.44 - 36, (y1 + y2) / 2 + 3);
    } else {
      // Dynamic heartbeat packet pulse when one adjacent node is active Leader
      const nodeA = cluster.nodes[i];
      const nodeB = cluster.nodes[i + 1];
      const hasLeader =
        (nodeA.role === 'Leader' && !nodeA.isCrashed) ||
        (nodeB.role === 'Leader' && !nodeB.isCrashed);

      if (hasLeader && y2 > y1) {
        const wireLen = y2 - y1;
        const speed = 1.8;
        wireXs.forEach((xw, wIdx) => {
          const t = ((frame * speed + wIdx * 24) % wireLen) / wireLen;
          const py = y1 + t * wireLen;

          ctx.save();
          ctx.fillStyle = C.ember;
          ctx.shadowColor = C.ember;
          ctx.shadowBlur = 5;
          ctx.beginPath();
          ctx.arc(xw, py, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
    }
  }

  // ── 5 Paper Tapes
  cluster.nodes.forEach((node, idx) => {
    const baseY = topPad + idx * (tapeH + gap);
    const elevY = -lift[idx] * 6;
    const currY = baseY + elevY;
    const crashed = node.isCrashed;
    const isLeader = node.role === 'Leader' && !crashed;

    // Wobble displacement along x-axis
    const A = wobbleAmp[idx];
    const phi = wobblePhase[idx];
    const x0 = wobbleOriginX[idx];
    const getWobble = (x: number) => {
      if (A < 0.04) return 0;
      const dx = x - x0;
      return A * Math.sin(0.015 * dx - phi) * Math.exp(-(dx * dx) / 80000);
    };

    // 1. Dynamic diffuse drop shadow (deepens on hover lift)
    const shadowY = 4 + lift[idx] * 12;
    const shadowBlur = 6 + lift[idx] * 20;
    const shadowAlpha = 0.08 + lift[idx] * 0.16;

    ctx.save();
    ctx.fillStyle = `rgba(22, 32, 43, ${shadowAlpha.toFixed(3)})`;
    ctx.shadowColor = `rgba(22, 32, 43, ${shadowAlpha.toFixed(3)})`;
    ctx.shadowOffsetY = shadowY;
    ctx.shadowBlur = shadowBlur;
    fillTapeContour(ctx, currY, tapeH, W, getWobble);
    ctx.restore();

    // 2. Leader ambient ember glow & breathing heartbeat
    if (isLeader) {
      const pulse = 0.5 + 0.5 * Math.sin(frame * 0.06);
      ctx.save();
      ctx.shadowColor = `rgba(228, 87, 46, ${(0.32 + 0.18 * pulse).toFixed(3)})`;
      ctx.shadowBlur = 20 + 8 * pulse;
      ctx.fillStyle = 'rgba(228, 87, 46, 0.05)';
      fillTapeContour(ctx, currY, tapeH, W, getWobble);
      ctx.restore();
    }

    // 3. Authentic paper ribbon curl gradient fill
    const tapeGrad = ctx.createLinearGradient(0, currY, 0, currY + tapeH);
    if (crashed) {
      tapeGrad.addColorStop(0.0, '#E4E8E0');
      tapeGrad.addColorStop(0.12, '#D6DBD0');
      tapeGrad.addColorStop(0.88, '#CCD1C5');
      tapeGrad.addColorStop(1.0, '#B8BEAF');
    } else {
      tapeGrad.addColorStop(0.0, C.tapeHighlight);
      tapeGrad.addColorStop(0.12, '#F4EFE6');
      tapeGrad.addColorStop(0.88, '#EFE8DC');
      tapeGrad.addColorStop(1.0, C.tapeCurl);
    }
    ctx.fillStyle = tapeGrad;
    fillTapeContour(ctx, currY, tapeH, W, getWobble);

    // 4. Procedural paper fiber noise pattern (multiply blend)
    if (noisePattern) {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = noisePattern;
      fillTapeContour(ctx, currY, tapeH, W, getWobble);
      ctx.restore();
    }

    // 5. Leader radiant left strike bar
    if (isLeader) {
      const pulse = 0.5 + 0.5 * Math.sin(frame * 0.06);
      ctx.fillStyle = C.ember;
      ctx.fillRect(0, currY, 5, tapeH);

      const strikeGlow = ctx.createLinearGradient(0, 0, 72, 0);
      strikeGlow.addColorStop(0, `rgba(228, 87, 46, ${(0.32 + 0.14 * pulse).toFixed(3)})`);
      strikeGlow.addColorStop(1, 'rgba(228, 87, 46, 0)');
      ctx.fillStyle = strikeGlow;
      ctx.fillRect(0, currY, 72, tapeH);
    }

    // 6. 3D Sprocket Punch Holes (Top & Bottom tractor-feed rows)
    const yTop = currY + sprocketMargin;
    const yBot = currY + tapeH - sprocketMargin;
    for (let hx = HOLE_PITCH; hx < W; hx += HOLE_PITCH) {
      const wTop = getWobble(hx);
      const wBot = getWobble(hx);
      drawSprocketHole(ctx, hx, yTop + wTop, sprocketR);
      drawSprocketHole(ctx, hx, yBot + wBot, sprocketR);
    }

    // 7. Log entries: 2-Pass Ink-Bleed Stamp & Uncommitted Pencil
    const charAreaW = W - padLeft - 32;
    const charStep = charSize * 0.72;
    const charsVisible = Math.max(1, Math.floor(charAreaW / charStep));
    const entries = node.log.slice(Math.max(1, node.log.length - charsVisible));
    const charBaseY = currY + tapeH * 0.5 + charSize * 0.36;

    let lastCommittedEi = -1;

    entries.forEach((entry, ei) => {
      const cx = padLeft + ei * charStep;
      const cy = charBaseY + getWobble(cx);

      if (entry.isCommitted) {
        lastCommittedEi = ei;
        // Mechanical hammer strike jitter
        const code = entry.char.charCodeAt(0) || 32;
        const jx = Math.sin(entry.index * 1337 + code) * 0.35;
        const jy = Math.cos(entry.index * 733 + code) * 0.35;
        const strikeX = cx + jx;
        const strikeY = cy + jy;

        // Pass 1: Capillary fiber ink bleed halo
        ctx.save();
        ctx.font = `300 ${charSize}px 'JetBrains Mono', monospace`;
        ctx.shadowColor = 'rgba(18, 26, 36, 0.40)';
        ctx.shadowBlur = 3.2;
        ctx.fillStyle = '#15202C';
        ctx.fillText(entry.char, strikeX, strikeY);
        ctx.restore();

        // Pass 2: Crisp carbon core
        ctx.font = `300 ${charSize}px 'JetBrains Mono', monospace`;
        ctx.fillStyle = C.inkCore;
        ctx.fillText(entry.char, strikeX, strikeY);
      } else {
        // Uncommitted entry in subtle graphite pencil
        ctx.font = `300 ${charSize}px 'JetBrains Mono', monospace`;
        ctx.fillStyle = C.pencil;
        ctx.globalAlpha = 0.72;
        ctx.fillText(entry.char, cx, cy);
        ctx.globalAlpha = 1.0;
      }
    });

    // 8. Live Blinking Terminal Block Cursor (450ms cycle)
    const cursorBlink = Math.floor(Date.now() / 450) % 2 === 0;
    if (cursorBlink && !crashed && lastCommittedEi >= 0) {
      const cursorX = padLeft + (lastCommittedEi + 1) * charStep + 2;
      const cursorW = Math.max(6, Math.round(charSize * 0.44));
      const cursorH = Math.round(charSize * 0.88);
      const cursorY = charBaseY + getWobble(cursorX) - charSize * 0.72;

      if (isLeader) {
        ctx.save();
        ctx.shadowColor = 'rgba(228, 87, 46, 0.65)';
        ctx.shadowBlur = 6;
        ctx.fillStyle = C.ember;
        ctx.fillRect(cursorX, cursorY, cursorW, cursorH);
        ctx.restore();
      } else {
        ctx.fillStyle = C.ink;
        ctx.fillRect(cursorX, cursorY, cursorW, cursorH);
      }
    }

    // 9. Left Label Zone (drawn over text to mask left overhang cleanly)
    const labelW = padLeft - 10;
    const labelGrad = ctx.createLinearGradient(0, currY, 0, currY + tapeH);
    if (crashed) {
      labelGrad.addColorStop(0.0, '#E4E8E0');
      labelGrad.addColorStop(1.0, '#CCD1C5');
    } else {
      labelGrad.addColorStop(0.0, C.tapeHighlight);
      labelGrad.addColorStop(1.0, '#EFE8DC');
    }
    ctx.fillStyle = labelGrad;
    ctx.fillRect(0, currY, labelW, tapeH);

    // Fade mask transition into text area
    const fadeGrad = ctx.createLinearGradient(labelW, 0, labelW + 28, 0);
    fadeGrad.addColorStop(0, crashed ? '#CCD1C5' : '#EFE8DC');
    fadeGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fadeGrad;
    ctx.fillRect(labelW, currY, 28, tapeH);

    // Vertical divider line
    ctx.strokeStyle = 'rgba(22, 32, 43, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(labelW, currY + 8);
    ctx.lineTo(labelW, currY + tapeH - 8);
    ctx.stroke();

    // Node ID
    const nidSize = Math.max(11, Math.round(tapeH * 0.11));
    ctx.font = `600 ${nidSize}px 'JetBrains Mono', monospace`;
    ctx.fillStyle = isLeader ? C.ember : (crashed ? C.rose : C.ink);
    ctx.fillText(`N${node.id}`, 16, currY + tapeH * 0.32);

    // Role label
    const roleSize = Math.max(9, Math.round(tapeH * 0.088));
    ctx.font = `400 ${roleSize}px 'JetBrains Mono', monospace`;
    let roleText = 'FOLLOWER';
    let roleColor = C.label;
    if (crashed) {
      roleText = 'FAULT';
      roleColor = C.rose;
    } else if (isLeader) {
      roleText = 'LEADER';
      roleColor = C.ember;
    } else if (node.role === 'Candidate') {
      roleText = `CAND ${node.votes?.size ?? 0}/5`;
      roleColor = C.ember;
    }
    ctx.fillStyle = roleColor;
    ctx.fillText(roleText, 14, currY + tapeH * 0.52);

    // Term
    const termSize = Math.max(9, Math.round(tapeH * 0.082));
    ctx.font = `300 ${termSize}px 'JetBrains Mono', monospace`;
    ctx.fillStyle = C.label;
    ctx.fillText(`TERM ${node.term}`, 14, currY + tapeH * 0.70);

    // Commit Index
    const ciSize = Math.max(8.5, Math.round(tapeH * 0.076));
    ctx.font = `300 ${ciSize}px 'JetBrains Mono', monospace`;
    ctx.fillText(`CI:${node.commitIndex}`, 14, currY + tapeH * 0.86);
  });

  // ── Technical Drafting Crosshair & Reticle
  if (mouse.active) {
    const isEmberTarget =
      hoverTapeIdx >= 0 && cluster.nodes[hoverTapeIdx].role === 'Leader';

    ctx.save();
    ctx.strokeStyle = isEmberTarget
      ? 'rgba(228, 87, 46, 0.35)'
      : 'rgba(22, 32, 43, 0.20)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);

    // Horizontal hairline across full width
    ctx.beginPath();
    ctx.moveTo(0, mouse.y);
    ctx.lineTo(W, mouse.y);
    ctx.stroke();

    // Vertical hairline across full height
    ctx.beginPath();
    ctx.moveTo(mouse.x, 0);
    ctx.lineTo(mouse.x, H);
    ctx.stroke();
    ctx.setLineDash([]);

    // Center precision circle
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 6.5, 0, Math.PI * 2);
    ctx.stroke();

    // Center dot
    ctx.fillStyle = isEmberTarget ? C.ember : C.ink;
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 1.2, 0, Math.PI * 2);
    ctx.fill();

    // Drafting corner brackets
    const br = 13;
    const bl = 4;
    ctx.beginPath();
    // Top-left
    ctx.moveTo(mouse.x - br, mouse.y - br + bl);
    ctx.lineTo(mouse.x - br, mouse.y - br);
    ctx.lineTo(mouse.x - br + bl, mouse.y - br);
    // Top-right
    ctx.moveTo(mouse.x + br - bl, mouse.y - br);
    ctx.lineTo(mouse.x + br, mouse.y - br);
    ctx.lineTo(mouse.x + br, mouse.y - br + bl);
    // Bottom-left
    ctx.moveTo(mouse.x - br, mouse.y + br - bl);
    ctx.lineTo(mouse.x - br, mouse.y + br);
    ctx.lineTo(mouse.x - br + bl, mouse.y + br);
    // Bottom-right
    ctx.moveTo(mouse.x + br - bl, mouse.y + br);
    ctx.lineTo(mouse.x + br, mouse.y + br);
    ctx.lineTo(mouse.x + br, mouse.y + br - bl);
    ctx.stroke();

    // Floating Telemetry Badge
    let tagText = `[SYS] [${Math.round(mouse.x)}, ${Math.round(mouse.y)}]`;
    if (hoverTapeIdx >= 0) {
      const hNode = cluster.nodes[hoverTapeIdx];
      const hRole = hNode.isCrashed ? 'FAULT' : hNode.role.toUpperCase();
      tagText = `[CH-0${hNode.id}] [${hRole}] [T${hNode.term}] [LOG:${hNode.log.length}] [${Math.round(mouse.x)},${Math.round(mouse.y)}]`;
    }

    ctx.font = `200 9px 'JetBrains Mono', monospace`;
    const tagW = ctx.measureText(tagText).width + 12;
    const tagH = 18;
    let tagX = mouse.x + 16;
    let tagY = mouse.y - 22;
    if (tagX + tagW > W - 10) tagX = mouse.x - tagW - 16;
    if (tagY < 10) tagY = mouse.y + 18;

    ctx.fillStyle = 'rgba(20, 26, 34, 0.90)';
    ctx.strokeStyle = isEmberTarget ? C.ember : 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(tagX, tagY, tagW, tagH, 3);
    } else {
      ctx.rect(tagX, tagY, tagW, tagH);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isEmberTarget ? '#FF7A50' : '#EEF0EA';
    ctx.fillText(tagText, tagX + 6, tagY + 12);
    ctx.restore();
  }

  // ── Bottom Telemetry Status Strip
  ctx.font = `200 11px 'JetBrains Mono', monospace`;
  ctx.fillStyle = C.label;
  const activeCount = cluster.nodes.filter(n => !n.isCrashed).length;
  const quorumStatus = activeCount >= 3 ? 'QUORUM (>=3)' : 'QUORUM LOST (<3)';
  const leader = cluster.nodes.find(n => n.role === 'Leader' && !n.isCrashed);
  const committed = leader ? leader.log.filter(e => e.isCommitted).length - 1 : 0;
  const telemetry = `SEED ${cluster.seed}   //   TICK ${cluster.ticks}   //   COMMITTED ${committed}   //   NODES ${activeCount}/5 ONLINE (${quorumStatus})   //   CLICK STRIP TO FAULT/REVIVE`;
  ctx.fillText(telemetry, 24, H - 16);
}

export default function FiveTapesHero({ onSwitchToClassic }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clusterRef = useRef(new RaftTapeCluster(42891));
  const [seed, setSeed] = useState(42891);
  const [paused, setPaused] = useState(false);
  const [ev, setEv] = useState(0);
  const [liveMsg, setLiveMsg] = useState('Cluster initialised, 5 nodes online');
  const evRef = useRef({ n: 0, t: performance.now() });
  const pausedRef = useRef(false);

  // Live telemetry state for floating HUD badges
  const [telemetry, setTelemetry] = useState({
    term: 0,
    activeCount: 5,
    committed: 0,
    isQuorum: true,
  });

  // Physics states per tape
  const liftRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const targetLiftRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const wobbleAmpRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const wobblePhaseRef = useRef<number[]>([0, 0, 0, 0, 0]);
  const wobbleOriginXRef = useRef<number[]>([0, 0, 0, 0, 0]);

  // Mouse / Touch telemetry state
  const mouseRef = useRef<MouseTelemetry>({
    x: 0,
    y: 0,
    active: false,
    vx: 0,
    vy: 0,
    lastX: 0,
    lastY: 0,
    lastT: performance.now(),
  });

  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const noisePatternRef = useRef<CanvasPattern | null>(null);

  pausedRef.current = paused;

  const syncTelemetry = useCallback(() => {
    if (!clusterRef.current) return;
    const nodes = clusterRef.current.nodes;
    const activeNodes = nodes.filter(n => !n.isCrashed);
    const maxTerm = nodes.reduce((max, n) => Math.max(max, n.term), 0);
    const leader = nodes.find(n => n.role === 'Leader' && !n.isCrashed);
    const committed = leader
      ? Math.max(0, leader.log.filter(e => e.isCommitted).length - 1)
      : Math.max(0, ...nodes.map(n => n.commitIndex));

    setTelemetry(prev => {
      const isQuorum = activeNodes.length >= 3;
      if (
        prev.term === maxTerm &&
        prev.activeCount === activeNodes.length &&
        prev.committed === committed &&
        prev.isQuorum === isQuorum
      ) {
        return prev;
      }
      return {
        term: maxTerm,
        activeCount: activeNodes.length,
        committed,
        isQuorum,
      };
    });
  }, []);

  const reset = useCallback(
    (s: number) => {
      clusterRef.current = new RaftTapeCluster(s);
      setSeed(s);
      setLiveMsg(`Cluster reset with seed ${s}`);
      syncTelemetry();
    },
    [syncTelemetry]
  );

  // Pre-generate procedural noise pattern once on mount & sync initial telemetry
  useEffect(() => {
    noisePatternRef.current = createPaperNoisePattern();
    syncTelemetry();
  }, [syncTelemetry]);

  // Main RAF render loop with decoupled ~10Hz teletype tick cadence
  useEffect(() => {
    const canvas = canvasRef.current!;
    let raf: number;
    let frame = 0;
    let lastTickTime = performance.now();

    const loop = () => {
      frame++;
      const now = performance.now();

      // Steady ~10Hz teletype cadence (~100ms per Raft cluster tick)
      if (!pausedRef.current) {
        const elapsed = now - lastTickTime;
        if (elapsed >= 100) {
          clusterRef.current.tick();
          evRef.current.n++;
          lastTickTime = elapsed > 300 ? now : lastTickTime + 100;
          syncTelemetry();
        }
      }

      if (now - evRef.current.t >= 1000) {
        setEv(evRef.current.n);
        evRef.current.n = 0;
        evRef.current.t = now;
      }

      // Physics integration: Lift elevation & Damped wobble waves
      for (let i = 0; i < 5; i++) {
        liftRef.current[i] += (targetLiftRef.current[i] - liftRef.current[i]) * 0.16;
        wobblePhaseRef.current[i] += 0.22;
        wobbleAmpRef.current[i] *= 0.92;
        if (wobbleAmpRef.current[i] < 0.01) wobbleAmpRef.current[i] = 0;
      }

      const ctx = canvas.getContext('2d');
      if (ctx) {
        const dpr = window.devicePixelRatio || 1;
        const cssW = canvas.clientWidth || Math.round(canvas.width / dpr);
        const cssH = canvas.clientHeight || Math.round(canvas.height / dpr);

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawFrame(
          ctx,
          cssW,
          cssH,
          clusterRef.current,
          frame,
          liftRef.current,
          wobbleAmpRef.current,
          wobblePhaseRef.current,
          wobbleOriginXRef.current,
          mouseRef.current,
          noisePatternRef.current,
        );
        ctx.restore();
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [syncTelemetry]);

  // HiDPI Canvas auto-resizing
  useEffect(() => {
    const canvas = canvasRef.current!;
    const obs = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    });
    obs.observe(canvas.parentElement!);
    return () => obs.disconnect();
  }, []);

  // Mouse interaction handlers for crosshair, lift, and wave wobble
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const now = performance.now();

    const dt = Math.max(1, now - mouseRef.current.lastT);
    const vx = (mx - mouseRef.current.lastX) / dt;
    const vy = (my - mouseRef.current.lastY) / dt;
    const speed = Math.hypot(vx, vy);

    mouseRef.current = {
      x: mx,
      y: my,
      active: true,
      vx,
      vy,
      lastX: mx,
      lastY: my,
      lastT: now,
    };

    const { topPad, gap, tapeH } = getTapeLayout(rect.height);
    for (let i = 0; i < 5; i++) {
      const baseY = topPad + i * (tapeH + gap);
      const elevY = -liftRef.current[i] * 6;

      // Tape hover detection
      if (my >= baseY + elevY && my <= baseY + elevY + tapeH) {
        targetLiftRef.current[i] = 1.0;
      } else {
        targetLiftRef.current[i] = 0.0;
      }

      // Wobble wave excitation on cursor proximity
      const tapeCenter = baseY + tapeH * 0.5;
      const distY = Math.abs(my - tapeCenter);
      if (distY < tapeH * 0.85) {
        const proximity = 1 - distY / (tapeH * 0.85);
        const impulse = Math.min(5.5, proximity * (0.8 + speed * 1.5));
        if (impulse > 0.4) {
          wobbleAmpRef.current[i] = Math.min(7.5, wobbleAmpRef.current[i] + impulse);
          wobbleOriginXRef.current[i] = mx;
        }
      }
    }
  };

  const handleMouseEnter = () => {
    mouseRef.current.active = true;
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
    for (let i = 0; i < 5; i++) {
      targetLiftRef.current[i] = 0;
    }
  };

  // Mobile / Touch handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 0) return;
    const touch = e.touches[0];
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const tx = touch.clientX - rect.left;
    const ty = touch.clientY - rect.top;
    const now = performance.now();

    touchStartRef.current = { x: tx, y: ty, time: now };

    mouseRef.current = {
      x: tx,
      y: ty,
      active: true,
      vx: 0,
      vy: 0,
      lastX: tx,
      lastY: ty,
      lastT: now,
    };

    const { topPad, gap, tapeH } = getTapeLayout(rect.height);
    for (let i = 0; i < 5; i++) {
      const baseY = topPad + i * (tapeH + gap);
      const elevY = -liftRef.current[i] * 6;
      if (ty >= baseY + elevY && ty <= baseY + elevY + tapeH) {
        targetLiftRef.current[i] = 1.0;
        wobbleAmpRef.current[i] = Math.min(6.5, wobbleAmpRef.current[i] + 3.0);
        wobbleOriginXRef.current[i] = tx;
      } else {
        targetLiftRef.current[i] = 0.0;
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 0) return;
    const touch = e.touches[0];
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const tx = touch.clientX - rect.left;
    const ty = touch.clientY - rect.top;
    const now = performance.now();

    const dt = Math.max(1, now - mouseRef.current.lastT);
    const vx = (tx - mouseRef.current.lastX) / dt;
    const vy = (ty - mouseRef.current.lastY) / dt;
    const speed = Math.hypot(vx, vy);

    mouseRef.current = {
      x: tx,
      y: ty,
      active: true,
      vx,
      vy,
      lastX: tx,
      lastY: ty,
      lastT: now,
    };

    const { topPad, gap, tapeH } = getTapeLayout(rect.height);
    for (let i = 0; i < 5; i++) {
      const baseY = topPad + i * (tapeH + gap);
      const elevY = -liftRef.current[i] * 6;

      if (ty >= baseY + elevY && ty <= baseY + elevY + tapeH) {
        targetLiftRef.current[i] = 1.0;
      } else {
        targetLiftRef.current[i] = 0.0;
      }

      const tapeCenter = baseY + tapeH * 0.5;
      const distY = Math.abs(ty - tapeCenter);
      if (distY < tapeH * 0.85) {
        const proximity = 1 - distY / (tapeH * 0.85);
        const impulse = Math.min(5.5, proximity * (0.8 + speed * 1.5));
        if (impulse > 0.4) {
          wobbleAmpRef.current[i] = Math.min(7.5, wobbleAmpRef.current[i] + impulse);
          wobbleOriginXRef.current[i] = tx;
        }
      }
    }
  };

  const handleTouchEnd = () => {
    const start = touchStartRef.current;
    const now = performance.now();

    if (start && now - start.time < 350) {
      const dist = Math.hypot(
        mouseRef.current.x - start.x,
        mouseRef.current.y - start.y
      );
      if (dist < 20) {
        const canvas = canvasRef.current;
        if (canvas) {
          const rect = canvas.getBoundingClientRect();
          const { topPad, gap, tapeH } = getTapeLayout(rect.height);
          const totalTapes = clusterRef.current.nodes.length;

          for (let i = 0; i < totalTapes; i++) {
            const baseY = topPad + i * (tapeH + gap);
            const elevY = -liftRef.current[i] * 6;
            if (start.y >= baseY + elevY && start.y <= baseY + elevY + tapeH) {
              const nid = i + 1;
              clusterRef.current.toggleNodeCrash(nid);
              setLiveMsg(
                `Node ${nid} ${clusterRef.current.nodes[i].isCrashed ? 'stopped' : 'revived'}`
              );
              syncTelemetry();
              break;
            }
          }
        }
      }
    }

    touchStartRef.current = null;
    setTimeout(() => {
      for (let i = 0; i < 5; i++) {
        targetLiftRef.current[i] = 0;
      }
      mouseRef.current.active = false;
    }, 250);
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const my = e.clientY - rect.top;

    const { topPad, gap, tapeH } = getTapeLayout(rect.height);
    const totalTapes = clusterRef.current.nodes.length;

    for (let i = 0; i < totalTapes; i++) {
      const baseY = topPad + i * (tapeH + gap);
      const elevY = -liftRef.current[i] * 6;
      if (my >= baseY + elevY && my <= baseY + elevY + tapeH) {
        const nid = i + 1;
        clusterRef.current.toggleNodeCrash(nid);
        setLiveMsg(
          `Node ${nid} ${clusterRef.current.nodes[i].isCrashed ? 'stopped' : 'revived'}`
        );
        syncTelemetry();
        return;
      }
    }
  };

  // Button action triggers with instant feedback
  const handleKillLeader = () => {
    const l = clusterRef.current.nodes.find(
      n => n.role === 'Leader' && !n.isCrashed
    );
    if (l) {
      clusterRef.current.toggleNodeCrash(l.id);
      setLiveMsg(`Leader node ${l.id} killed`);
      syncTelemetry();
    } else {
      setLiveMsg('No active leader found to kill');
    }
  };

  const handleBreakQuorum = () => {
    const activeNodes = clusterRef.current.nodes.filter(n => !n.isCrashed);
    if (activeNodes.length >= 3) {
      const toCrash = activeNodes.slice(0, activeNodes.length - 2);
      toCrash.forEach(n => clusterRef.current.toggleNodeCrash(n.id));
      setLiveMsg(`Crashed ${toCrash.length} replicas — quorum lost (<3 active)`);
    } else {
      setLiveMsg('Quorum already lost (<3 active nodes)');
    }
    syncTelemetry();
  };

  const handleHealAll = () => {
    clusterRef.current.initCluster();
    setLiveMsg('All nodes and partitions restored');
    syncTelemetry();
  };

  const handleTogglePause = () => {
    setPaused(p => {
      const next = !p;
      setLiveMsg(next ? 'Simulation paused' : 'Simulation resumed');
      return next;
    });
  };


  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: C.bg,
      }}
    >
      {/* ── Screen reader live status */}
      <div role="status" aria-live="polite" className="sr-only">
        {liveMsg}
      </div>

      {/* ── Floating Frosted-Glass Minimal HUD */}
      <header
        style={{
          position: 'absolute',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          width: 'min(calc(100% - 32px), 1280px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '7px 18px',
          background: 'rgba(246, 248, 242, 0.82)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(22, 32, 43, 0.12)',
          borderRadius: 9999,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
          pointerEvents: 'auto',
        }}
      >
        {/* Left: Masthead & Live Telemetry Badges */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            minWidth: 0,
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span
              style={{
                fontFamily:
                  "var(--font-display-serif), 'Cinzel', Didot, 'Bodoni MT', Georgia, serif",
                fontSize: 17,
                letterSpacing: '0.18em',
                fontWeight: 600,
                color: C.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              SOMIL JHA
            </span>
            <span
              className="hidden sm:inline-block"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 9.5,
                letterSpacing: '0.08em',
                color: C.label,
                whiteSpace: 'nowrap',
              }}
            >
              DISTRIBUTED SYSTEMS
            </span>
          </div>

          {/* Telemetry badges */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              flexWrap: 'nowrap',
            }}
          >
            {/* TERM */}
            <div
              className="hud-badge-compact"
              title="Current Raft consensus term"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '2px 8px',
                background: 'rgba(228, 87, 46, 0.08)',
                border: '1px solid rgba(228, 87, 46, 0.22)',
                borderRadius: 9999,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#A63816',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ color: 'rgba(166, 56, 22, 0.8)', fontSize: '9px' }}>
                TERM:
              </span>
              <span style={{ fontWeight: 600 }}>T{telemetry.term}</span>
            </div>

            {/* ACTIVE NODES */}
            <div
              className="hud-badge-mini"
              title="Online nodes in cluster and quorum health"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '2px 8px',
                background: telemetry.isQuorum
                  ? 'rgba(46, 125, 50, 0.07)'
                  : 'rgba(179, 38, 58, 0.08)',
                border: `1px solid ${
                  telemetry.isQuorum
                    ? 'rgba(46, 125, 50, 0.25)'
                    : 'rgba(179, 38, 58, 0.30)'
                }`,
                borderRadius: 9999,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: telemetry.isQuorum ? '#1E4620' : C.rose,
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: telemetry.isQuorum ? '#2E7D32' : C.rose,
                  display: 'inline-block',
                  boxShadow: telemetry.isQuorum
                    ? '0 0 6px #2E7D32'
                    : '0 0 6px ' + C.rose,
                }}
              />
              <span style={{ fontSize: '9px', opacity: 0.75 }}>
                ACTIVE NODES:
              </span>
              <span style={{ fontWeight: 600 }}>{telemetry.activeCount}/5</span>
            </div>

            {/* COMMITTED */}
            <div
              className="hud-badge-compact"
              title="Total committed log entries across the cluster"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '2px 8px',
                background: 'rgba(228, 87, 46, 0.05)',
                border: '1px solid rgba(22, 32, 43, 0.12)',
                borderRadius: 9999,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: C.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ color: C.label, fontSize: '9px' }}>
                COMMITTED:
              </span>
              <span style={{ fontWeight: 600 }}>{telemetry.committed}</span>
            </div>
          </div>
        </div>

        {/* Right: Action Buttons with Magnetic Micro-interactions */}
        <div
          style={{
            display: 'flex',
            gap: 6,
            alignItems: 'center',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            flexShrink: 1,
            padding: '2px 0',
          }}
        >
          <span
            className="hidden lg:inline-block"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              color: C.label,
              marginRight: 4,
              whiteSpace: 'nowrap',
            }}
          >
            {ev} <span style={{ opacity: 0.6 }}>ev/s</span>
          </span>

          <MagneticButton
            onClick={() => reset(10000 + Math.floor(Math.random() * 80000))}
            title={`Current seed: ${seed}. Click to initialize new random seed.`}
          >
            NEW SEED
          </MagneticButton>

          <MagneticButton
            onClick={handleKillLeader}
            danger
            title="Simulate leader node failure / crash"
          >
            KILL LEADER
          </MagneticButton>

          <MagneticButton
            onClick={handleBreakQuorum}
            danger
            title="Crash majority nodes to break Raft quorum"
          >
            BREAK QUORUM
          </MagneticButton>

          <MagneticButton
            onClick={handleHealAll}
            title="Restore all crashed nodes and network partitions"
          >
            HEAL ALL
          </MagneticButton>

          <MagneticButton
            onClick={handleTogglePause}
            active={paused}
            title={paused ? 'Resume simulation' : 'Pause simulation'}
          >
            {paused ? '▶ RESUME' : '‖ PAUSE'}
          </MagneticButton>

          <MagneticButton
            onClick={onSwitchToClassic}
            title="Switch to document / classic mode"
          >
            CLASSIC MODE
          </MagneticButton>
        </div>
      </header>

      {/* ── Full-viewport Teletype Canvas */}
      <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
        <canvas
          ref={canvasRef}
          onClick={handleClick}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            cursor: 'crosshair',
            touchAction: 'pan-y',
          }}
        />
      </div>

      {/* ── Bottom Teletype Scroll Prompt */}
      <div
        onClick={() => {
          const el = document.getElementById('workbench-rooms');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        title="Scroll down to inspect active rooms and receipts"
        style={{
          position: 'absolute',
          bottom: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 25,
          cursor: 'pointer',
          animation: 'teletypeBreathe 2.4s infinite ease-in-out',
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
            fontSize: '10.5px',
            letterSpacing: '0.14em',
            fontWeight: 400,
            color: C.ink,
            background: 'rgba(238, 240, 234, 0.88)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            padding: '5px 14px',
            borderRadius: 9999,
            border: '1px solid rgba(22, 32, 43, 0.14)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span>↓</span>
          <span>SCROLL TO EXPLORE THE WORKBENCH // 07 ACTIVE LABS</span>
        </div>
      </div>
    </div>
  );
}
