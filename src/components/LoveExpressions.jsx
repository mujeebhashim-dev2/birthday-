import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Languages } from 'lucide-react';

const loveStyles = [
  {
    text: "I Love You",
    font: "var(--font-fancy)",
    styleClass: "love-calligraphy",
    desc: "Elegant Gold Calligraphy"
  },
  {
    text: "I LOVE YOU",
    font: "var(--font-elegant)",
    styleClass: "love-neon",
    desc: "Vibrant Neon Glow"
  },
  {
    text: "i love you",
    font: "var(--font-handwritten)",
    styleClass: "love-shimmer",
    desc: "Golden Pink Shimmer"
  },
  {
    text: "Always In My Heart",
    font: "var(--font-body)",
    styleClass: "love-3d",
    desc: "3D Floating Lilac"
  },
  {
    text: "Forever & Always",
    font: "var(--font-fancy)",
    styleClass: "love-rainbow",
    desc: "Prismatic Rainbow Shift"
  },
  {
    text: "My Sweet Birthday Girl",
    font: "var(--font-body)",
    styleClass: "love-minimal-glow",
    desc: "Minimalist Soft Glow"
  },
  {
    text: "I Adore You",
    font: "var(--font-handwritten)",
    styleClass: "love-bounce",
    desc: "Kawaii Bounce Effect"
  }
];

export default function LoveExpressions() {
  const [activeStyle, setActiveStyle] = useState(0);
  const [floatingLoves, setFloatingLoves] = useState([]);

  // Auto transition styles
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStyle((prev) => (prev + 1) % loveStyles.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const triggerFloatLove = () => {
    const randomStyle = loveStyles[Math.floor(Math.random() * loveStyles.length)];
    const newFloat = {
      id: Math.random(),
      text: randomStyle.text,
      font: randomStyle.font,
      styleClass: randomStyle.styleClass,
      left: `${Math.random() * 70 + 15}%`,
      rotate: Math.random() * 30 - 15,
      scale: Math.random() * 0.4 + 0.8,
      speed: Math.random() * 3 + 4 // 4s to 7s
    };

    setFloatingLoves((prev) => [...prev, newFloat]);
  };

  // Clean up floating loves
  useEffect(() => {
    if (floatingLoves.length === 0) return;
    const timer = setTimeout(() => {
      setFloatingLoves((prev) => prev.slice(1));
    }, 6000);
    return () => clearTimeout(timer);
  }, [floatingLoves]);

  return (
    <div className="love-expressions-section" id="love-notes">
      <h2>💖 Expressions of Love</h2>
      <p>Tap the hearts to send glowing expressions in different artistic styles!</p>

      {/* Interactive Trigger Button */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '30px 0' }}>
        <button 
          className="start-btn animate-pulse-glow"
          onClick={triggerFloatLove}
          style={{ gap: '10px' }}
        >
          <Heart size={20} fill="white" /> Click for Love Burst <Sparkles size={18} />
        </button>
      </div>

      {/* Main Styles Showcase Display */}
      <div className="love-showcase-box glass-panel">
        <div className="showcase-header">
          <Languages size={18} />
          <span>Style: {loveStyles[activeStyle].desc}</span>
        </div>
        
        <div className="love-text-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle}
              initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotate: 3 }}
              transition={{ duration: 0.6 }}
              className={`showcase-love-text ${loveStyles[activeStyle].styleClass}`}
              style={{ fontFamily: loveStyles[activeStyle].font }}
            >
              {loveStyles[activeStyle].text}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Expressions Layer */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
        {floatingLoves.map((love) => (
          <motion.div
            key={love.id}
            className={`floating-love-text ${love.styleClass}`}
            initial={{ y: '250px', opacity: 0, scale: 0.5 }}
            animate={{ 
              y: '-250px', 
              opacity: [0, 1, 1, 0],
              scale: [0.5, love.scale, love.scale, 0.5],
              rotate: love.rotate
            }}
            transition={{ duration: love.speed, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              left: love.left,
              fontFamily: love.font,
              fontSize: '2rem',
              whiteSpace: 'nowrap'
            }}
          >
            {love.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
