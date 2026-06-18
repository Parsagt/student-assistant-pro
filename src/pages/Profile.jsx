import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { AppContext } from '../context/AppContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input, Textarea } from '../components/ui/Input';
import { getInitials } from '../utils/helpers';
import { calculateGPA } from '../utils/gpa';
import { formatNumber } from '../utils/helpers';

export const Profile = () => {
  const { user, updateUser } = useAuth();
  const { profile, updateProfile, courses, tasks, gpaGrades } = useContext(DataContext);
  const { showToast } = useContext(AppContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: profile.name || user?.name || '',
    email: profile.email || user?.email || '',
    major: profile.major || '',
    year: profile.year || '',
    university: profile.university || '',
    bio: profile.bio || '',
    studentId: profile.studentId || '',
  });

  const gpa = calculateGPA(gpaGrades);
  const completedTasks = tasks.filter((t) => t.status === 'done').length;
  const displayProfile = { ...profile, ...user };

  const handleAvatarUpload = () => {
    const mockAvatar = `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="#6366f1" width="100" height="100" rx="50"/><text x="50" y="60" font-size="36" fill="white" text-anchor="middle" font-family="Inter">${getInitials(form.name)}</text></svg>`
    )}`;
    updateProfile({ avatar: mockAvatar });
    updateUser({ avatar: mockAvatar });
    showToast('Avatar updated (mock)');
  };

  const handleSave = () => {
    updateProfile(form);
    updateUser({ name: form.name, email: form.email });
    showToast('Profile updated');
    setModalOpen(false);
  };

  return (
    <div className="pb-4">
      <PageHeader title="Profile" subtitle="Your academic identity" />

      <div className="px-4 space-y-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="!p-6 text-center">
            <button onClick={handleAvatarUpload} className="relative mx-auto mb-4 group">
              {displayProfile.avatar ? (
                <img src={displayProfile.avatar} alt="Avatar" className="w-24 h-24 rounded-full object-cover ring-4 ring-primary-500/20" />
              ) : (
                <div className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center text-white text-3xl font-bold ring-4 ring-primary-500/20">
                  {getInitials(displayProfile.name)}
                </div>
              )}
              <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white text-xs font-semibold">Change</span>
              </div>
            </button>
            <h2 className="text-xl font-extrabold text-[var(--text-primary)]">{displayProfile.name}</h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{displayProfile.email}</p>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">{displayProfile.studentId}</p>
            {displayProfile.bio && <p className="text-sm text-[var(--text-secondary)] mt-3 max-w-xs mx-auto">{displayProfile.bio}</p>}
            <Button size="sm" variant="secondary" className="mt-4" onClick={() => { setForm({ ...form, ...displayProfile }); setModalOpen(true); }}>
              Edit Profile
            </Button>
          </Card>
        </motion.div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'GPA', value: formatNumber(gpa, 2) },
            { label: 'Courses', value: courses.length },
            { label: 'Tasks Done', value: completedTasks },
          ].map((s) => (
            <Card key={s.label} className="!p-3 text-center">
              <p className="text-xl font-extrabold text-[var(--text-primary)]">{s.value}</p>
              <p className="text-[10px] text-[var(--text-tertiary)]">{s.label}</p>
            </Card>
          ))}
        </div>

        <Card>
          <h3 className="font-bold text-[var(--text-primary)] mb-3">Academic Info</h3>
          <div className="space-y-3">
            {[
              { label: 'Major', value: displayProfile.major },
              { label: 'Year', value: displayProfile.year },
              { label: 'University', value: displayProfile.university },
              { label: 'Student ID', value: displayProfile.studentId },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center py-2 border-b border-[var(--border-color)] last:border-0">
                <span className="text-sm text-[var(--text-secondary)]">{item.label}</span>
                <span className="text-sm font-semibold text-[var(--text-primary)]">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Edit Profile" size="lg">
        <div className="space-y-3">
          <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Student ID" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Major" value={form.major} onChange={(e) => setForm({ ...form, major: e.target.value })} />
            <Input label="Year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
          </div>
          <Input label="University" value={form.university} onChange={(e) => setForm({ ...form, university: e.target.value })} />
          <Textarea label="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          <Button fullWidth onClick={handleSave}>Save Changes</Button>
        </div>
      </Modal>
    </div>
  );
};

export default Profile;
