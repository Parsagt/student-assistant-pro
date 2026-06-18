import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const PageHeader = ({
  title,
  subtitle,
  back,
  action,
  gradient = false,
}) => {
  const navigate = useNavigate();

  return (
    <motion.div
      className={`px-4 pt-4 pb-3 ${gradient ? 'gradient-bg -mx-0 rounded-b-[24px] mb-4' : ''}`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {back && (
            <button
              onClick={() => navigate(-1)}
              className={`w-9 h-9 flex items-center justify-center rounded-full ${
                gradient ? 'bg-white/20 text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
              }`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          )}
          <div>
            <h1
              className={`text-xl font-bold ${
                gradient ? 'text-white' : 'text-[var(--text-primary)]'
              }`}
            >
              {title}
            </h1>
            {subtitle && (
              <p className={`text-sm mt-0.5 ${gradient ? 'text-white/70' : 'text-[var(--text-secondary)]'}`}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {action && <div>{action}</div>}
      </div>
    </motion.div>
  );
};

export default PageHeader;
