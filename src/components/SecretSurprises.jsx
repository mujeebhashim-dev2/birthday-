import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const SURPRISES = [
  { id: 1, top: '15%', left: '8%', emoji: '💖', quote: 'You are my blue sky, my sweetest dream.' },
  { id: 2, top: '45%', right: '6%', emoji: '🌹', quote: 'I fell in love with your soul before I could touch your skin.' },
  { id: 3, top: '75%', left: '5%', emoji: '💎', quote: 'You are a rare gem, and I am blessed to hold you.' },
  { id: 4, top: '30%', left: '75%', emoji: '⭐️', quote: 'Written in the stars, bound by our hearts.' },
  { id: 5, top: '85%', right: '12%', emoji: '🌸', quote: 'Love is a garden, and you are my blooming rose.' },
];

export default function SecretSurprises() {
  const [activeQuote, setActiveQuote] = useState(null);

  const handleClickSurprise = (s, e) => {
    e.stopPropagation();
    setActiveQuote(s.quote);
    
    // Confetti burst from target coordinate if possible, or center
    confetti({
      particleCount: 40,
      spread: 45,
      colors: ['#ff4d6d', '#ffd166', '#fff'],
    });

    // Auto-clear quote after 3.5s
    setTimeout(() => {
      setActiveQuote(null);
    }, 3500);
  };

  return (
    <>
      {/* Absolute floating interactive targets */}
      {SURPRISES.map((s) => (
        <motion.div
          key={s.id}
          onClick={(e) => handleClickSurprise(s, e)}
          whileHover={{ scale: 1.3, rotate: 15 }}
          className="anim-pulse"
          style={{
            position: 'absolute',
            top: s.top,
            left: s.left,
            right: s.right,
            fontSize: '1.4rem',
            cursor: 'pointer',
            zIndex: 40,
            userSelect: 'none',
          }}
        >
          {s.emoji}
        </motion.div>
      ))}

      {/* Pop up message alert */}
      <AnimatePresence>
        {activeQuote && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            style={{
              position: 'fixed',
              bottom: '120px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(255, 77, 109, 0.95)',
              border: '1px solid #fff',
              borderRadius: '20px',
              padding: '12px 24px',
              color: '#fff',
              fontFamily: 'Dancing Script, cursive',
              fontSize: '1.25rem',
              textAlign: 'center',
              boxShadow: '0 8px 30px rgba(255, 77, 109, 0.4)',
              zIndex: 9999,
              maxWidth: '300px',
            }}
          >
            {activeQuote}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
