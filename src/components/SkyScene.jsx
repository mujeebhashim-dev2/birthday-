import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function SkyScene() {
  // Generate random twinkling stars
  const stars = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 50}%`, // only in top half of screen
      size: Math.random() * 2 + 1,
      delay: Math.random() * 4,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  return (
    <div className="sky-aurora">
      {/* Twilight stars */}
      {stars.map((s) => (
        <div
          key={s.id}
          className="sky-star anim-twinkle"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            opacity: Math.random() * 0.7 + 0.3,
          }}
        />
      ))}

      {/* Aurora Borealis Waves */}
      <div className="aurora-band a1" />
      <div className="aurora-band a2" />
      <div className="aurora-band a3" />

      {/* Full Moon */}
      <div className="sky-moon" />

      {/* Diagonal Shooting Stars */}
      <div className="shooting-star" style={{ top: '10%', left: '5%', animationDelay: '0s', animationDuration: '6s' }} />
      <div className="shooting-star" style={{ top: '22%', left: '30%', animationDelay: '3s', animationDuration: '8s' }} />
      <div className="shooting-star" style={{ top: '5%', left: '60%', animationDelay: '1.5s', animationDuration: '5s' }} />
      <div className="shooting-star" style={{ top: '18%', left: '15%', animationDelay: '4.5s', animationDuration: '7s' }} />
      <div className="shooting-star" style={{ top: '12%', left: '50%', animationDelay: '6s', animationDuration: '6s' }} />

      {/* Floating lanterns */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="lantern"
          style={{
            bottom: '-50px',
            left: `${15 + i * 16 + Math.random() * 4}%`,
            animationDelay: `${i * 3}s`,
            animationDuration: `${12 + Math.random() * 6}s`,
          }}
        >
          🏮
        </div>
      ))}
    </div>
  );
}
