import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Heart, Sparkles, Star, Camera } from 'lucide-react';

const DEFAULTS = [
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%23ffe5ec"/><circle cx="150" cy="130" r="50" fill="%23ffb3c1"/><path d="M100 240 C120 200, 180 200, 200 240" stroke="%23ff4d6d" stroke-width="6" fill="none"/><circle cx="130" cy="120" r="4" fill="%235c3d46"/><circle cx="170" cy="120" r="4" fill="%235c3d46"/><path d="M145 140 Q150 145 155 140" stroke="%23ff4d6d" stroke-width="3" fill="none"/><text x="150" y="275" font-family="serif" font-size="16" fill="%23ff4d6d" text-anchor="middle">True Love 💖</text></svg>`,
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%23fdf0fd"/><path d="M150 90 C120 40, 60 70, 150 180 C240 70, 180 40, 150 90 Z" fill="%23c77dff"/><text x="150" y="240" font-family="serif" font-size="16" fill="%237209b7" text-anchor="middle">Soulmates 👩‍❤️‍👨</text></svg>`,
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%23fffcf4"/><circle cx="100" cy="130" r="35" fill="%23ffe066"/><circle cx="200" cy="130" r="35" fill="%23ffe066"/><path d="M80 200 Q150 170 220 200" stroke="%23b8860b" stroke-width="4" fill="none"/><text x="150" y="250" font-family="serif" font-size="16" fill="%23b8860b" text-anchor="middle">Together Forever 💍</text></svg>`,
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="100%" height="100%"><rect width="100%" height="100%" fill="%23f4efe2"/><circle cx="150" cy="150" r="80" fill="none" stroke="%23ff8fa3" stroke-width="2"/><path d="M120 150 L180 150" stroke="%23ff8fa3" stroke-width="4"/><path d="M150 120 L150 180" stroke="%23ff8fa3" stroke-width="4"/><text x="150" y="270" font-family="serif" font-size="16" fill="%238a6873" text-anchor="middle">Sweet Memories 📸</text></svg>`
];

export default function PhotoFrames() {
  const [uploadedImages, setUploadedImages] = useState([]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const urls = files.map(file => URL.createObjectURL(file));
    setUploadedImages(prev => [...prev, ...urls]);
  };

  const getImageForSlot = (index) => {
    if (uploadedImages[index]) {
      return uploadedImages[index];
    }
    return DEFAULTS[index % DEFAULTS.length];
  };

  return (
    <div className="photo-section" id="gallery">
      <h2 className="section-title-fancy anim-rainbow">🖼️ Our Love Gallery</h2>
      <p className="section-subtitle">
        Four custom-designed luxury frames presenting our most beautiful memories.
      </p>

      {/* Upload button */}
      <div className="photo-uploader" style={{ marginBottom: '40px' }}>
        <label htmlFor="photo-file" className="upload-label">
          <Upload size={18} /> Upload Couple Photos
        </label>
        <input
          id="photo-file"
          type="file"
          accept="image/*"
          multiple
          className="file-input"
          onChange={handleImageUpload}
        />
        {uploadedImages.length > 0 && (
          <span style={{ fontSize: '0.9rem', color: '#ffb3c1', fontWeight: 'bold' }}>
            💖 Uploaded {uploadedImages.length} custom photo(s)
          </span>
        )}
      </div>

      {/* 4 Different styled frames in a beautiful responsive grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '40px',
          width: '100%',
          maxWidth: '1200px',
          padding: '10px',
          justifyItems: 'center',
        }}
      >
        {/* Frame 1: Princess Palace */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h4 style={{ fontFamily: 'Cinzel, serif', color: '#ff758f', marginBottom: '12px' }}>👑 Palace Frame</h4>
          <div className="photo-frame-container frame-palace" style={{ width: '280px', height: '330px' }}>
            <div className="photo-holder" style={{ width: '100%', height: '100%' }}>
              <img src={getImageForSlot(0)} alt="Palace memory" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>

        {/* Frame 2: Polaroid style */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h4 style={{ fontFamily: 'Cinzel, serif', color: '#fff', marginBottom: '12px' }}>📸 Polaroid Frame</h4>
          <div className="photo-frame-container frame-polaroid" style={{ width: '280px', height: '330px', padding: '15px 15px 50px 15px' }}>
            <div className="photo-holder" style={{ width: '100%', height: '240px' }}>
              <img src={getImageForSlot(1)} alt="Polaroid memory" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div className="polaroid-caption" style={{ fontSize: '1.25rem', marginTop: '10px' }}>Eternal Love ✨</div>
          </div>
        </div>

        {/* Frame 3: Glassmorphism style */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h4 style={{ fontFamily: 'Cinzel, serif', color: '#4cc9f0', marginBottom: '12px' }}>✨ Glass Frame</h4>
          <div className="photo-frame-container frame-glass" style={{ width: '280px', height: '330px', padding: '12px' }}>
            <div className="photo-holder" style={{ width: '100%', height: '100%', borderRadius: '12px' }}>
              <img src={getImageForSlot(2)} alt="Glass memory" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>

        {/* Frame 4: Luxury Gold */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h4 style={{ fontFamily: 'Cinzel, serif', color: '#ffd166', marginBottom: '12px' }}>👑 Luxury Gold</h4>
          <div className="photo-frame-container frame-gold-lux" style={{ width: '280px', height: '330px' }}>
            <div className="photo-holder" style={{ width: '100%', height: '100%' }}>
              <img src={getImageForSlot(3)} alt="Gold luxury memory" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
