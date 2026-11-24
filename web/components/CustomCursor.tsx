'use client';

import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const ringRef = useRef({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = target.closest('button, a, input, canvas, [data-interactive="true"]');
        setHovered(!!isInteractive);
      }
    };

    const handleMouseLeave = () => setVisible(false);

    const lerpRing = () => {
      ringRef.current.x += (pos.x - ringRef.current.x) * 0.18;
      ringRef.current.y += (pos.y - ringRef.current.y) * 0.18;
      setRingPos({ x: ringRef.current.x, y: ringRef.current.y });
      animationFrameId = requestAnimationFrame(lerpRing);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    animationFrameId = requestAnimationFrame(lerpRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [pos.x, pos.y]);

  if (!visible) return null;

  return (
    <>
      {/* Dynamic ambient cursor spotlight glow */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 9990,
          background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, rgba(60, 200, 230, 0.04), transparent 80%)`,
        }}
      />

      {/* Outer Lerp Ring */}
      <div
        style={{
          position: 'fixed',
          left: ringPos.x,
          top: ringPos.y,
          width: hovered ? 48 : 32,
          height: hovered ? 48 : 32,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          border: hovered ? '1.5px solid #3CC8E6' : '1px solid rgba(255, 255, 255, 0.3)',
          backgroundColor: hovered ? 'rgba(60, 200, 230, 0.08)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'width 0.2s ease, height 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
        }}
      />

      {/* Inner Dot */}
      <div
        style={{
          position: 'fixed',
          left: pos.x,
          top: pos.y,
          width: 5,
          height: 5,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          backgroundColor: hovered ? '#E4572E' : '#3CC8E6',
          boxShadow: hovered ? '0 0 10px #E4572E' : '0 0 8px #3CC8E6',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'background-color 0.15s, box-shadow 0.15s',
        }}
      />
    </>
  );
}
