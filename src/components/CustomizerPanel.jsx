import React from 'react';
import { X, Sun, Moon, Volume2, Download, Flame, Edit, Settings } from 'lucide-react';

export default function CustomizerPanel({
  isOpen,
  onClose,
  theme,
  setTheme,
  fontClass,
  setFontClass,
  customMessage,
  setCustomMessage,
  darkMode,
  setDarkMode,
  volume,
  setVolume,
  onCelebrate,
  onDownload
}) {

  const fonts = [
    { name: 'Quicksand (Body)', value: 'font-body' },
    { name: 'Playfair (Elegant)', value: 'font-elegant' },
    { name: 'Dancing Script', value: 'font-handwritten' },
    { name: 'Great Vibes', value: 'font-fancy' }
  ];

  return (
    <div className={`customizer-drawer ${isOpen ? 'open' : ''}`}>
      <div className="drawer-header">
        <h3>✨ Customize Magical Card</h3>
        <button className="drawer-close-btn" onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      {/* Theme Switcher */}
      <div className="option-section">
        <h4>Theme Palette</h4>
        <div className="theme-grid">
          <button
            className={`theme-btn ${theme === 'pink' ? 'active' : ''}`}
            onClick={() => setTheme('pink')}
          >
            Pink Princess
          </button>
          <button
            className={`theme-btn ${theme === 'gold' ? 'active' : ''}`}
            onClick={() => setTheme('gold')}
          >
            Golden Luxury
          </button>
          <button
            className={`theme-btn ${theme === 'lavender' ? 'active' : ''}`}
            onClick={() => setTheme('lavender')}
          >
            Lavender Dream
          </button>
        </div>
      </div>

      {/* Dark/Light mode */}
      <div className="option-section">
        <h4>Mode Settings</h4>
        <button
          className="theme-btn"
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          Switch to {darkMode ? 'Light' : 'Dark'} Mode
        </button>
      </div>

      {/* Font Changer */}
      <div className="option-section">
        <h4>Font Family</h4>
        <div className="font-grid">
          {fonts.map((f) => (
            <button
              key={f.value}
              className={`font-btn ${fontClass === f.value ? 'active' : ''}`}
              onClick={() => setFontClass(f.value)}
              style={{ fontFamily: `var(--${f.value})` }}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* Ambient Sound Settings */}
      <div className="option-section">
        <h4>Melody Volume</h4>
        <div className="slider-container">
          <Volume2 size={18} />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
          />
        </div>
      </div>

      {/* Edit Greeting Letter */}
      <div className="option-section">
        <h4><Edit size={16} style={{ display: 'inline', marginRight: '4px' }} /> Greeting Letter</h4>
        <textarea
          style={{
            width: '100%',
            height: '100px',
            borderRadius: '8px',
            border: '1px solid var(--card-border)',
            background: 'rgba(255,255,255,0.4)',
            padding: '8px',
            fontSize: '0.85rem',
            resize: 'none',
            outline: 'none'
          }}
          value={customMessage}
          onChange={(e) => setCustomMessage(e.target.value)}
          placeholder="Write your custom greeting here..."
        />
      </div>

      {/* Action triggers */}
      <div className="option-section" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button 
          className="start-btn" 
          onClick={onCelebrate}
          style={{ width: '100%', margin: 0 }}
        >
          <Flame size={18} /> Trigger Grand Finale
        </button>
        
        <button 
          className="theme-btn" 
          onClick={onDownload}
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <Download size={18} /> Download Greeting Card
        </button>
      </div>
    </div>
  );
}
