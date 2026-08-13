import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import '../LoveButton.css';

// ─── Loading messages ──────────────────────────────────────────────────────
const LOADING_MSGS = [
  { emoji: '💖', text: 'Collecting Love...' },
  { emoji: '🌹', text: 'Filling Hearts...' },
  { emoji: '✨', text: 'Creating Magic...' },
  { emoji: '💕', text: 'Almost Ready...' },
  { emoji: '❤️', text: '100% Complete!' },
];

// ─── Canvas particle engine ────────────────────────────────────────────────
function useCanvas(active) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particles = useRef([]);

  const spawnBurst = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const emojis = ['❤️', '💖', '💗', '💕', '🌹', '✨', '🦋', '💫', '🌸', '⭐'];
    for (let i = 0; i < 180; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 14 + 3;
      particles.current.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 4,
        gravity: 0.28,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        size: Math.random() * 22 + 12,
        alpha: 1,
        decay: Math.random() * 0.012 + 0.006,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 5,
      });
    }
  }, []);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // initial burst
    spawnBurst();
    // extra bursts at intervals
    const burstTimer = setInterval(spawnBurst, 1800);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current = particles.current.filter(p => p.alpha > 0.02);
      for (const p of particles.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.alpha -= p.decay;
        p.rotation += p.rotSpeed;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.emoji, 0, 0);
        ctx.restore();
      }
      animRef.current = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animRef.current);
      clearInterval(burstTimer);
      window.removeEventListener('resize', resize);
    };
  }, [active, spawnBurst]);

  return canvasRef;
}

// ─── Floating "I Love You" cloud ──────────────────────────────────────────
const ILY_MESSAGES = [
  'I Love You ❤️', 'Forever Yours 💍', 'My Queen 🌹', 'My Princess 💖',
  'You Are My Everything 💕', 'My Heart Beats For You 💓', 'Forever Together ♾',
  'I Adore You 🌸', 'Always & Forever ✨', 'My Whole World 💫',
  'You Complete Me 💞', 'Endless Love 🌙', 'My Sunshine ☀️', 'My Star ⭐',
  'I Need You 💘', 'You Are Magic 🦋', 'My Soulmate 🕊️', 'Dream Come True 💎',
];

const FONTS = [
  'Great Vibes', 'Dancing Script', 'Parisienne', 'Sacramento',
  'Allura', 'Tangerine', 'Alex Brush', 'Pacifico',
  'Playfair Display', 'Cinzel',
];

const COLORS = [
  '#ff4d6d', '#ff758f', '#ffd166', '#c77dff',
  '#ff6b6b', '#ffb3c1', '#b5179e', '#ff2a54',
  '#e63946', '#4cc9f0', '#d4af37', '#ff0a54',
];

