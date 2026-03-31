import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * 🎵 Music Toggle
 *
 * To enable background music:
 * 1. Add a romantic .mp3 file to: public/music/background.mp3
 * 2. Uncomment the three lines marked ENABLE_MUSIC below.
 *
 * Royalty-free romantic music can be found on:
 * - pixabay.com/music
 * - freesound.org
 */
const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // ── ENABLE_MUSIC ─ uncomment the next 3 lines ──────────
    audioRef.current = new Audio('/music/g912.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.25;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <motion.button
      onClick={toggleMusic}
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.9 }}
      title={isPlaying ? 'Pause music 🎶' : 'Play music 🎵'}
      className="fixed top-4 right-4 z-50 w-12 h-12 rounded-full flex items-center justify-center text-xl select-none"
      style={{
        background:
          'linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(255,240,246,0.92) 100%)',
        backdropFilter: 'blur(12px)',
        border: '2px solid rgba(244, 114, 182, 0.35)',
        boxShadow: '0 4px 18px rgba(244, 114, 182, 0.25)',
      }}
    >
      <motion.span
        animate={isPlaying ? { rotate: [0, 12, -12, 8, 0], scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={
          isPlaying
            ? { duration: 0.8, repeat: Infinity, repeatDelay: 0.5 }
            : {}
        }
      >
        {isPlaying ? '🎶' : '🎵'}
      </motion.span>
    </motion.button>
  );
};

export default MusicToggle;
