'use client';

import React, { useRef, useState, useCallback } from 'react';

export interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  danger?: boolean;
  active?: boolean;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
}

/**
 * MagneticButton provides cursor-proximity attraction physics,
 * parallax label displacement, smooth spring reset on mouse leave,
 * and tactile mechanical press feedback.
 */
export default function MagneticButton({
  children,
  onClick,
  danger = false,
  active = false,
  title,
  className,
  style,
  ariaLabel,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, lx: 0, ly: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    // Magnetic displacement physics: targetX = clamp(dx * 0.25, -8, 8), targetY = clamp(dy * 0.25, -5, 5)
    const targetX = Math.max(-8, Math.min(8, dx * 0.25));
    const targetY = Math.max(-5, Math.min(5, dy * 0.25));

    // Internal label moves with slight parallax (dx * 0.12, dy * 0.12)
    const labelX = Math.max(-4, Math.min(4, dx * 0.12));
    const labelY = Math.max(-2.5, Math.min(2.5, dy * 0.12));

    setOffset({ x: targetX, y: targetY, lx: labelX, ly: labelY });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setIsPressed(false);
    setOffset({ x: 0, y: 0, lx: 0, ly: 0 });
  }, []);

  const handleMouseDown = useCallback(() => {
    setIsPressed(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsPressed(false);
  }, []);

  const handleTouchStart = useCallback(() => {
    setIsPressed(true);
  }, []);

  const handleTouchEnd = useCallback(() => {
    setIsPressed(false);
    setIsHovered(false);
    setOffset({ x: 0, y: 0, lx: 0, ly: 0 });
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      // Momentary mechanical press feedback
      setIsPressed(true);
      setTimeout(() => setIsPressed(false), 120);
      onClick?.(e);
    },
    [onClick]
  );

  const buttonTransform = isPressed
    ? `translate3d(${offset.x}px, ${offset.y + 1.5}px, 0) scale(0.95)`
    : isHovered
    ? `translate3d(${offset.x}px, ${offset.y}px, 0)`
    : 'translate3d(0, 0, 0)';

  const labelTransform = isHovered
    ? `translate3d(${offset.lx}px, ${offset.ly}px, 0)`
    : 'translate3d(0, 0, 0)';

  // Spring reset uses cubic-bezier(0.175, 0.885, 0.32, 1.275) per specification
  const transitionStyle = isHovered
    ? 'transform 0.08s ease-out, background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease'
    : 'transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275), background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease';

  const labelTransitionStyle = isHovered
    ? 'transform 0.08s ease-out'
    : 'transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

  const dangerTheme = {
    color: '#B3263A',
    borderColor: isHovered ? 'rgba(179, 38, 58, 0.48)' : 'rgba(179, 38, 58, 0.26)',
    background: isPressed
      ? 'rgba(179, 38, 58, 0.18)'
      : isHovered
      ? 'rgba(179, 38, 58, 0.09)'
      : 'rgba(255, 255, 255, 0.35)',
    boxShadow: isHovered
      ? '0 3px 12px rgba(179, 38, 58, 0.14)'
      : '0 1px 3px rgba(0, 0, 0, 0.03)',
  };

  const normalTheme = {
    color: active ? '#E4572E' : '#16202B',
    borderColor: active
      ? '#E4572E'
      : isHovered
      ? 'rgba(22, 32, 43, 0.36)'
      : 'rgba(22, 32, 43, 0.18)',
    background: isPressed
      ? 'rgba(22, 32, 43, 0.12)'
      : isHovered
      ? 'rgba(22, 32, 43, 0.06)'
      : 'rgba(255, 255, 255, 0.45)',
    boxShadow: isHovered
      ? '0 3px 12px rgba(22, 32, 43, 0.08)'
      : '0 1px 3px rgba(0, 0, 0, 0.03)',
  };

  const theme = danger ? dangerTheme : normalTheme;

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      title={title}
      aria-label={ariaLabel}
      className={className}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5px 12px',
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: theme.borderColor,
        borderRadius: 9999,
        background: theme.background,
        color: theme.color,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.04em',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        outline: 'none',
        transform: buttonTransform,
        transition: transitionStyle,
        boxShadow: theme.boxShadow,
        touchAction: 'manipulation',
        ...style,
      }}
    >
      <span
        style={{
          display: 'inline-block',
          transform: labelTransform,
          transition: labelTransitionStyle,
          pointerEvents: 'none',
        }}
      >
        {children}
      </span>
    </button>
  );
}
