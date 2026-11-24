'use client';

import React, { useRef, useState, MouseEvent } from 'react';
import { sound } from '../lib/audio';

interface TiltCardProps {
  children: React.ReactNode;
  accentColor?: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export default function TiltCard({
  children,
  accentColor = '#3CC8E6',
  className = '',
  style = {},
  onClick,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12; // tilt angle
    const rotateY = ((x - centerX) / centerX) * 12;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.65,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    sound.playTick();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlarePos(prev => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-interactive="true"
      style={{
        position: 'relative',
        borderRadius: '12px',
        background: 'linear-gradient(145deg, rgba(20, 29, 39, 0.85), rgba(13, 19, 27, 0.95))',
        border: `1px solid ${isHovered ? accentColor : 'rgba(255, 255, 255, 0.08)'}`,
        boxShadow: isHovered
          ? `0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 25px -5px ${accentColor}40`
          : '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        transform,
        transition: isHovered ? 'transform 0.08s ease-out, box-shadow 0.2s ease, border-color 0.2s ease' : 'transform 0.5s ease-out, box-shadow 0.4s ease, border-color 0.3s ease',
        transformStyle: 'preserve-3d',
        overflow: 'hidden',
        backdropFilter: 'blur(12px)',
        cursor: 'pointer',
        ...style,
      }}
      className={className}
    >
      {/* Dynamic specular glare overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          background: `radial-gradient(400px circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.18), transparent 70%)`,
          opacity: glarePos.opacity,
          transition: 'opacity 0.25s ease',
          zIndex: 2,
        }}
      />

      {/* Top accent glow line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          opacity: isHovered ? 1 : 0.3,
          transition: 'opacity 0.3s ease',
          zIndex: 3,
        }}
      />

      {/* Content wrapper with z-depth */}
      <div style={{ position: 'relative', zIndex: 1, transform: 'translateZ(20px)' }}>
        {children}
      </div>
    </div>
  );
}
