import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Music, Star } from 'lucide-react';

const SCENES = [
  {
    id: 1,
    title: 'Walking Together 🚶‍♂️🚶‍♀️',
    caption: 'Every step by your side is a path of pure joy...',
    coupleMarkup: (
      <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-end', position: 'relative' }}>
        {/* Boy silhouette */}
        <svg width="40" height="90" viewBox="0 0 40 90" style={{ fill: '#ffd166', filter: 'drop-shadow(0 0 8px #ffd166)' }}>
          <circle cx="20" cy="15" r="10" />
          <path d="M10 28 C15 28 15 45 15 55 L12 85 L20 85 L22 60 L24 85 L32 85 L29 55 C29 45 29 28 34 28 C28 28 20 28 10 28 Z" />
        </svg>
        {/* Hand hold connection */}
        <span style={{ fontSize: '1.5rem', color: '#ffb3c1', position: 'absolute', bottom: '30px', left: '22px' }}>🤝</span>
        {/* Girl silhouette */}
        <svg width="40" height="90" viewBox="0 0 40 90" style={{ fill: '#ff758f', filter: 'drop-shadow(0 0 8px #ff758f)' }}>
          <circle cx="20" cy="15" r="10" />
          <path d="M10 28 C15 28 15 42 15 50 L12 85 L18 85 L20 62 L22 85 L28 85 L25 50 C25 42 25 28 30 28 Z" />
          <path d="M10 40 L30 40 L25 65 L15 65 Z" fill="#ff758f" /> {/* skirt */}
        </svg>
      </div>
    ),
    decor: <Heart size={24} color="#ff4d6d" fill="#ff4d6d" />,
  },
  {
    id: 2,
    title: 'Dancing Under Stars 💃🕺',
    caption: 'Dancing in the spotlight of the silver moon...',
    coupleMarkup: (
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
        style={{
          width: '130px',
          height: '130px',
          borderRadius: '50%',
          border: '2px dashed rgba(255,255,255,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Dance boy silhouette */}
        <svg width="35" height="75" viewBox="0 0 40 90" style={{ fill: '#ffd166', transform: 'rotate(-20deg)', position: 'absolute', left: '15px' }}>
          <circle cx="20" cy="15" r="10" />
          <path d="M10 28 C15 28 15 45 15 55 L12 85 L20 85 L22 60 L24 85 L32 85 L29 55 C29 45 29 28 34 28 Z" />
        </svg>
        {/* Dance girl silhouette */}
        <svg width="35" height="75" viewBox="0 0 40 90" style={{ fill: '#ff758f', transform: 'rotate(20deg)', position: 'absolute', right: '15px' }}>
          <circle cx="20" cy="15" r="10" />
          <path d="M10 28 C15 28 15 42 15 50 L12 85 L18 85 L20 62 L22 85 L28 85 L25 50 Z" />
          <path d="M10 40 L30 40 L25 65 L15 65 Z" fill="#ff758f" />
        </svg>
      </motion.div>
    ),
    decor: <Music size={24} color="#4cc9f0" />,
  },
  {
    id: 3,
    title: 'Warm Embrace 🤗',
    caption: 'In your arms is where my heart finds its home...',
    coupleMarkup: (
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Embracing couple silhouette */}
        <svg width="80" height="95" viewBox="0 0 80 95" style={{ fill: 'url(#hugGrad)', filter: 'drop-shadow(0 0 12px #ff4d6d)' }}>
          <defs>
            <linearGradient id="hugGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffd166" />
              <stop offset="50%" stopColor="#ff4d6d" />
              <stop offset="100%" stopColor="#c77dff" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="15" r="9" />
          <circle cx="48" cy="15" r="9" />
          <path d="M20 30 C30 25, 50 25, 60 30 C65 35, 65 50, 60 60 L62 90 L52 90 L50 68 L48 90 L38 90 L36 68 L34 90 L24 90 L26 60 C20 50, 15 35, 20 30 Z" />
        </svg>
      </div>
    ),
    decor: <Heart size={24} color="#ff758f" fill="#ff758f" />,
  },
  {
    id: 4,
    title: 'Watching Fireworks 🎆',
    caption: 'Watching the sky light up with our future...',
    coupleMarkup: (
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-end', transform: 'scaleX(-1)' }}>
        {/* Sitting couple silhouettes */}
        <svg width="90" height="70" viewBox="0 0 90 70" style={{ fill: '#ffb3c1', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.4))' }}>
          {/* Sitting left */}
          <circle cx="30" cy="18" r="8" />
          <path d="M20 30 L40 30 L38 55 L15 52 Z" />
          <path d="M15 52 L35 65 L45 65 L40 55" />
          {/* Sitting right */}
          <circle cx="55" cy="18" r="8" />
          <path d="M45 30 L65 30 L63 55 L40 52 Z" />
          <path d="M40 52 L60 65 L70 65 L65 55" />
        </svg>
      </div>
    ),
    decor: <Sparkles size={24} color="#ffd166" />,
  },
];

export default function CoupleAnimation() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SCENES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const active = SCENES[activeIdx];

  return (
    <div className="couple-section" id="couple">
      <h2 className="section-title-fancy anim-rainbow">💑 Our Forever Story</h2>
      <p className="section-subtitle">A animated celebration of our sweetest shared moments.</p>

      {/* Twinkling Fireflies */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="firefly"
          style={{
            top: `${10 + Math.random() * 60}%`,
            left: `${10 + Math.random() * 80}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        />
      ))}

      <div className="scene-container">
        {/* Spot light radial glow behind */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, rgba(255, 77, 109, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.6 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '20px',
              }}
            >
              {/* Couple markup */}
              {active.coupleMarkup}

              {/* Float decor indicator */}
              <motion.div
                animate={{ y: [-10, -30, -10], opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                style={{ position: 'absolute', top: '10px' }}
              >
                {active.decor}
              </motion.div>

              <h3 style={{ margin: '10px 0 0', color: '#ffb3c1', fontFamily: 'Cinzel, serif', fontSize: '1.25rem' }}>
                {active.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'Dancing Script, cursive',
                  fontSize: '1.2rem',
                  color: 'rgba(255,255,255,0.85)',
                  textAlign: 'center',
                  maxWidth: '300px',
                }}
              >
                {active.caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation scene dots */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '16px', zIndex: 10 }}>
        {SCENES.map((_, i) => (
          <div key={i} className={`scene-dot ${i === activeIdx ? 'active' : ''}`} onClick={() => setActiveIdx(i)} />
        ))}
      </div>
    </div>
  );
}
