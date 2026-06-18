import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { getInitials } from '../utils/helpers';

const menuItems = [
  { to: '/exams', label: 'Exams', desc: 'Countdown timers & alerts', icon: '📋', color: '#ef4444' },
  { to: '/notes', label: 'Notes', desc: 'Study notes & tags', icon: '📝', color: '#8b5cf6' },
  { to: '/gpa', label: 'GPA Calculator', desc: 'Weighted grade system', icon: '📊', color: '#10b981' },
  { to: '/analytics', label: 'Analytics', desc: 'Performance insights', icon: '📈', color: '#6366f1' },
  { to: '/profile', label: 'Profile', desc: 'Student information', icon: '👤', color: '#06b6d4' },
  { to: '/settings', label: 'Settings', desc: 'Preferences & data', icon: '⚙️', color: '#64748b' },
];

export const More = () => {
  const { user } = useAuth();

  return (
    <div className="pb-4">
      <PageHeader title="More" subtitle="Additional features" />

      <div className="px-4 space-y-4">
        <Link to="/profile">
          <Card hover className="!p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                {getInitials(user?.name)}
              </div>
              <div>
                <p className="font-bold text-[var(--text-primary)]">{user?.name}</p>
                <p className="text-xs text-[var(--text-secondary)]">{user?.email}</p>
              </div>
              <svg className="ml-auto text-[var(--text-tertiary)]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          </Card>
        </Link>

        <div className="grid grid-cols-2 gap-3">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.to}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={item.to}>
                <Card hover className="!p-4 h-full">
                  <div
                    className="w-10 h-10 rounded-[12px] flex items-center justify-center text-xl mb-3"
                    style={{ background: `${item.color}15` }}
                  >
                    {item.icon}
                  </div>
                  <p className="font-bold text-sm text-[var(--text-primary)]">{item.label}</p>
                  <p className="text-[10px] text-[var(--text-tertiary)] mt-1">{item.desc}</p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default More;
