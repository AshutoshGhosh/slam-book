import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Landing from './components/Landing';
import Form from './components/Form';
import Success from './components/Success';
import BackgroundAnimations from './components/BackgroundAnimations';
import MusicToggle from './components/MusicToggle';

function App() {
  const [currentSection, setCurrentSection] = useState('landing');
  const [name, setName] = useState('');

  const [isSpecial, setIsSpecial] = useState(() => {
    return sessionStorage.getItem('_s') === '1';
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const nameParam = urlParams.get('name');
    if (nameParam) setName(nameParam);
    if (urlParams.get('s') === '912') {
      sessionStorage.setItem('_s', '1');
      setIsSpecial(true);
    }
  }, []);

  const handleStart = () => setCurrentSection('form');
  const handleSubmit = () => setCurrentSection('success');

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #fff0f6 0%, #fce7f3 20%, #fff5f9 40%, #fdf2f8 60%, #fff0f6 80%, #fce7f3 100%)',
      }}
    >
      {/* Background animations — z-index 0 */}
      <BackgroundAnimations />

      {/* Music toggle — always visible */}
      <MusicToggle />

      {/* Page transitions */}
      <AnimatePresence mode="wait">
        {currentSection === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, y: -16 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <Landing name={name} onStart={handleStart} isSpecial={isSpecial} />
          </motion.div>
        )}

        {currentSection === 'form' && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <Form name={name} onSubmit={handleSubmit} isSpecial={isSpecial} />
          </motion.div>
        )}

        {currentSection === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.82 }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <Success name={name} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
