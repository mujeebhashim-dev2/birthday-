import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Star, Cloud } from 'lucide-react';

export default function HeroSection({ name, date }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const targetDate = new Date(date);
    const now = new Date();
    // Set target date to current year, or next year if date has passed
    targetDate.setFullYear(now.getFullYear());
    if (targetDate - now < 0) {
      targetDate.setFullYear(now.getFullYear() + 1);
    }
    
    const difference = +targetDate - +now;
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [date]);

  // Framer Motion Variants for letters
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.3 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 12, stiffness: 100 }
    }
  };

  const word = "Happy Birthday,";

  return (
    <div className="hero-section" id="hero">

      {/* Floating Decor */}
      <div className="floating-decor" style={{ top: '10%', left: '10%', animationDelay: '0s' }}>🌸</div>
      <div className="floating-decor" style={{ top: '25%', right: '15%', animationDelay: '2s' }}>🦋</div>
      <div className="floating-decor" style={{ bottom: '20%', left: '15%', animationDelay: '4s' }}>✨</div>
      <div className="floating-decor" style={{ bottom: '30%', right: '10%', animationDelay: '1s' }}>💖</div>
      <div className="floating-decor" style={{ top: '50%', left: '5%', animationDelay: '5s' }}>🎈</div>

      {/* Decorative Crown */}
      <motion.div 
        className="crown-wrapper"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, type: 'spring' }}
      >
        <Star className="crown-icon animate-float" fill="currentColor" />
      </motion.div>


      {/* Main Title Banner */}
      <motion.h1 
        className="birthday-title"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <span className="text-line">
          {word.split('').map((char, index) => (
            <motion.span key={index} variants={letterVariants} style={{ display: 'inline-block' }}>
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </span>
        <motion.span 
          className="birthday-name rainbow-glow"
          initial={{ scale: 0.5, rotate: -5, opacity: 0 }}
          animate={{ scale: [0.5, 1.1, 1], rotate: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.5, type: 'spring' }}
        >
          {name}!
        </motion.span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
          May your special day be filled with endless magic, laughter, and joy! ✨
        </p>
      </motion.div>

      {/* Countdown Card */}
      {Object.keys(timeLeft).length > 0 ? (
        <motion.div 
          className="countdown-box glass-panel"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.5, type: 'spring' }}
        >
          <span>Countdown to Celebration:</span>
          <div className="countdown-timer">
            <div className="time-segment">
              <span className="time-val">{timeLeft.days}</span>
              <span className="time-lbl">Days</span>
            </div>
            <div className="time-segment">
              <span className="time-val">{timeLeft.hours}</span>
              <span className="time-lbl">Hrs</span>
            </div>
            <div className="time-segment">
              <span className="time-val">{timeLeft.minutes}</span>
              <span className="time-lbl">Mins</span>
            </div>
            <div className="time-segment">
              <span className="time-val">{timeLeft.seconds}</span>
              <span className="time-lbl">Secs</span>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          className="countdown-box glass-panel animate-pulse-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          style={{ background: 'var(--gold-gradient)', color: '#4a3c1a' }}
        >
          🎉 Today is the Big Day! Time to Celebrate! 🎉
        </motion.div>
      )}
    </div>
  );
}
