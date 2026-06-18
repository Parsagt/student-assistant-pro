import { motion } from 'framer-motion';
import { useEffect, useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export const SplashScreen = () => {
  const { showSplash, hideSplash } = useContext(AppContext);

  useEffect(() => {
    const timer = setTimeout(hideSplash, 2200);
    return () => clearTimeout(timer);
  }, [hideSplash]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gradient-bg"
      initial={{ opacity: 1 }}
      animate={{ opacity: showSplash ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ pointerEvents: showSplash ? 'auto' : 'none' }}
      aria-hidden={!showSplash}
    >
      <motion.div
        className="w-24 h-24 rounded-[28px] bg-white/20 backdrop-blur-xl flex items-center justify-center mb-6 shadow-2xl"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
      >
        <span className="text-5xl font-extrabold text-white">S</span>
      </motion.div>

      <motion.h1
        className="text-2xl font-extrabold text-white mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Student Assistant Pro
      </motion.h1>

      <motion.p
        className="text-white/70 text-sm font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        Ultimate Edition
      </motion.p>

      <motion.div
        className="mt-12 w-8 h-8 border-3 border-white/30 border-t-white rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        style={{ borderWidth: 3 }}
      />
    </motion.div>
  );
};

export default SplashScreen;
