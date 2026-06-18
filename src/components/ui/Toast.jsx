import { motion, AnimatePresence } from 'framer-motion';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

const icons = {
  success: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <path d="M22 4L12 14.01l-3-3" />
    </svg>
  ),
  error: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M15 9l-6 6M9 9l6 6" />
    </svg>
  ),
  info: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  ),
};

export const Toast = () => {
  const { toast } = useContext(AppContext);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] glass-card-strong px-4 py-3 flex items-center gap-3 shadow-elevated"
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          style={{ maxWidth: '90vw' }}
        >
          {icons[toast.type] || icons.success}
          <span className="text-sm font-medium text-[var(--text-primary)]">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
