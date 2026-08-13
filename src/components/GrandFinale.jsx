import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const FONTS = [
  'Great Vibes', 'Dancing Script', 'Parisienne', 'Sacramento',
  'Allura', 'Tangerine', 'Alex Brush', 'Pacifico',
  'Playfair Display', 'Cinzel',
];

const COLORS = [
  '#ff4d6d', '#ff758f', '#ffd166', '#c77dff',
  '#ff6b6b', '#ffb3c1', '#b5179e', '#ff2a54',
];

const I_LOVE_YOUS = [
  'I Love You ❤️', 'I LOVE YOU 💖', '𝓘 𝓛𝓸𝓿𝓮 𝓨𝓸𝓾 💘', '𝕀 𝕃𝕠𝕧𝕖 𝕐𝕠𝕦 💕',
  '𝐈 𝐋𝐨𝐯𝐞 𝐘𝐨𝐮 💗', '𝗜 𝗟𝗼𝘃𝗲 𝗬𝗼𝘂 💞', '𝙄 𝙇𝙤𝙫𝙚 𝙔𝙤𝙪 💓', '𝘐 𝘓𝘰𝘷𝘦 𝘠𝘰𝘶 💝',
  'I Love You 🌸', 'I Love You ✨', 'I Love You 🦋', 'I Love You 💫'
];

export default function GrandFinale() {
  const [isTriggered, setIsTriggered] = useState(false);
  const [finalCard, setFinalCard] = useState(false);
  const [butterflies, setButterflies] = useState(false);
  const [starField, setStarField] = useState(false);
  const [floatingILYs, setFloatingILYs] = useState([]);

  const handleFinaleTrigger = () => {
    if (isTriggered) return;

    setIsTriggered(true);

    // STEP 1: Launch heart confetti burst
    confetti({
      particleCount: 200,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#ff4d6d', '#ff85a1', '#ffd166', '#fff'],
    });

    // Fire continuous random fireworks every 1.5s
    const fw = setInterval(() => {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { x: Math.random() * 0.8 + 0.1, y: Math.random() * 0.4 + 0.1 },
      });
    }, 1500);

    // STEP 2: Show gold butterflies fly
    setTimeout(() => {
      setButterflies(true);
    }, 1000);

    // STEP 3: Show stars write couple name
    setTimeout(() => {
      setStarField(true);
    }, 2500);

    // STEP 4: Spawn floating I Love Yous
    setTimeout(() => {
      const generated = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        text: I_LOVE_YOUS[i % I_LOVE_YOUS.length],
        font: FONTS[i % FONTS.length],
        color: COLORS[i % COLORS.length],
        left: `${10 + Math.random() * 80}%`,
        delay: i * 0.3,
        scale: Math.random() * 0.4 + 0.9,
      }));
      setFloatingILYs(generated);
    }, 3500);

    // STEP 5: Final card fade in
    setTimeout(() => {
      setFinalCard(true);
      clearInterval(fw);
    }, 6000);
  };

  const handleReset = () => {
    setIsTriggered(false);
    setFinalCard(false);
    setButterflies(false);
    setStarField(false);
    setFloatingILYs([]);
  };

  return (
    <div className="finale-section" id="finale">
      {/* Falling Roses continuously */}
      {isTriggered &&
        Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="anim-rose-fall"
            style={{
              position: 'fixed',
              top: '-30px',
              left: `${i * 9 + Math.random() * 4}%`,
              fontSize: '1.5rem',
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${Math.random() * 4 + 4}s`,
              zIndex: 99,
            }}
          >
            🌸
          </div>
        ))}

      {/* Floating Gold Butterflies */}
      {butterflies &&
        Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="anim-butterfly"
            style={{
              position: 'fixed',
              top: `${20 + i * 20}%`,
              left: 0,
              fontSize: '2.5rem',
              zIndex: 99,
              animationDuration: '6s',
              animationDelay: `${i * 0.5}s`,
            }}
          >
            🦋
          </div>
        ))}

      {/* Floating I Love You words */}
      <AnimatePresence>
        {floatingILYs.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: [0, 1, 1, 0], y: -150 }}
            transition={{ duration: 4, delay: m.delay }}
            style={{
              position: 'fixed',
              left: m.left,
              bottom: '20%',
              fontFamily: m.font,
              color: m.color,
              fontSize: `${m.scale}rem`,
              textShadow: `0 0 10px ${m.color}88`,
              zIndex: 99,
            }}
          >
            {m.text}
          </motion.div>
        ))}
      </AnimatePresence>

      {!isTriggered ? (
        <button className="finale-btn" onClick={handleFinaleTrigger}>
          Forever & Always ❤️
        </button>
      ) : (
        <AnimatePresence>
          {/* Giant Glowing Heart Rises */}
          <motion.div
            initial={{ y: 200, scale: 0, opacity: 0 }}
            animate={{ y: -80, scale: 1.3, opacity: 1 }}
            transition={{ duration: 2, type: 'spring' }}
            style={{ fontSize: '10rem', filter: 'drop-shadow(0 0 30px #ff4d6d)' }}
          >
            ❤️
          </motion.div>

          {/* Couple names written across stars */}
          {starField && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              style={{
                fontFamily: 'Cinzel, serif',
                color: '#ffd700',
                fontSize: '1.8rem',
                margin: '20px 0',
                letterSpacing: '4px',
                textAlign: 'center',
                textShadow: '0 0 15px #ffd700',
              }}
            >
              ⭐ MAREE & SABA ⭐
            </motion.div>
          )}

          {/* Final Message card */}
          {finalCard && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="finale-poem-card"
            >
              <h1
                style={{
                  fontFamily: 'Great Vibes, cursive',
                  fontSize: '2.5rem',
                  color: '#ff4d6d',
                  marginBottom: '16px',
                }}
              >
                Our Love is Eternal ✨
              </h1>
              <p
                style={{
                  fontFamily: 'Dancing Script, cursive',
                  fontSize: '1.35rem',
                  lineHeight: 1.8,
                  color: 'rgba(255, 255, 255, 0.9)',
                }}
              >
                "No matter where life takes us, my heart will always belong to you. I love you today, tomorrow, and
                forever. ❤️🌹✨"
              </p>
              <button
                onClick={handleReset}
                style={{
                  marginTop: '20px',
                  padding: '8px 20px',
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                Replay Celebration 🔄
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
