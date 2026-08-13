import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, Award, Flower } from 'lucide-react';

export default function BirthdayLetter({ name, customMessage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExtracted, setIsExtracted] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [petals, setPetals] = useState([]);
  
  const defaultLetterText = `My Dearest love Maree saba maree motee

From the very first moment you entered my life, everything became brighter. You brought happiness to my ordinary days, warmth to my heart, and countless beautiful memories that I will treasure forever.

Every smile of yours is like sunshine after the rain, and every moment we share becomes a memory I never want to forget. You have shown me what true love feels like—kind, patient, beautiful, and unconditional.

No matter how busy life becomes or how many miles separate us, my heart will always find its way back to you. You are my safe place, my greatest blessing, and the most precious chapter of my story.

Thank you for believing in me, standing beside me, and filling my life with laughter, hope, and endless love. Every day with you is a gift that I cherish more than words can express.

If I could make one wish, it would be to keep seeing your smile, holding your hand, and creating unforgettable memories together for the rest of our lives.

Always remember this:

You are my today, my tomorrow, and my forever.

I promise to love you through every sunrise and every sunset, through every joy and every challenge. My heart belongs to you, and it always will.

No matter where life takes us, one thing will never change...

I Love You.
I Love You More Than Yesterday.
I Will Love You Even More Tomorrow.

Forever and Always,

❤️ Yours, with all my love ❤️`;

  const letterText = customMessage || defaultLetterText;

  // Handle opening letter sequence
  const handleEnvelopeClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      // Wait for flap opening animation, then extract paper
      setTimeout(() => {
        setIsExtracted(true);
      }, 600);
    } else {
      setIsExtracted(false);
      setTimeout(() => {
        setIsOpen(false);
        setDisplayText('');
      }, 600);
    }
  };

  // Typewriter effect when paper is extracted
  useEffect(() => {
    if (isExtracted) {
      let index = 0;
      setDisplayText('');
      const interval = setInterval(() => {
        setDisplayText((prev) => {
          if (index >= letterText.length) {
            clearInterval(interval);
            return prev;
          }
          const nextChar = letterText.charAt(index);
          index++;
          return prev + nextChar;
        });
      }, 15); // faster typing speed
      return () => clearInterval(interval);
    }
  }, [isExtracted, letterText]);

  const handleSkipTypewriter = (e) => {
    e.stopPropagation();
    setDisplayText(letterText);
  };

  // Petals effect while reading
  useEffect(() => {
    if (isExtracted) {
      const interval = setInterval(() => {
        setPetals((prev) => [
          ...prev.slice(-15), // keep max 15 petals
          {
            id: Math.random(),
            left: `${Math.random() * 80 + 10}%`,
            delay: Math.random() * 2,
            rotation: Math.random() * 360,
            scale: Math.random() * 0.5 + 0.5
          }
        ]);
      }, 800);
      return () => clearInterval(interval);
    } else {
      setPetals([]);
    }
  }, [isExtracted]);

  return (
    <div className="letter-section" id="letter">
      <h2>💌 Envelope of Love</h2>
      <p>Tap the wax seal to open a special personal message.</p>

      {/* Floating Petals Layer */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 35 }}>
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{ y: -20, opacity: 0, x: 0 }}
            animate={{ 
              y: '450px', 
              opacity: [0, 0.8, 0],
              x: ['0px', '20px', '-20px', '10px'],
              rotate: petal.rotation + 360
            }}
            transition={{ duration: 4, ease: 'linear' }}
            style={{
              position: 'absolute',
              left: petal.left,
              fontSize: '1.5rem',
              pointerEvents: 'none',
              transform: `scale(${petal.scale})`
            }}
          >
            🌸
          </motion.div>
        ))}
      </div>

      <div 
        className="envelope-wrapper"
        onClick={handleEnvelopeClick}
      >
        <div className={`envelope ${isOpen ? 'open' : ''}`}>
          {/* Envelope Flap */}
          <div className="envelope-flap"></div>

          {/* Wax Seal */}
          <div className="envelope-wax-seal">
            <Heart size={20} fill="currentColor" />
          </div>

          {/* Paper Inside */}
          <div 
            className={`letter-paper ${isExtracted ? 'extracted' : ''}`}
            onClick={handleSkipTypewriter}
            title="Click to show full message"
            style={{ cursor: 'pointer' }}
          >
            <div className="letter-floral-corner letter-floral-top-left"><Flower size={20} /></div>
            <div className="letter-floral-corner letter-floral-bottom-right"><Flower size={20} /></div>
            
            <div className="letter-content" style={{ whiteSpace: 'pre-line' }}>
              {displayText}
            </div>
          </div>

          {/* Envelope Pocket */}
          <div className="envelope-pocket"></div>
        </div>
      </div>
    </div>
  );
}