// ─── Main Component ────────────────────────────────────────────────────────
export default function LoveButton({ name, onRevealDone }) {
  const [phase, setPhase] = useState('idle');       // idle | ripple | loading | celebrate | reveal
  const [progress, setProgress] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const [ripples, setRipples] = useState([]);
  const [floatMsgs, setFloatMsgs] = useState([]);
  const [finalMsg, setFinalMsg] = useState(false);
  const [bigHeart, setBigHeart] = useState(false);
  const canvasRef = useCanvas(phase === 'celebrate' || phase === 'reveal');

  // ── Click handler ──────────────────────────────────────────────────────
  const handleClick = () => {
    if (phase !== 'idle') return;
    setRipples([{ id: Date.now() }]);
    setPhase('ripple');
    setTimeout(() => setPhase('loading'), 500);
  };

  // ── Loading bar & message cycle ────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'loading') return;
    let prog = 0;
    const interval = setInterval(() => {
      prog += Math.random() * 3.5 + 1.2;
      if (prog >= 100) {
        prog = 100;
        clearInterval(interval);
        setTimeout(() => startCelebration(), 400);
      }
      setProgress(Math.min(prog, 100));
      const idx = Math.min(Math.floor((prog / 100) * LOADING_MSGS.length), LOADING_MSGS.length - 1);
      setMsgIdx(idx);
    }, 60);
    return () => clearInterval(interval);
  }, [phase]);

  // ── Celebration ────────────────────────────────────────────────────────
  const startCelebration = () => {
    setPhase('celebrate');

    // canvas confetti
    const fire = (opts) => confetti({ particleCount: 90, spread: 80, ...opts });
    fire({ angle: 60,  origin: { x: 0, y: 0.8 } });
    fire({ angle: 120, origin: { x: 1, y: 0.8 } });
    fire({ origin: { x: 0.5, y: 0.5 }, spread: 120 });

    const fw = setInterval(() => {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { x: Math.random() * 0.8 + 0.1, y: Math.random() * 0.5 + 0.05 },
        colors: ['#ff4d6d', '#ffd166', '#c77dff', '#4cc9f0', '#ff758f', '#fff'],
      });
    }, 900);

    // floating messages
    const msgs = [];
    for (let i = 0; i < 24; i++) {
      msgs.push({
        id: i,
        text: ILY_MESSAGES[i % ILY_MESSAGES.length],
        font: FONTS[i % FONTS.length],
        color: COLORS[i % COLORS.length],
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 5,
        delay: i * 0.12,
        size: Math.random() * 1.2 + 1,
      });
    }
    setFloatMsgs(msgs);

    // big heart reveal
    setTimeout(() => { setBigHeart(true); }, 1800);
    setTimeout(() => { setFinalMsg(true); clearInterval(fw); setPhase('reveal'); }, 4200);
    // Auto-advance to setup after 10 seconds
    setTimeout(() => { if (onRevealDone) onRevealDone(); }, 12000);
  };

  // ─── Render ──────────────────────────────────────────────────────────
  return (
    <div className="lb-root">
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="lb-canvas" />

      {/* Floating I Love You messages */}
      <AnimatePresence>
        {floatMsgs.map(m => (
          <motion.div
            key={m.id}
            className="lb-float-msg"
            initial={{ opacity: 0, scale: 0.4, y: 40 }}
            animate={{ opacity: [0, 1, 1, 0.7], scale: 1, y: [40, 0, -10, -25] }}
            transition={{ delay: m.delay, duration: 3.5, ease: 'easeOut' }}
            style={{
              left: `${m.x}%`,
              top: `${m.y}%`,
              fontFamily: m.font,
              color: m.color,
              fontSize: `${m.size}rem`,
              textShadow: `0 0 20px ${m.color}99, 0 0 40px ${m.color}55`,
            }}
          >
            {m.text}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* ── IDLE: Big Glowing Click-Me Button ─────────────────────────── */}
      <AnimatePresence>
        {phase === 'idle' && (
          <motion.div
            className="lb-center"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.8, type: 'spring' }}
          >
            {/* Outer glow rings */}
            <motion.div className="lb-glow-ring r1" animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2.5, repeat: Infinity }} />
            <motion.div className="lb-glow-ring r2" animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.6 }} />
            <motion.div className="lb-glow-ring r3" animate={{ scale: [1, 1.8, 1], opacity: [0.2, 0, 0.2] }} transition={{ duration: 2.5, repeat: Infinity, delay: 1.2 }} />

            <motion.button
              className="lb-btn"
              onClick={handleClick}
              animate={{ scale: [1, 1.06, 1], boxShadow: ['0 0 30px #ff4d6d88', '0 0 70px #ff4d6dcc', '0 0 30px #ff4d6d88'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="lb-btn-icon">❤️</span>
              <span className="lb-btn-text">Click Me</span>
              <div className="lb-btn-shimmer" />
            </motion.button>

            {/* Ripple on click */}
            {ripples.map(r => (
              <motion.div
                key={r.id}
                className="lb-ripple"
                initial={{ scale: 0, opacity: 0.9 }}
                animate={{ scale: 6, opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── LOADING: Heart progress bar ────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            className="lb-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="lb-loader glass-panel">
              <motion.div
                className="lb-loader-heart"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
              >
                ❤️
              </motion.div>
              <p className="lb-loader-label">Loading Love...</p>

              {/* Heart-shaped progress track */}
              <div className="lb-progress-track">
                <motion.div
                  className="lb-progress-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut' }}
                />
                <div className="lb-progress-heart">❤️</div>
              </div>

              <motion.p
                key={msgIdx}
                className="lb-loader-msg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {LOADING_MSGS[msgIdx].emoji} {LOADING_MSGS[msgIdx].text}
              </motion.p>

              <p className="lb-loader-pct">{Math.round(progress)}%</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── BIG HEART REVEAL (celebrate / reveal) ─────────────────────── */}
      <AnimatePresence>
        {bigHeart && (
          <motion.div
            className="lb-big-heart-wrap"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1], opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, type: 'spring', bounce: 0.4 }}
          >
            <div className="lb-big-heart">
              <motion.div
                className="lb-heart-emoji"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                ❤️
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FINAL MESSAGE ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {finalMsg && (
          <motion.div
            className="lb-final-card glass-panel"
            initial={{ opacity: 0, y: 60, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, type: 'spring', bounce: 0.3 }}
          >
            <motion.h1
              className="lb-final-title"
              animate={{ filter: ['brightness(1)', 'brightness(1.5)', 'brightness(1)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              I LOVE YOU ❤️
            </motion.h1>

            <motion.p
              className="lb-final-name"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {name} ✨
            </motion.p>

            <motion.p
              className="lb-final-poem"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              "Every beat of my heart says...<br />
              <strong>I Love You Forever ❤️🌹✨</strong><br />
              No matter where life takes us, my heart will always belong to you.<br />
              I love you today, tomorrow, and forever."
            </motion.p>

            <motion.div className="lb-final-hearts">
              {['❤️','💖','💕','🌹','✨','🦋','💫','🌸'].map((e, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -12, 0], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 1.5 + i * 0.1, repeat: Infinity, delay: i * 0.15 }}
                >
                  {e}
                </motion.span>
              ))}
            </motion.div>

            {onRevealDone && (
              <motion.button
                className="start-btn animate-pulse-glow"
                onClick={onRevealDone}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 }}
                style={{ marginTop: '20px', fontSize: '1rem', padding: '12px 28px' }}
              >
                Create Birthday Wishes ✨
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
