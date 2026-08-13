import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { toPng } from 'html-to-image';
import { Settings, Sparkles, Heart, RefreshCw } from 'lucide-react';

// Styling imports
import './App.css';
import './animations.css';

// Components
import WelcomeScreen from './components/WelcomeScreen';
import HeroSection from './components/HeroSection';
import InteractiveCake from './components/InteractiveCake';
import BirthdayLetter from './components/BirthdayLetter';
import PhotoFrames from './components/PhotoFrames';
import WishesCarousel from './components/WishesCarousel';
import Balloons from './components/Balloons';
import CustomizerPanel from './components/CustomizerPanel';
import AudioPlayer from './components/AudioPlayer';
import LoveExpressions from './components/LoveExpressions';
import LoveConfessions100 from './components/LoveConfessions100';
import LoveButton from './components/LoveButton';

// New Components
import FloatingDecorations from './components/FloatingDecorations';
import SkyScene from './components/SkyScene';
import RomanticGarden from './components/RomanticGarden';
import ProposalScene from './components/ProposalScene';
import LoveTimeline from './components/LoveTimeline';
import SurpriseGifts from './components/SurpriseGifts';
import CoupleAnimation from './components/CoupleAnimation';
import GrandFinale from './components/GrandFinale';
import SecretSurprises from './components/SecretSurprises';

