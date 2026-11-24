'use client';

import React, { useEffect, useRef } from 'react';

export default function LiquidDistortionCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetX = mouseX;
    let targetY = mouseY;

    const ripples: Array<{ x: number; y: number; r: number; alpha: number; speed: number }> = [];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (Math.random() < 0.25) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          r: 2,
          alpha: 0.35,
          speed: Math.random() * 2 + 1.5,
        });
        if (ripples.length > 25) ripples.shift();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    let animId: number;

    const render = () => {
      // Smooth mouse lerp
      mouseX += (targetX - mouseX) * 0.1;
      mouseY += (targetY - mouseY) * 0.1;

      ctx.fillStyle = '#060709';
      ctx.fillRect(0, 0, width, height);

      // Subtle editorial hairline coordinates grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;

      const spacingX = width / 6;
      for (let x = spacingX; x < width; x += spacingX) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw active liquid ripples
      ripples.forEach((rip, i) => {
        rip.r += rip.speed;
        rip.alpha *= 0.96;

        ctx.strokeStyle = `rgba(229, 254, 64, ${rip.alpha * 0.4})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Ambient directional light spotlight from cursor
      const radGrad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, Math.max(width, height) * 0.6);
      radGrad.addColorStop(0, 'rgba(255, 255, 255, 0.035)');
      radGrad.addColorStop(0.5, 'rgba(229, 254, 64, 0.015)');
      radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = radGrad;
      ctx.fillRect(0, 0, width, height);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
