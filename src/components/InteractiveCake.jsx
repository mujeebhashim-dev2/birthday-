import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';

export default function InteractiveCake() {
  const [candles, setCandles] = useState([
    { id: 1, lit: true, smoked: false },
    { id: 2, lit: true, smoked: false },
    { id: 3, lit: true, smoked: false },
    { id: 4, lit: true, smoked: false },
    { id: 5, lit: true, smoked: false }
  ]);
  const [showWishModal, setShowWishModal] = useState(false);
  const [wish, setWish] = useState('');
  const [wishMade, setWishMade] = useState(false);

  const handleBlowCandle = (id) => {
    setCandles(prev => {
      const updated = prev.map(c => c.id === id ? { ...c, lit: false } : c);
      
      // If all candles are now unlit, trigger celebration & wishes modal
      const allBlown = updated.every(c => !c.lit);
      if (allBlown) {
        // Trigger massive confetti
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
        
        setTimeout(() => {
          setShowWishModal(true);
        }, 800);
      }
      
      return updated;
    });

    // Reset smoke after a short delay
    setTimeout(() => {
      setCandles(prev => prev.map(c => c.id === id ? { ...c, smoked: true } : c));
    }, 1500);
  };

  const handleSendWish = (e) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setWishMade(true);
    setShowWishModal(false);
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });
  };

  const resetCake = () => {
    setCandles([
      { id: 1, lit: true, smoked: false },
      { id: 2, lit: true, smoked: false },
      { id: 3, lit: true, smoked: false },
      { id: 4, lit: true, smoked: false },
      { id: 5, lit: true, smoked: false }
    ]);
    setWish('');
    setWishMade(false);
  };

  return (
    <div className="cake-section" id="cake">
      <h2>🎂 Make A Wish</h2>
      <p>Tap each candle flame to blow it out and make your birthday wish!</p>

      <div className="cake-container">
        {/* Row of Candles */}
        <div className="candles-row">
          {candles.map((candle) => (
            <div 
              key={candle.id} 
              className="candle-wrapper"
              onClick={() => candle.lit && handleBlowCandle(candle.id)}
            >
              {candle.lit && <div className="flame"></div>}
              {!candle.lit && !candle.smoked && <div className="smoke"></div>}
              <div className="candle-body"></div>
            </div>
          ))}
        </div>

        {/* CSS Cake Base */}
        <div className="cake-middle">
          <div className="drips">
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
            <div className="drip"></div>
          </div>
        </div>
        <div className="cake-base"></div>
      </div>

      {wishMade && (
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-panel"
          style={{ padding: '20px', maxWidth: '400px', margin: '20px auto' }}
        >
          <h4 style={{ color: 'var(--primary-dark)', marginBottom: '8px' }}>✨ Your Wish is Sent! ✨</h4>
          <p style={{ fontStyle: 'italic', color: 'var(--text-primary)' }}>"{wish}"</p>
          <button 
            onClick={resetCake}
            style={{ 
              marginTop: '15px', 
              background: 'var(--primary-color)', 
              color: 'white', 
              border: 'none', 
              padding: '6px 16px', 
              borderRadius: '20px' 
            }}
          >
            Light Candles Again
          </button>
        </motion.div>
      )}

      {/* Wish Entry Modal */}
      <AnimatePresence>
        {showWishModal && (
          <div className="modal-overlay" style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(5px)', zIndex: 199,
            display: 'flex', justifyContent: 'center', alignItems: 'center'
          }}>
            <motion.div 
              className="wish-popup glass-panel"
              initial={{ scale: 0.7, opacity: 0, y: 100 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0, y: 100 }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <h3>🎈 Blow out complete! 🎈</h3>
              <p>Close your eyes, make a secret wish, and write it below to send it to the stars!</p>

              <form onSubmit={handleSendWish} className="wish-input-wrapper">
                <textarea
                  className="wish-textarea"
                  placeholder="I wish for..."
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  required
                />
                <button type="submit" className="wish-send-btn">
                  Send Wish to the Universe ✨
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
