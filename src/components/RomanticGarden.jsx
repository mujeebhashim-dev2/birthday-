import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function RomanticGarden() {
  const petals = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      delay: Math.random() * 4,
      duration: Math.random() * 5 + 4,
      scale: Math.random() * 0.4 + 0.6,
      rotate: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="garden-section" id="garden">
      <h2 className="section-title-fancy anim-rainbow">🌹 Our Magical Garden</h2>
      <p className="section-subtitle">
        A sanctuary where our love blooms like roses, and butterflies whisper our name.
      </p>

      {/* Cherry trees on sides */}
      <div className="cherry-tree left">🌳🌸</div>
      <div className="cherry-tree right">🌳🌸</div>

      {/* Sparkling Water Fountain in Center */}
      <div style={{ position: 'relative', margin: '40px auto', zIndex: 10 }}>
        <motion.div
          animate={{ scale: [1, 1.1, 1], boxShadow: ['0 0 20px #4cc9f088', '0 0 50px #4cc9f0', '0 0 20px #4cc9f088'] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #e0f7fa 0%, #4cc9f0 80%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '3px solid #fff',
          }}
        >
          <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 0 8px #fff)' }}>
            {/* Fountain base */}
            <path d="M10 50 L50 50 L45 55 L15 55 Z" fill="#b0bec5" />
            <path d="M22 35 L38 35 L35 50 L25 50 Z" fill="#90a4ae" />
            {/* Fountain layers */}
            <path d="M15 35 Q30 25 45 35 Q40 40 20 40 Z" fill="#b0bec5" />
            <path d="M20 22 Q30 15 40 22 Z" fill="#cfd8dc" />
            <path d="M28 10 L32 10 L32 22 L28 22 Z" fill="#90a4ae" />
            {/* Water streams */}
            <path d="M30 10 Q10 25 12 35" fill="none" stroke="#e0f7fa" strokeWidth="2.5" />
            <path d="M30 10 Q50 25 48 35" fill="none" stroke="#e0f7fa" strokeWidth="2.5" />
            <path d="M30 10 L30 5" fill="none" stroke="#e0f7fa" strokeWidth="3" />
          </svg>
        </motion.div>
        {/* Splash particles */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-10, -50, 0],
              x: [0, (i - 2.5) * 18, (i - 2.5) * 22],
              scale: [0.8, 1.2, 0.4],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.25 }}
            style={{
              position: 'absolute',
              top: '20px',
              left: '60px',
              fontSize: '1rem',
              color: '#fff',
            }}
          >
            💧
          </motion.div>
        ))}
      </div>

      {/* Winding Stone Pathway */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '20px 0', alignItems: 'center' }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: '60px',
              height: '30px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              transform: `translateX(${(i % 2 === 0 ? 1 : -1) * 20}px)`,
              boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
            }}
          />
        ))}
      </div>

      {/* Heart-Shaped Bushes */}
      <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', margin: '30px 0' }}>
        <motion.div
          whileHover={{ scale: 1.15 }}
          style={{
            fontSize: '3.5rem',
            filter: 'drop-shadow(0 4px 10px rgba(0,200,0,0.3))',
            cursor: 'pointer',
          }}
        >
          🌳❤️
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.15 }}
          style={{
            fontSize: '3.5rem',
            filter: 'drop-shadow(0 4px 10px rgba(0,200,0,0.3))',
            cursor: 'pointer',
          }}
        >
          ❤️🌳
        </motion.div>
      </div>

      {/* Interactive Swing */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
        <motion.div
          animate={{ rotate: [-6, 6, -6] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transformOrigin: 'top center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Swing ropes */}
          <div style={{ display: 'flex', gap: '50px' }}>
            <div style={{ width: '2px', height: '90px', background: 'rgba(255,255,255,0.4)' }} />
            <div style={{ width: '2px', height: '90px', background: 'rgba(255,255,255,0.4)' }} />
          </div>
          {/* Swing seat */}
          <div
            style={{
              width: '74px',
              height: '8px',
              background: '#8d6e63',
              borderRadius: '4px',
              border: '1px solid #5d4037',
              boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '1.2rem', marginTop: '-30px' }}>🧸</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Flowers and Petals Layer */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="garden-petal"
          style={{
            left: p.left,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `scale(${p.scale}) rotate(${p.rotate}deg)`,
          }}
        >
          {p.id % 3 === 0 ? '🌸' : p.id % 3 === 1 ? '🌹' : '🌷'}
        </div>
      ))}
    </div>
  );
}
