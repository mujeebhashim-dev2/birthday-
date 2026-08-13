import React from 'react';
import { motion } from 'framer-motion';

const EVENTS = [
  { emoji: '💫', title: 'First Meeting', desc: 'The day our eyes met and time stood still' },
  { emoji: '😊', title: 'First Smile', desc: 'Your smile that changed everything' },
  { emoji: '💬', title: 'First Chat', desc: 'Words that opened our hearts' },
  { emoji: '🎁', title: 'First Gift', desc: 'A small token of my growing love' },
  { emoji: '💑', title: 'First Date', desc: 'The evening that felt like a dream' },
  { emoji: '🤗', title: 'First Hug', desc: 'When I held you and never wanted to let go' },
  { emoji: '💋', title: 'First Kiss', desc: 'The moment that sealed our forever' },
  { emoji: '🌟', title: 'Best Memories', desc: 'Every moment with you is golden' },
  { emoji: '♾', title: 'Forever Together', desc: 'No end to this beautiful love' },
];

export default function LoveTimeline() {
  return (
    <div className="timeline-section" id="timeline">
      <h2 className="section-title-fancy anim-rainbow">⏳ Our Love Timeline</h2>
      <p className="section-subtitle">A walk down memory lane, tracing every beautiful step we took together.</p>

      <div style={{ position: 'relative', width: '100%', maxWidth: '800px', margin: '40px auto 0' }}>
        {/* Vertical center line */}
        <div className="timeline-line" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '50px', position: 'relative' }}>
          {EVENTS.map((ev, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: isLeft ? 'flex-start' : 'flex-end',
                  alignItems: 'center',
                  width: '100%',
                  position: 'relative',
                }}
              >
                {/* Timeline center glowing dot */}
                <div
                  className="timeline-dot"
                  style={{
                    top: 'calc(50% - 8px)',
                  }}
                />

                {/* Entry Card */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, type: 'spring' }}
                  className="timeline-card"
                  style={{
                    marginRight: isLeft ? '55%' : '0',
                    marginLeft: isLeft ? '0' : '55%',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '1.8rem' }}>{ev.emoji}</span>
                    <h3 style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.4rem', color: '#ffb3c1', margin: 0 }}>
                      {ev.title}
                    </h3>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
                    {ev.desc}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
