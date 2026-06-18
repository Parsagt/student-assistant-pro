import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState('');
  const { forgotPassword, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await forgotPassword(email);
    if (result.success) {
      setSent(true);
      setMessage(result.message);
    } else {
      setMessage(result.error);
    }
  };

  return (
    <div className="min-h-full flex flex-col app-bg">
      <PageHeaderBack />
      <motion.div className="px-6 pt-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">Reset Password</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Enter your email and we&apos;ll send a reset link
        </p>

        {sent ? (
          <motion.div
            className="glass-card p-6 mt-6 text-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <path d="M22 4L12 14.01l-3-3" />
              </svg>
            </div>
            <h3 className="font-bold text-[var(--text-primary)] mb-2">Check Your Email</h3>
            <p className="text-sm text-[var(--text-secondary)]">{message}</p>
            <Link to="/login" className="inline-block mt-4 text-primary-500 font-semibold text-sm">
              Back to Sign In
            </Link>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card p-6 mt-6 space-y-4">
            {message && !sent && (
              <div className="p-3 rounded-[var(--radius-button)] bg-red-500/10 text-red-500 text-sm">{message}</div>
            )}
            <Input label="Email" type="email" placeholder="you@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Button type="submit" fullWidth loading={loading} size="lg">Send Reset Link</Button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

const PageHeaderBack = () => (
  <div className="px-4 pt-4">
    <Link to="/login" className="w-9 h-9 flex items-center justify-center rounded-full bg-[var(--bg-tertiary)] text-[var(--text-primary)]">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M15 18l-6-6 6-6" />
      </svg>
    </Link>
  </div>
);

export default ForgotPassword;
