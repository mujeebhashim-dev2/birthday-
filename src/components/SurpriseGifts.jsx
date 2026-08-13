import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Upload, Camera, Gift } from 'lucide-react';

const GIFT_PHOTOS = [
  // 6 default SVG illustrations representing gorgeous photos/scenes
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%"><rect width="100%" height="100%" fill="%23ffccd5"/><circle cx="100" cy="90" r="30" fill="%23ff4d6d"/><path d="M70 160 C80 130, 120 130, 130 160" stroke="%23c9184a" stroke-width="4" fill="none"/><text x="100" y="180" font-family="sans-serif" font-size="12" fill="%23c9184a" font-weight="bold" text-anchor="middle">You & Me 🌹</text></svg>`,
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%"><rect width="100%" height="100%" fill="%23f7d6e0"/><path d="M100 65 C80 30, 40 50, 100 130 C160 50, 120 30, 100 65 Z" fill="%23ff758f"/><text x="100" y="170" font-family="sans-serif" font-size="12" fill="%23c9184a" font-weight="bold" text-anchor="middle">Sweet Hugs 🤗</text></svg>`,
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%"><rect width="100%" height="100%" fill="%23fff0f3"/><circle cx="70" cy="80" r="20" fill="%23ff8fa3"/><circle cx="130" cy="80" r="20" fill="%23ff8fa3"/><path d="M60 130 Q100 110 140 130" stroke="%23ff4d6d" stroke-width="3" fill="none"/><text x="100" y="175" font-family="sans-serif" font-size="12" fill="%23ff4d6d" font-weight="bold" text-anchor="middle">Our Smiles 😊</text></svg>`,
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%"><rect width="100%" height="100%" fill="%23fdf0fd"/><path d="M100 50 L115 80 L145 85 L120 105 L130 135 L100 120 L70 135 L80 105 L55 85 L85 80 Z" fill="%23ffd166"/><text x="100" y="175" font-family="sans-serif" font-size="12" fill="%23b8860b" font-weight="bold" text-anchor="middle">Starry Night 🌟</text></svg>`,
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%"><rect width="100%" height="100%" fill="%23fffbf0"/><circle cx="100" cy="100" r="50" fill="none" stroke="%23ffb3c1" stroke-width="2"/><path d="M85 95 C90 85, 110 85, 115 95" stroke="%23ff4d6d" stroke-width="2" fill="none"/><text x="100" y="175" font-family="sans-serif" font-size="12" fill="%23ff4d6d" font-weight="bold" text-anchor="middle">True Devotion 💛</text></svg>`,
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%"><rect width="100%" height="100%" fill="%23e8f5e9"/><circle cx="100" cy="90" r="25" fill="%2381c784"/><path d="M80 150 L120 150 L100 120 Z" fill="%234caf50"/><text x="100" y="175" font-family="sans-serif" font-size="12" fill="%232e7d32" font-weight="bold" text-anchor="middle">Our Garden 🌳</text></svg>`
];

const COLORS = ['#ff2a54', '#ff758f', '#ff8fa3', '#c77dff', '#ffb3c1', '#ffd166'];

export default function SurpriseGifts() {
  const [openedGifts, setOpenedGifts] = useState({});
  const [customPhotos, setCustomPhotos] = useState({});

  const handleOpenGift = (id, color) => {
    if (openedGifts[id]) return;

    setOpenedGifts((prev) => ({ ...prev, [id]: true }));

    // Confetti explosion
    confetti({
      particleCount: 85,
      spread: 65,
      colors: [color, '#ffffff', '#ffd166'],
      origin: { y: 0.8 },
    });
  };

  const handlePhotoUpload = (id, e) => {
    e.stopPropagation(); // prevent box click event trigger
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setCustomPhotos((prev) => ({ ...prev, [id]: url }));
    // Auto-open gift when photo is uploaded
    setOpenedGifts((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="gifts-section" id="gifts">
      <h2 className="section-title-fancy anim-rainbow">🎁 Surprise Photo Gifts</h2>
      <p className="section-subtitle">Click a box to open and reveal a hidden picture, or upload your own photo inside!</p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '24px',
          width: '100%',
          maxWidth: '850px',
          padding: '10px',
        }}
      >
        {Array.from({ length: 6 }).map((_, idx) => {
          const id = idx + 1;
          const color = COLORS[idx % COLORS.length];
          const isOpen = openedGifts[id];
          const photoSrc = customPhotos[id] || GIFT_PHOTOS[idx];

          return (
            <div
              key={id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div
                onClick={() => handleOpenGift(id, color)}
                className="gift-box"
                style={{
                  background: isOpen ? 'rgba(255,255,255,0.08)' : color,
                  borderColor: isOpen ? color : 'rgba(255,255,255,0.35)',
                  width: '130px',
                  height: '130px',
                  cursor: 'pointer',
                  borderRadius: '12px',
                  border: '2px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  position: 'relative',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
                }}
              >
                {!isOpen ? (
                  <>
                    <div className="gift-ribbon-v" />
                    <div className="gift-ribbon-h" />
                    <div className="gift-bow">🎀</div>
                  </>
                ) : (
                  // Opened Photo Frame
                  <motion.div
                    initial={{ scale: 0, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 100 }}
                    style={{
                      width: '100%',
                      height: '100%',
                      padding: '8px',
                      boxSizing: 'border-box',
                      background: '#fff',
                      borderRadius: '8px',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <img
                      src={photoSrc}
                      alt="Surprise Photo"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '4px',
                        border: '1px solid #eee',
                      }}
                    />
                  </motion.div>
                )}
              </div>

              {/* Upload photo helper for this box */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <label
                  htmlFor={`box-upload-${id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.75rem',
                    color: '#ffb3c1',
                    cursor: 'pointer',
                    background: 'rgba(255, 255, 255, 0.08)',
                    padding: '4px 10px',
                    borderRadius: '12px',
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Camera size={12} /> {isOpen ? 'Change Pic' : 'Add Pic'}
                </label>
                <input
                  id={`box-upload-${id}`}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePhotoUpload(id, e)}
                  style={{ display: 'none' }}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
