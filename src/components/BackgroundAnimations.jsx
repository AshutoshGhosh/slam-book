import { useMemo } from 'react';
import { motion } from 'framer-motion';

const HEART_EMOJIS = ['💖', '💕', '💗', '💓', '💞', '❤️', '🩷'];
const PETAL_EMOJIS = ['🌸', '🌹', '🌺', '🌷', '🌼'];
const SPARKLE_EMOJIS = ['✨', '⭐', '💫', '🌟'];

const BackgroundAnimations = () => {
  // All random values pre-computed once — never recalculated in render
  const hearts = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 22 + 12,
        duration: Math.random() * 12 + 8,
        delay: Math.random() * 6,
        driftX: (Math.random() - 0.5) * 70,
        driftY: Math.random() * 80 + 40,
        emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 9,
        duration: Math.random() * 12 + 10,
        drift: (Math.random() - 0.5) * 130,
        rotation: Math.random() * 720 + 360,
        emoji: PETAL_EMOJIS[Math.floor(Math.random() * PETAL_EMOJIS.length)],
      })),
    []
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 4,
        size: Math.random() * 10 + 10,
        emoji: SPARKLE_EMOJIS[Math.floor(Math.random() * SPARKLE_EMOJIS.length)],
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* ── Gradient orb blobs ──────────────────────────────── */}
      <div
        className="orb"
        style={{
          width: 480,
          height: 480,
          top: '-10%',
          left: '-8%',
          background: 'radial-gradient(circle, rgba(249,168,212,0.35) 0%, transparent 70%)',
          animationDuration: '8s',
        }}
      />
      <div
        className="orb"
        style={{
          width: 520,
          height: 520,
          bottom: '-12%',
          right: '-10%',
          background: 'radial-gradient(circle, rgba(253,164,175,0.3) 0%, transparent 70%)',
          animationDuration: '10s',
          animationDelay: '2s',
        }}
      />
      <div
        className="orb"
        style={{
          width: 360,
          height: 360,
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(244,114,182,0.18) 0%, transparent 70%)',
          animationDuration: '12s',
          animationDelay: '4s',
        }}
      />
      <div
        className="orb"
        style={{
          width: 300,
          height: 300,
          top: '20%',
          right: '10%',
          background: 'radial-gradient(circle, rgba(251,207,232,0.4) 0%, transparent 70%)',
          animationDuration: '9s',
          animationDelay: '1s',
        }}
      />

      {/* ── Floating Hearts ─────────────────────────────────── */}
      {hearts.map((heart) => (
        <motion.div
          key={`heart-${heart.id}`}
          className="absolute select-none"
          style={{ left: `${heart.x}%`, top: `${heart.y}%`, fontSize: heart.size }}
          animate={{
            y: [0, -heart.driftY * 0.6, -heart.driftY, -heart.driftY * 0.4, 0],
            x: [0, heart.driftX * 0.4, heart.driftX, heart.driftX * 0.6, 0],
            rotate: [0, 15, -10, 20, 0],
            opacity: [0.15, 0.65, 0.45, 0.75, 0.15],
            scale: [0.8, 1.1, 0.9, 1.15, 0.8],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: 'easeInOut',
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}

      {/* ── Falling Petals ──────────────────────────────────── */}
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          className="absolute select-none"
          style={{ left: `${petal.x}%`, top: -30, fontSize: '18px' }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, petal.drift * 0.3, petal.drift * 0.7, petal.drift, petal.drift * 1.1],
            rotate: [0, petal.rotation * 0.25, petal.rotation * 0.5, petal.rotation * 0.75, petal.rotation],
            opacity: [0, 0.85, 0.9, 0.65, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        >
          {petal.emoji}
        </motion.div>
      ))}

      {/* ── Sparkles ────────────────────────────────────────── */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={`sparkle-${sparkle.id}`}
          className="absolute select-none"
          style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%`, fontSize: sparkle.size }}
          animate={{
            scale: [0, 1.3, 0.9, 1.1, 0],
            opacity: [0, 1, 0.8, 1, 0],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            delay: sparkle.delay,
            ease: 'easeInOut',
          }}
        >
          {sparkle.emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default BackgroundAnimations;
