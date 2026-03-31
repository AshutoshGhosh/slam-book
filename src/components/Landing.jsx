import { motion } from 'framer-motion';

const DECORATIVE = [
  { emoji: '🌸', top: '-14%', left: '-6%', delay: 0 },
  { emoji: '💕', top: '-10%', right: '-5%', delay: 0.4 },
  { emoji: '✨', top: '45%', left: '-9%', delay: 0.8 },
  { emoji: '🌹', bottom: '-12%', left: '5%', delay: 1.0 },
  { emoji: '💖', bottom: '-10%', right: '-4%', delay: 0.6 },
  { emoji: '🌺', top: '50%', right: '-8%', delay: 1.2 },
];

const Landing = ({ name, onStart, isSpecial }) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-14">
      <div className="relative text-center max-w-lg mx-auto w-full">

        {/* ── Floating decorative emojis around card ────────── */}
        {DECORATIVE.map((d, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl md:text-3xl pointer-events-none select-none hidden sm:block"
            style={{ top: d.top, left: d.left, right: d.right, bottom: d.bottom }}
            animate={{ y: [0, -14, 0], rotate: [-8, 8, -8], scale: [0.9, 1.1, 0.9] }}
            transition={{
              duration: 2.8 + i * 0.3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: d.delay,
            }}
          >
            {d.emoji}
          </motion.div>
        ))}

        {/* ── Gradient border wrapper ───────────────────────── */}
        <motion.div
          initial={{ scale: 0.75, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
          className="p-[2px] rounded-[2.5rem]"
          style={{
            background: 'linear-gradient(135deg, #f9a8d4 0%, #f472b6 35%, #fb7185 60%, #fda4af 100%)',
            boxShadow: '0 30px 70px rgba(244,114,182,0.22), 0 12px 30px rgba(244,114,182,0.12)',
          }}
        >
          {/* ── Glass card ───────────────────────────────────── */}
          <div
            className="rounded-[2.4rem] px-8 py-10 md:px-12 md:py-12"
            style={{
              background:
                'linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(255,242,248,0.92) 50%, rgba(255,255,255,0.92) 100%)',
              backdropFilter: 'blur(16px)',
            }}
          >
            {/* Envelope */}
            <motion.div
              animate={{
                rotate: [0, 9, -9, 6, -6, 0],
                scale: [1, 1.06, 1, 1.08, 1],
              }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-7xl md:text-8xl mb-5 inline-block"
              style={{
                filter: 'drop-shadow(0 5px 15px rgba(244,114,182,0.45))',
              }}
            >
              💌
            </motion.div>

            {/* Personalized heading */}
            <motion.h1
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-2xl md:text-3xl font-extrabold mb-1 gradient-text"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              {isSpecial ? 'Suno Gyanve' : `Hey ${name || 'Sweetheart'}`} 💕
            </motion.h1>

            {isSpecial && (
              <motion.p
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.38, duration: 0.6 }}
                className="text-sm text-pink-400 mb-1 font-semibold"
                style={{ fontFamily: "'Nunito', sans-serif", fontStyle: 'italic' }}
              >
                Busy toh nhi thi !!!
              </motion.p>
            )}

            <motion.p
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="text-base md:text-lg text-pink-500 mb-6 font-semibold"
            >
              I made this just for you 😅
            </motion.p>

            {/* Inner message box */}
            <motion.div
              initial={{ y: 18, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="rounded-2xl p-5 mb-7 border-pink-200"
              style={{
                background: 'linear-gradient(135deg, #fff0f6 0%, #fce7f3 60%, #fff5f9 100%)',
              }}
            >
              <p
                className="text-pink-700 font-semibold text-base md:text-lg leading-relaxed"
                style={{ fontFamily: "'Nunito', sans-serif" }}
              >
                I want to know you more,
                <br />
                in the{' '}
                <span className="gradient-text font-extrabold">cutest</span> way
                possible 💖
              </p>
              <div className="mt-3 flex justify-center gap-2 text-xl">
                {['🌸', '💖', '🌸'].map((e, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}
                  >
                    {e}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.button
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              whileHover={{ scale: 1.07, y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={onStart}
              className="shimmer-btn relative text-white px-9 py-3.5 rounded-full font-bold text-base md:text-lg shadow-lg transition-shadow duration-300"
              style={{
                background:
                  'linear-gradient(135deg, #f472b6 0%, #ec4899 50%, #db2777 100%)',
                boxShadow:
                  '0 8px 28px rgba(244,114,182,0.55), 0 4px 12px rgba(244,114,182,0.3)',
                fontFamily: "'Nunito', sans-serif",
              }}
            >
              Start this cute journey 💌
            </motion.button>

            {/* Decorative hearts below button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-5 flex justify-center gap-1 text-base"
            >
              {['💕', '🌸', '💖', '🌸', '💕'].map((e, i) => (
                <motion.span
                  key={i}
                  animate={{ scale: [1, 1.35, 1], opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.28 }}
                >
                  {e}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;
