import React, { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AudioPlayer({ volume, setVolume, playTrigger }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const melodyTimeoutRef = useRef([]);
  const gainNodeRef = useRef(null);

  useEffect(() => {
    if (playTrigger && !isPlaying) {
      startMelody();
    }
  }, [playTrigger]);

  // Frequencies for Happy Birthday notes (in Hz)
  const notes = [
    { note: 'C4', freq: 261.63, dur: 0.4 },
    { note: 'C4', freq: 261.63, dur: 0.4 },
    { note: 'D4', freq: 293.66, dur: 0.8 },
    { note: 'C4', freq: 261.63, dur: 0.8 },
    { note: 'F4', freq: 349.23, dur: 0.8 },
    { note: 'E4', freq: 329.63, dur: 1.6 },
    
    { note: 'C4', freq: 261.63, dur: 0.4 },
    { note: 'C4', freq: 261.63, dur: 0.4 },
    { note: 'D4', freq: 293.66, dur: 0.8 },
    { note: 'C4', freq: 261.63, dur: 0.8 },
    { note: 'G4', freq: 392.00, dur: 0.8 },
    { note: 'F4', freq: 349.23, dur: 1.6 },
    
    { note: 'C4', freq: 261.63, dur: 0.4 },
    { note: 'C4', freq: 261.63, dur: 0.4 },
    { note: 'C5', freq: 523.25, dur: 0.8 },
    { note: 'A4', freq: 440.00, dur: 0.8 },
    { note: 'F4', freq: 349.23, dur: 0.8 },
    { note: 'E4', freq: 329.63, dur: 0.8 },
    { note: 'D4', freq: 293.66, dur: 1.6 },
    
    { note: 'A#4', freq: 466.16, dur: 0.4 },
    { note: 'A#4', freq: 466.16, dur: 0.4 },
    { note: 'A4', freq: 440.00, dur: 0.8 },
    { note: 'F4', freq: 349.23, dur: 0.8 },
    { note: 'G4', freq: 392.00, dur: 0.8 },
    { note: 'F4', freq: 349.23, dur: 2.0 }
  ];

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      gainNodeRef.current = audioCtxRef.current.createGain();
      gainNodeRef.current.connect(audioCtxRef.current.destination);
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const playNote = (freq, startTime, duration) => {
    if (!audioCtxRef.current || !gainNodeRef.current) return;

    const osc = audioCtxRef.current.createOscillator();
    const noteGain = audioCtxRef.current.createGain();

    // Soft chime sound using a sine wave + a tiny bit of triangle
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    // Apply smooth chime envelope
    noteGain.gain.setValueAtTime(0, startTime);
    noteGain.gain.linearRampToValueAtTime(0.4 * volume, startTime + 0.05);
    noteGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration - 0.05);

    osc.connect(noteGain);
    noteGain.connect(gainNodeRef.current);

    osc.start(startTime);
    osc.stop(startTime + duration);
  };

  const startMelody = () => {
    initAudio();
    setIsPlaying(true);
    let nextTime = audioCtxRef.current.currentTime + 0.1;

    const scheduleLoop = () => {
      let currentDuration = 0;
      
      notes.forEach((note) => {
        const timeout = setTimeout(() => {
          if (isPlaying) {
            playNote(note.freq, audioCtxRef.current.currentTime, note.dur);
          }
        }, currentDuration * 1000);
        
        melodyTimeoutRef.current.push(timeout);
        currentDuration += note.dur + 0.08;
      });

      // Schedule next loop
      const loopTimeout = setTimeout(() => {
        if (isPlaying) scheduleLoop();
      }, currentDuration * 1000);
      
      melodyTimeoutRef.current.push(loopTimeout);
    };

    scheduleLoop();
  };

  const stopMelody = () => {
    setIsPlaying(false);
    melodyTimeoutRef.current.forEach(clearTimeout);
    melodyTimeoutRef.current = [];
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopMelody();
    } else {
      startMelody();
    }
  };

  useEffect(() => {
    // Dynamic volume adjustment
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  useEffect(() => {
    return () => stopMelody();
  }, []);

  // Visualizer bar array
  const visualBars = Array.from({ length: 6 });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
      <button 
        className={`nav-btn ${isPlaying ? 'active' : ''}`}
        onClick={handleToggle}
        title="Background Music"
      >
        {isPlaying ? <Volume2 size={22} /> : <VolumeX size={22} />}
      </button>

      {isPlaying && (
        <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '18px', width: '35px' }}>
          {visualBars.map((_, i) => (
            <motion.div
              key={i}
              style={{
                width: '3px',
                background: 'var(--primary-color)',
                borderRadius: '2px',
                height: '100%'
              }}
              animate={{
                scaleY: [0.2, 1, 0.2]
              }}
              transition={{
                duration: 0.6 + i * 0.1,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
