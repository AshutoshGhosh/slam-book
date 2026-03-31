import { useMemo } from 'react';
import { motion } from 'framer-motion';

const CONFETTI_EMOJIS = ['💖', '💕', '🌸', '✨', '💗', '🌺', '🌹', '💓', '🎀', '🌼', '💫', '⭐'];

const Success = () => {
  // Pre-computed confetti — stable across renders
  const confetti = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        emoji: CONFETTI_EMOJIS[i % CONFETTI_EMOJIS.length],
        x: Math.random() * 100,
        delay: Math.random() * 2.5,
        duration: Math.random() * 3 + 3.5,
        drift: (Math.random() - 0.5) * 110,
        rotation: Math.random() * 720 + 360,
        size: Math.random() * 10 + 14,
      })),
    []
  );

  // Burst hearts that fly outward from center on mount
  const burstHearts = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        angle: (i / 12) * 360,
        distance: Math.random() * 110 + 90,
        emoji: ['💖', '💕', '💗', '💓'][i % 4],
        delay: i * 0.06,
      })),
    []
  );

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ position: 'relative', zIndex: 1 }}
    >
      {/* ── Raining confetti ────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
        {confetti.map((item) => (
          <motion.div
            key={`confetti-${item.id}`}
            className="absolute select-none"
            style={{ left: `${item.x}%`, top: -40, fontSize: item.size }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, item.drift * 0.4, item.drift * 0.8, item.drift],
              rotate: [0, item.rotation],
              opacity: [0, 1, 1, 0.6, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              repeatDelay: Math.random() * 1.5,
              ease: 'linear',
              times: [0, 0.08, 0.75, 0.9, 1],
            }}
          >
            {item.emoji}
          </motion.div>
        ))}
      </div>

      {/* ── Main content ────────────────────────────────────── */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
        className="text-center max-w-md mx-auto w-full"
        style={{ position: 'relative', zIndex: 3 }}
      >
        {/* ── Burst hearts origin point ───────────────────── */}
        <div className="relative inline-block mb-4">
          {burstHearts.map((heart) => (
            <motion.div
              key={`burst-${heart.id}`}
              className="absolute text-lg pointer-events-none select-none"
              style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: Math.cos((heart.angle * Math.PI) / 180) * heart.distance,
                y: Math.sin((heart.angle * Math.PI) / 180) * heart.distance,
                scale: [0, 1.6, 0.8, 0],
                opacity: [0, 1, 0.9, 0],
              }}
              transition={{
                duration: 1.6,
                delay: 0.5 + heart.delay,
                ease: 'easeOut',
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              {heart.emoji}
            </motion.div>
          ))}

          {/* Big central pulsing heart */}
          <motion.div
            animate={{
              scale: [1, 1.28, 1, 1.18, 1],
              rotate: [0, 8, -8, 5, 0],
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="text-8xl md:text-9xl inline-block"
            style={{
              filter:
                'drop-shadow(0 0 18px rgba(244,114,182,0.85)) drop-shadow(0 0 40px rgba(244,114,182,0.45))',
            }}
          >
            💖
          </motion.div>
        </div>

        {/* ── Card ────────────────────────────────────────────── */}
        {/* Gradient border wrapper */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="p-[2px] rounded-[2rem]"
          style={{
            background:
              'linear-gradient(135deg, #f9a8d4 0%, #f472b6 35%, #fb7185 65%, #fda4af 100%)',
            boxShadow:
              '0 28px 65px rgba(244,114,182,0.28), 0 10px 30px rgba(244,114,182,0.14)',
          }}
        >
          <div
            className="rounded-[1.9rem] px-8 py-9 md:px-10 md:py-10"
            style={{
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.94) 0%, rgba(255,242,248,0.94) 55%, rgba(255,255,255,0.94) 100%)',
              backdropFilter: 'blur(14px)',
            }}
          >
            {/* Heading */}
            <motion.h1
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-3xl md:text-4xl font-extrabold mb-2 gradient-text"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              Aww thank you 🥺💖
            </motion.h1>

            <motion.p
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="text-lg md:text-xl text-pink-500 font-semibold mb-6"
            >
              You just made my day so special! ✨
            </motion.p>

            {/* "I love you" box */}
            {/* <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.82, type: 'spring', stiffness: 200 }}
              className="rounded-2xl p-5 border border-pink-200 mb-6"
              style={{
                background:
                  'linear-gradient(135deg, #fff0f6 0%, #fce7f3 55%, #fff5f9 100%)',
              }}
            >
              <p
                className="text-3xl md:text-4xl font-bold text-pink-600 mb-1 font-dancing"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                I love you 💕
              </p>
              <p className="text-pink-500 text-sm font-semibold mt-1">
                more than words can say 🌸
              </p>
            </motion.div> */}

            {/* Animated hearts row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex justify-center gap-2 flex-wrap"
            >
              {['💖', '💕', '💗', '💓', '💞', '💕', '💖'].map((heart, i) => (
                <motion.span
                  key={i}
                  className="text-2xl"
                  animate={{
                    y: [0, -13, 0],
                    scale: [1, 1.22, 1],
                    opacity: [0.65, 1, 0.65],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: i * 0.18,
                    ease: 'easeInOut',
                  }}
                >
                  {heart}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Success;
