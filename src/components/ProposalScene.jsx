import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function ProposalScene() {
  const [isOpen, setIsOpen] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');
  const fullText = '"Will You Always Be Mine?" 💕';

  const handleOpenBox = () => {
    if (!isOpen) {
      setIsOpen(true);
      // Fire heart confetti burst
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ff4d6d', '#ff85a1', '#ffb3c1', '#ffd166'],
      });
    }
  };

  // Typewriter effect when box opens
  useEffect(() => {
    if (isOpen) {
      let index = 0;
      setTypewriterText('');
      const timer = setInterval(() => {
        setTypewriterText((prev) => prev + fullText.charAt(index));
        index++;
        if (index >= fullText.length) {
          clearInterval(timer);
        }
      }, 80);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  return (
    <div className="proposal-section" id="proposal">
      <h2 className="section-title-fancy anim-golden-shine">💍 A Promise Forever</h2>
      <p className="section-subtitle">Tap the ring box to open my heart and make a lifetime vow.</p>

      {/* Floating Sparkling Diamonds */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="anim-glitter"
            style={{
              position: 'absolute',
              top: `${15 + Math.random() * 60}%`,
              left: `${10 + i * 15}%`,
              fontSize: '1.5rem',
              animationDelay: `${i * 0.4}s`,
            }}
          >
            💎
          </div>
        ))}
      </div>

      <div className="ring-box-wrapper" onClick={handleOpenBox}>
        <div className="ring-box">
          {/* Ribbon */}
          <div className="ring-box-ribbon" />
          <div className="ring-box-ribbon-h" />

          {/* Lid (Opens when clicked) */}
          <div className={`ring-box-lid ${isOpen ? 'open' : ''}`}>
            {!isOpen && <div className="ring-box-bow">🎀</div>}
          </div>

          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={isOpen ? { scale: 1.25, rotate: 0 } : { scale: 0 }}
            transition={{ type: 'spring', delay: 0.4, stiffness: 120 }}
            className="anim-diamond"
            style={{ zIndex: 5 }}
          >
            <svg width="80" height="80" viewBox="0 0 100 100">
              {/* Ring circle */}
              <circle cx="50" cy="62" r="22" fill="none" stroke="#ffd700" strokeWidth="8" style={{ filter: 'drop-shadow(0 0 4px #ffd700)' }} />
              {/* Diamond clasp */}
              <rect x="42" y="34" width="16" height="8" fill="#daa520" rx="2" />
              {/* Brilliant diamond crystal */}
              <polygon points="50,12 66,28 60,36 40,36 34,28" fill="#e0f7fa" stroke="#4cc9f0" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 10px #4cc9f0)' }} />
              <polygon points="50,12 40,28 60,28" fill="#ffffff" opacity="0.8" />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Proposal Question and Message list */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ marginTop: '40px', textAlign: 'center', zIndex: 10 }}
          >
            <h1
              className="anim-glow"
              style={{
                fontFamily: 'Great Vibes, cursive',
                fontSize: '2.5rem',
                color: '#ff4d6d',
                margin: '20px 0',
              }}
            >
              {typewriterText}
            </h1>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                fontFamily: 'Dancing Script, cursive',
                fontSize: '1.35rem',
                color: 'rgba(255,255,255,0.85)',
              }}
            >
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                Every moment with you is a treasure ✨
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
                You are my forever person 🌹
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>
                My heart beats only for you 💖
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }}>
                Together forever, always 👫
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5 }}>
                I choose you, today and always 💍
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
