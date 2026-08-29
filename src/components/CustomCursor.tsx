import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export const CustomCursor: React.FC = () => {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Motion values for smooth cursor tracking
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring physics for trailing follower
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const trailX = useSpring(mouseX, springConfig);
  const trailY = useSpring(mouseY, springConfig);

  // Dynamic color depending on active route
  const currentPath = location.pathname;
  const isMpk = currentPath === '/mpk';
  const isPks = currentPath === '/pks';

  const themeColors = isMpk
    ? {
        fill: '#059669', // Emerald
        glow: 'rgba(5, 150, 105, 0.4)',
        ring: 'border-emerald-500',
      }
    : isPks
    ? {
        fill: '#e11d48', // Rose/Red
        glow: 'rgba(225, 29, 72, 0.4)',
        ring: 'border-rose-500',
      }
    : {
        fill: '#0284c7', // Blue/Sky
        glow: 'rgba(2, 132, 199, 0.4)',
        ring: 'border-sky-500',
      };

  useEffect(() => {
    // Only enable on non-touch desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Detect clickable elements hover
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInteractive = Boolean(
        target.closest('a, button, input, textarea, select, [role="button"], .cursor-pointer')
      );
      setIsHovered(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousemove', handleElementHover);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousemove', handleElementHover);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block overflow-hidden">
      
      {/* 1. Trailing Radar Glow Ring */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isClicking ? 0.75 : isHovered ? 1.6 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border border-dashed ${themeColors.ring} pointer-events-none transition-colors duration-300`}
      >
        {/* Soft Pulse Glow Background */}
        <div 
          className="w-full h-full rounded-full opacity-30 animate-ping pointer-events-none"
          style={{ backgroundColor: themeColors.fill }}
        />
      </motion.div>

      {/* 2. Main Supersonic Jet / Plane Cursor Pointer */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-20%',
          translateY: '-20%',
        }}
        animate={{
          scale: isClicking ? 0.85 : isHovered ? 1.25 : 1,
          rotate: isHovered ? 15 : 0,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 350 }}
        className="fixed top-0 left-0 pointer-events-none filter drop-shadow-md"
      >
        {/* Supersonic Jet Plane SVG */}
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-150"
        >
          {/* Jet Body Outline */}
          <path
            d="M3 3L10.5 21L12.5 13.5L20.5 11.5L3 3Z"
            fill={themeColors.fill}
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Cockpit / Wing detail */}
          <path
            d="M12.5 13.5L3 3"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

    </div>
  );
};