// ── App has 3 stages: 'intro' → 'setup' → 'celebration'
export default function App() {
  const [stage, setStage] = useState('intro');          // intro | setup | celebration
  const [name, setName] = useState('Saba');
  const [birthdayDate, setBirthdayDate] = useState('2026-08-14');
  const [fontClass, setFontClass] = useState('font-body');
  const [theme, setTheme] = useState('pink');
  const [darkMode, setDarkMode] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [volume, setVolume] = useState(0.5);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  // Sparkle cursor effect — only during celebration
  useEffect(() => {
    if (stage !== 'celebration') return;
    const handleMouseMove = (e) => {
      const id = Math.random();
      setSparkles((prev) => [...prev.slice(-20), { id, x: e.pageX, y: e.pageY, size: Math.random() * 8 + 4 }]);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [stage]);

  useEffect(() => {
    if (sparkles.length === 0) return;
    const t = setTimeout(() => setSparkles((p) => p.slice(1)), 800);
    return () => clearTimeout(t);
  }, [sparkles]);

  // Theme class management
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-gold', 'theme-lavender');
    if (theme === 'gold') root.classList.add('theme-gold');
    else if (theme === 'lavender') root.classList.add('theme-lavender');
    if (darkMode) root.classList.add('dark-mode');
    else root.classList.remove('dark-mode');
  }, [theme, darkMode]);

  useEffect(() => {
    document.documentElement.style.setProperty('--current-font', `var(--${fontClass})`);
  }, [fontClass]);

  // Make body background transparent during celebration stage so SkyScene is visible
  useEffect(() => {
    if (stage === 'celebration') {
      document.body.style.background = 'transparent';
    } else {
      document.body.style.background = '';
    }
  }, [stage]);

  // Called when LoveButton finishes its reveal
  const handleLoveButtonDone = () => {
    setStage('setup');
  };

  // Called when setup form is submitted
  const handleStart = (data) => {
    setName(data.name);
    setBirthdayDate(data.date);
    setFontClass(data.fontClass);
    setStage('celebration');
    triggerGrandFinale();
  };

  const triggerGrandFinale = () => {
    confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0, y: 0.8 } });
    confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1, y: 0.8 } });
    let count = 0;
    const iv = setInterval(() => {
      if (count++ > 5) { clearInterval(iv); return; }
      confetti({ particleCount: 100, spread: 70, origin: { x: Math.random() * 0.8 + 0.1, y: Math.random() * 0.4 + 0.2 } });
    }, 700);
  };

  const handleDownload = () => {
    const node = document.getElementById('celebration-content');
    if (!node) return;
    toPng(node, { backgroundColor: darkMode ? '#120709' : '#fff0f3' })
      .then((dataUrl) => { const a = document.createElement('a'); a.download = `${name}-greeting.png`; a.href = dataUrl; a.click(); })
      .catch(console.error);
  };

  const handleReset = () => { setStage('intro'); setCustomizerOpen(false); };

  return (
    <div className="app-container">
      {/* Only 2 subtle background flowers — reduced from 4 */}
      <div className="floating-decor" style={{ top: '12%', left: '6%', animationDelay: '0s', opacity: 0.5 }}>🌸</div>
      <div className="floating-decor" style={{ bottom: '12%', right: '6%', animationDelay: '2s', opacity: 0.5 }}>🦋</div>

      {/* Cursor sparkles (celebration only) */}
      {sparkles.map((s) => (
        <div key={s.id} className="sparkle-particle" style={{ left: s.x, top: s.y, width: `${s.size}px`, height: `${s.size}px` }} />
      ))}

      <AnimatePresence mode="wait">

        {/* ── STAGE 1: Intro — Click Me Button ────────────────── */}
        {stage === 'intro' && (
          <motion.div
            key="intro"
            className="intro-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
          >
            <LoveButton name="You" onRevealDone={handleLoveButtonDone} />
          </motion.div>
        )}

        {/* ── STAGE 2: Setup — Name / Date Form ───────────────── */}
        {stage === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.7, type: 'spring' }}
          >
            <WelcomeScreen
              onStart={handleStart}
              currentTheme={theme}
              setTheme={setTheme}
            />
          </motion.div>
        )}

        {/* ── STAGE 3: Celebration ─────────────────────────────── */}
        {stage === 'celebration' && (
          <motion.div
            key="celebration"
            className="celebration-hub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Fixed Background SkyScene */}
            <SkyScene />

            {/* Performance-efficient floating decorations layer */}
            <FloatingDecorations />

            {/* Hidden Secret romantic quote targets scattered absolutely */}
            <SecretSurprises />

            <div id="celebration-content" style={{ display: 'flex', flexDirection: 'column', gap: '80px', position: 'relative', zIndex: 10 }}>
              <HeroSection name={name} date={birthdayDate} />
              <CoupleAnimation />
              <RomanticGarden />
              <ProposalScene />
              <LoveTimeline />
              <InteractiveCake />
              <BirthdayLetter name={name} customMessage={customMessage} />
              <LoveExpressions />
              <LoveConfessions100 />
              <PhotoFrames />
              <SurpriseGifts />
              <WishesCarousel />
              <GrandFinale />
            </div>

            {/* Balloons overlay */}
            <Balloons />

            {/* Floating bottom nav */}
            <div className="floating-nav glass-panel">
              <AudioPlayer volume={volume} setVolume={setVolume} playTrigger={stage === 'celebration'} />

              <button className="nav-btn" onClick={triggerGrandFinale} title="Celebrate!">
                <Sparkles size={22} />
              </button>

              <button className={`nav-btn ${customizerOpen ? 'active' : ''}`} onClick={() => setCustomizerOpen(true)} title="Settings">
                <Settings size={22} />
              </button>

              <button className="nav-btn" onClick={handleReset} title="Start Over">
                <RefreshCw size={22} />
              </button>
            </div>

            {/* Customizer drawer */}
            <CustomizerPanel
              isOpen={customizerOpen}
              onClose={() => setCustomizerOpen(false)}
              theme={theme} setTheme={setTheme}
              fontClass={fontClass} setFontClass={setFontClass}
              customMessage={customMessage} setCustomMessage={setCustomMessage}
              darkMode={darkMode} setDarkMode={setDarkMode}
              volume={volume} setVolume={setVolume}
              onCelebrate={triggerGrandFinale}
              onDownload={handleDownload}
            />

            <footer className="elegant-footer">
              <div className="footer-hearts">
                <Heart size={16} fill="currentColor" />
                <Heart size={16} fill="currentColor" />
                <Heart size={16} fill="currentColor" />
              </div>
              <p>Made with love for {name}'s special day.</p>
              <p style={{ fontSize: '0.75rem', opacity: 0.6 }}>© 2026 Magical Birthday Wishes.</p>
            </footer>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
