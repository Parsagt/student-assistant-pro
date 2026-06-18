import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../hooks/useAuth';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { AppContext } from '../context/AppContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { downloadJSON } from '../utils/helpers';

const Toggle = ({ enabled, onChange }) => (
  <button
    onClick={() => onChange(!enabled)}
    className={`w-12 h-7 rounded-full transition-colors relative ${enabled ? 'bg-primary-500' : 'bg-[var(--bg-tertiary)]'}`}
  >
    <motion.div
      className="w-5 h-5 rounded-full bg-white shadow-md absolute top-1"
      animate={{ left: enabled ? 26 : 4 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    />
  </button>
);

export const Settings = () => {
  const { theme, isDark, toggleTheme, animations, toggleAnimations } = useTheme();
  const { logout } = useAuth();
  const { resetData, exportData } = useContext(DataContext);
  const { showToast } = useContext(AppContext);
  const navigate = useNavigate();
  const [resetModal, setResetModal] = useState(false);

  const handleExport = () => {
    const data = exportData();
    downloadJSON(data, `student-assistant-pro-${Date.now()}.json`);
    showToast('Data exported successfully');
  };

  const handleReset = () => {
    resetData();
    setResetModal(false);
    showToast('Data reset to defaults');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    showToast('Logged out');
  };

  const settingsGroups = [
    {
      title: 'Appearance',
      items: [
        { label: 'Dark Mode', desc: isDark ? 'On' : 'Off', toggle: true, value: isDark, onChange: toggleTheme },
        { label: 'Animations', desc: animations ? 'Enabled' : 'Disabled', toggle: true, value: animations, onChange: toggleAnimations },
      ],
    },
    {
      title: 'Data',
      items: [
        { label: 'Export Data', desc: 'Download as JSON', action: handleExport },
        { label: 'Reset Data', desc: 'Restore default data', action: () => setResetModal(true), danger: true },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'Sign Out', desc: 'Log out of your account', action: handleLogout, danger: true },
      ],
    },
  ];

  return (
    <div className="pb-4">
      <PageHeader title="Settings" subtitle="Customize your experience" />

      <div className="px-4 space-y-4">
        {settingsGroups.map((group, gi) => (
          <motion.div key={group.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: gi * 0.1 }}>
            <h3 className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-wider mb-2 px-1">{group.title}</h3>
            <Card className="!p-0 overflow-hidden">
              {group.items.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between p-4 ${i < group.items.length - 1 ? 'border-b border-[var(--border-color)]' : ''}`}
                >
                  <div>
                    <p className={`font-semibold text-sm ${item.danger ? 'text-[var(--danger)]' : 'text-[var(--text-primary)]'}`}>{item.label}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{item.desc}</p>
                  </div>
                  {item.toggle ? (
                    <Toggle enabled={item.value} onChange={item.onChange} />
                  ) : (
                    <button onClick={item.action} className="text-primary-500">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </Card>
          </motion.div>
        ))}

        <Card className="!p-4 text-center">
          <p className="text-xs text-[var(--text-tertiary)]">Student Assistant Pro</p>
          <p className="text-sm font-bold gradient-text mt-1">Ultimate Edition v1.0</p>
          <p className="text-[10px] text-[var(--text-tertiary)] mt-2">Theme: {theme}</p>
        </Card>
      </div>

      <Modal isOpen={resetModal} onClose={() => setResetModal(false)} title="Reset Data">
        <p className="text-sm text-[var(--text-secondary)] mb-4">
          This will reset all courses, tasks, exams, and notes to default data. This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" fullWidth onClick={() => setResetModal(false)}>Cancel</Button>
          <Button variant="danger" fullWidth onClick={handleReset}>Reset</Button>
        </div>
      </Modal>
    </div>
  );
};

export default Settings;
