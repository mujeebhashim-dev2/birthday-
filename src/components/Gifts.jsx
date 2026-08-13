import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Heart } from 'lucide-react';

export default function Gifts() {
  const [openedGifts, setOpenedGifts] = useState({
    gift1: false,
    gift2: false,
    gift3: false
  });
  
  const surprises = {
    gift1: "May all your dreams take flight today! 🌟",
    gift2: "Wishing you a year full of happiness, sweet laughter, and health! 💖",
    gift3: "You deserve all the love, magic, and smiles in the world! 🌸"
  };

  const handleOpenGift = (giftKey) => {
    if (openedGifts[giftKey]) return;
    
    setOpenedGifts(prev => ({ ...prev, [giftKey]: true }));
    
    // Trigger small bursts of confetti
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });
  };

  return (
    <div className="gifts-section" id="gifts">
      <h2>🎁 Unbox Your Surprises</h2>
      <p>Tap each gift box to reveal your birthday surprises!</p>

      <div className="gifts-row">
        {/* Gift 1 */}
        <div className="gift-box-wrapper" onClick={() => handleOpenGift('gift1')}>
          <div className={`gift-box ${openedGifts.gift1 ? 'opened' : ''}`}>
            <div className="gift-bow"></div>
            <div className="gift-lid"></div>
            <div className="gift-side"></div>
            <div className="gift-side horizontal"></div>
          </div>
          
          <AnimatePresence>
            {openedGifts.gift1 && (
              <motion.div 
                className="gift-reveal-card glass-panel"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                style={{ background: 'var(--primary-light)' }}
              >
                <div style={{ color: 'var(--primary-dark)', display: 'flex', justifyContent: 'center', marginBottom: '5px' }}>
                  <Heart size={20} fill="currentColor" />
                </div>
                <p style={{ fontSize: '0.95rem' }}>{surprises.gift1}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Gift 2 */}
        <div className="gift-box-wrapper" onClick={() => handleOpenGift('gift2')}>
          <div className={`gift-box ${openedGifts.gift2 ? 'opened' : ''}`} style={{ '--primary-color': '#ffd166', '--primary-dark': '#cca025' }}>
            <div className="gift-bow"></div>
            <div className="gift-lid"></div>
            <div className="gift-side"></div>
            <div className="gift-side horizontal"></div>
          </div>
          
          <AnimatePresence>
            {openedGifts.gift2 && (
              <motion.div 
                className="gift-reveal-card glass-panel"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                style={{ background: '#fffbeb' }}
              >
                <div style={{ color: '#cca025', display: 'flex', justifyContent: 'center', marginBottom: '5px' }}>
                  <Heart size={20} fill="currentColor" />
                </div>
                <p style={{ fontSize: '0.95rem' }}>{surprises.gift2}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Gift 3 */}
        <div className="gift-box-wrapper" onClick={() => handleOpenGift('gift3')}>
          <div className={`gift-box ${openedGifts.gift3 ? 'opened' : ''}`} style={{ '--primary-color': '#b5179e', '--primary-dark': '#7209b7' }}>
            <div className="gift-bow"></div>
            <div className="gift-lid"></div>
            <div className="gift-side"></div>
            <div className="gift-side horizontal"></div>
          </div>
          
          <AnimatePresence>
            {openedGifts.gift3 && (
              <motion.div 
                className="gift-reveal-card glass-panel"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                style={{ background: '#fdf0fd' }}
              >
                <div style={{ color: '#7209b7', display: 'flex', justifyContent: 'center', marginBottom: '5px' }}>
                  <Heart size={20} fill="currentColor" />
                </div>
                <p style={{ fontSize: '0.95rem' }}>{surprises.gift3}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
