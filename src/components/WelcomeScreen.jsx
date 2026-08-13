import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Calendar, User } from 'lucide-react';

export default function WelcomeScreen({ onStart, currentTheme, setTheme }) {
  const [name, setName] = useState('Saba');
  const [birthdayDate, setBirthdayDate] = useState('2026-08-14');
  const [selectedFont, setSelectedFont] = useState('font-body');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onStart({
      name: name.trim(),
      date: birthdayDate || new Date().toISOString().split('T')[0],
      fontClass: selectedFont
    });
  };

  return (
    <motion.div 
      className="welcome-screen glass-panel"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="crown-wrapper">
        <Sparkles className="crown-icon" />
      </div>
      
      <h1>Happy Greeting</h1>
      <p>Enter the birthday details to create a magical interactive celebration experience!</p>

      <form onSubmit={handleSubmit} className="setup-form">
        <div className="input-group">
          <label htmlFor="name-input">
            <User size={16} /> Birthday Person's Name
          </label>
          <input
            id="name-input"
            type="text"
            placeholder="e.g., Emily, Sarah, Princess"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="off"
          />
        </div>

        <div className="input-group">
          <label htmlFor="date-input">
            <Calendar size={16} /> Birthday Date
          </label>
          <input
            id="date-input"
            type="date"
            value={birthdayDate}
            onChange={(e) => setBirthdayDate(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Choose a Theme Palette</label>
          <div className="theme-options">
            <button
              type="button"
              className={`theme-btn ${currentTheme === 'pink' ? 'active' : ''}`}
              onClick={() => setTheme('pink')}
            >
              Pink Princess
            </button>
            <button
              type="button"
              className={`theme-btn ${currentTheme === 'gold' ? 'active' : ''}`}
              onClick={() => setTheme('gold')}
            >
              Golden Luxury
            </button>
            <button
              type="button"
              className={`theme-btn ${currentTheme === 'lavender' ? 'active' : ''}`}
              onClick={() => setTheme('lavender')}
            >
              Lavender Dream
            </button>
          </div>
        </div>

        <div className="input-group">
          <label>Select Font Style</label>
          <select value={selectedFont} onChange={(e) => setSelectedFont(e.target.value)}>
            <option value="font-body">Quicksand (Playful Modern)</option>
            <option value="font-elegant">Playfair Display (Elegant Classy)</option>
            <option value="font-handwritten">Dancing Script (Sweet Handwriting)</option>
            <option value="font-fancy">Great Vibes (Romantic Luxury)</option>
          </select>
        </div>

        <button type="submit" className="start-btn">
          Create Magical Wishes <Heart size={18} fill="white" />
        </button>
      </form>
    </motion.div>
  );
}
