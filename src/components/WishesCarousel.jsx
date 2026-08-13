import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Quote } from 'lucide-react';

export default function WishesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const quotes = [
    {
      text: "The more you praise and celebrate your life, the more there is in life to celebrate.",
      author: "Oprah Winfrey"
    },
    {
      text: "Count your age by friends, not years. Count your life by smiles, not tears.",
      author: "John Lennon"
    },
    {
      text: "A beautiful day, a beautiful soul, a beautiful life - you deserve all of it and more. Happy Birthday!",
      author: "Unknown"
    },
    {
      text: "With mirth and laughter let old wrinkles come. Wishing you a day as brilliant as your smile.",
      author: "William Shakespeare"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 5000); // rotate every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel-section" id="quotes">
      <h2>🌸 Inspirational Wishes</h2>
      <p>Beautiful quotes to light up your special year ahead.</p>

      <div className="carousel-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="carousel-card glass-panel"
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--primary-color)', marginBottom: '15px' }}>
              <Quote size={32} />
            </div>
            
            <p className="carousel-quote">"{quotes[currentIndex].text}"</p>
            <p className="carousel-author">— {quotes[currentIndex].author}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="carousel-dots">
        {quotes.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
