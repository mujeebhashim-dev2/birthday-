import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Balloons() {
  const [balloons, setBalloons] = useState([]);

  // Generate balloon types
  const colors = [
    'rgba(255, 143, 163, 0.85)', // Pink
    'rgba(255, 209, 102, 0.85)', // Gold
    'rgba(199, 125, 255, 0.85)', // Lavender
    'rgba(76, 201, 240, 0.85)',  // Cyan/Blue
    'rgba(255, 255, 255, 0.7)'   // Transparent
  ];

  const shapes = ['circle', 'heart'];

  const spawnBalloon = () => {
    setBalloons((prev) => {
      if (prev.length >= 2) return prev; // max 2 balloons
      const id = Math.random();
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shape = 'heart'; // only heart shapes for romance
      const left = `${Math.random() * 80 + 10}%`;
      const size = Math.floor(Math.random() * 30) + 55;
      const speed = Math.random() * 6 + 10; // slower rise

      return [...prev, { id, color, shape, left, size, speed }];
    });
  };

  useEffect(() => {
    // Spawn a balloon every 12 seconds
    const interval = setInterval(spawnBalloon, 12000);
    spawnBalloon();
    return () => clearInterval(interval);
  }, []);

  const handlePop = (id, e) => {
    e.stopPropagation();
    
    // Play pop animation or effect
    setBalloons((prev) => prev.filter((b) => b.id !== id));
  };

  // Clean up balloons that rise past screen
  useEffect(() => {
    const cleanup = setInterval(() => {
      // Simple timer check is enough because css keyframe finishes in max 14s
      setBalloons((prev) => prev.slice(-30)); // limit max memory size to latest 30
    }, 15000);
    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className="balloon-layer">
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="balloon"
          onClick={(e) => handlePop(balloon.id, e)}
          style={{
            left: balloon.left,
            width: `${balloon.size}px`,
            height: balloon.shape === 'heart' ? `${balloon.size}px` : `${balloon.size * 1.2}px`,
            background: balloon.color,
            animationDuration: `${balloon.speed}s`,
            borderRadius: balloon.shape === 'heart' ? '50% 50% 0 0' : '',
            transform: balloon.shape === 'heart' ? 'rotate(-45deg)' : ''
          }}
        >
          {balloon.shape === 'heart' && (
            <>
              {/* CSS Heart Balloon additions */}
              <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: balloon.color,
                borderRadius: '50%',
                top: 0,
                left: `${balloon.size * 0.4}px`
              }} />
              <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: balloon.color,
                borderRadius: '50%',
                top: `${balloon.size * 0.4}px`,
                left: 0
              }} />
            </>
          )}
          <div className="balloon-string"></div>
        </div>
      ))}
    </div>
  );
}
