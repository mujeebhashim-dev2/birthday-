import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

// Lists to generate 100 unique styled messages
const fonts = [
  'Great Vibes', 'Dancing Script', 'Allura', 'Parisienne', 
  'Sacramento', 'Pacifico', 'Alex Brush', 'Tangerine', 
  'Cinzel', 'Monsieur La Doulaise'
];

const emojis = ['❤️', '💖', '💕', '💘', '💗', '💝', '💞', '💓', '💟', '🌹'];

const styles = [
  { name: 'Gold Luxury', class: 'love-calligraphy' },
  { name: 'Neon Glow', class: 'love-neon' },
  { name: 'Pink Shimmer', class: 'love-shimmer' },
  { name: '3D Extruded', class: 'love-3d' },
  { name: 'Rainbow Prismatic', class: 'love-rainbow' },
  { name: 'Soft Peach Glow', class: 'love-minimal-glow' },
  { name: 'Playful Jump', class: 'love-bounce' },
  { name: 'Deep Burgundy Metallic', class: 'love-burgundy' },
  { name: 'Shadow Outline', class: 'love-outline' },
  { name: 'Frosted Glassmorphism', class: 'love-glass-box' }
];

const animations = [
  'bounce', 'float', 'heartbeat', 'rotate', 'zoom', 
  'flip', 'slide-left', 'slide-right', 'pulse-glow', 'wave'
];

// Generate 100 unique Love Messages
const generate100Loves = () => {
  const result = [];
  for (let i = 0; i < 100; i++) {
    const fontIndex = i % fonts.length;
    const emojiIndex = (i + 2) % emojis.length;
    const styleIndex = (i + 5) % styles.length;
    const animIndex = (i + 7) % animations.length;
    
    // Vary casing and wording
    let text = "I Love You";
    if (i % 3 === 1) text = "I LOVE YOU";
    if (i % 3 === 2) text = "i love you";
    if (i % 7 === 0) text = "I Love You So Much";

    result.push({
      id: i,
      text,
      emoji: emojis[emojiIndex],
      font: fonts[fontIndex],
      styleClass: styles[styleIndex].class,
      animClass: `anim-${animations[animIndex]}`,
      styleName: styles[styleIndex].name,
      animName: animations[animIndex]
    });
  }
  return result;
};

const lovesList = generate100Loves();

export default function LoveConfessions100() {
  const [visible, setVisible] = useState(false);
  const [clicks, setClicks] = useState([]);

  const handleCardClick = (id, e) => {
    e.stopPropagation();
    
    // Confetti burst at click location
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 30,
      angle: 90,
      spread: 45,
      origin: { x, y },
      colors: ['#ff4d6d', '#ff758f', '#ffccd5', '#ffd166']
    });

    // Add heart animation element
    const clickId = Math.random();
    setClicks((prev) => [
      ...prev,
      { id: clickId, x: e.clientX, y: e.clientY }
    ]);

    setTimeout(() => {
      setClicks((prev) => prev.filter(c => c.id !== clickId));
    }, 1000);
  };

  return (
    <div className="love-confessions-container" id="love-100">
      <h2>❤️ 100 Reasons I Love You</h2>
      <p>Click the button below to unleash 100 uniquely designed confessions of love!</p>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <button 
          className="start-btn animate-pulse-glow"
          onClick={() => setVisible(!visible)}
        >
          {visible ? "Hide Confessions" : "Show 100 I Love You"} <Heart size={20} fill="white" />
        </button>
      </div>

      <AnimatePresence>
        {visible && (
          <motion.div 
            className="loves-grid"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.8 }}
          >
            {lovesList.map((love, idx) => (
              <motion.div
                key={love.id}
                className={`love-card glass-panel ${love.styleClass} ${love.animClass}`}
                onClick={(e) => handleCardClick(love.id, e)}
                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: idx * 0.015, type: 'spring', stiffness: 80 }}
                style={{
                  fontFamily: love.font,
                  cursor: 'pointer'
                }}
              >
                <span className="love-emoji">{love.emoji}</span>
                <span className="love-msg-text">{love.text}</span>
                
                {/* Meta debug tooltips on hover for rich premium feel */}
                <div className="love-card-tooltip">
                  <span>Font: {love.font}</span>
                  <span>Style: {love.styleName}</span>
                  <span>Anim: {love.animName}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating hearts clicked burst */}
      {clicks.map((c) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 1, scale: 0.5, y: 0 }}
          animate={{ opacity: 0, scale: 2, y: -80, x: Math.random() * 40 - 20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            left: c.x - 15,
            top: c.y - 15,
            color: 'var(--primary-dark)',
            pointerEvents: 'none',
            zIndex: 9999,
            fontSize: '1.8rem'
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
