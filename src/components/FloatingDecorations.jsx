import React, { useEffect, useRef, useMemo } from 'react';

/* Renders a fixed full-screen decorative layer of floating hearts, rose
   petals, butterflies, cherry blossoms, sparkles, and stars via canvas.
   Deliberately lightweight — uses emoji rendering for zero extra deps. */

const ITEMS = [
  { emoji: '❤️', weight: 18 },
  { emoji: '🌸', weight: 14 },
  { emoji: '🌹', weight: 10 },
  { emoji: '🦋', weight: 8  },
  { emoji: '✨', weight: 10 },
  { emoji: '💖', weight: 12 },
  { emoji: '💕', weight: 8  },
  { emoji: '🌺', weight: 6  },
  { emoji: '⭐', weight: 6  },
  { emoji: '💫', weight: 8  },
];

function weightedRandom() {
  const total = ITEMS.reduce((s, i) => s + i.weight, 0);
  let r = Math.random() * total;
  for (const item of ITEMS) {
    r -= item.weight;
    if (r <= 0) return item.emoji;
  }
  return ITEMS[0].emoji;
}

export default function FloatingDecorations({ count = 55 }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed particles
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight + window.innerHeight, // start below viewport
      emoji: weightedRandom(),
      size: Math.random() * 16 + 10,
      speed: Math.random() * 0.6 + 0.25,
      drift: (Math.random() - 0.5) * 0.6,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 1.5,
      alpha: Math.random() * 0.5 + 0.4,
      alphaDir: Math.random() > 0.5 ? 1 : -1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particlesRef.current) {
        // Move
        p.y -= p.speed;
        p.x += p.drift;
        p.rotation += p.rotSpeed;
        p.alpha += p.alphaDir * 0.003;
        if (p.alpha > 0.9) p.alphaDir = -1;
        if (p.alpha < 0.3) p.alphaDir = 1;

        // Reset when off top
        if (p.y < -60) {
          p.y = canvas.height + 60;
          p.x = Math.random() * canvas.width;
          p.emoji = weightedRandom();
          p.size = Math.random() * 16 + 10;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.emoji, 0, 0);
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
