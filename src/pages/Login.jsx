import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) navigate('/dashboard');
  };

  return (
    <div className="min-h-full flex flex-col app-bg">
      <motion.div
        className="gradient-bg px-6 pt-12 pb-16 rounded-b-[32px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="w-16 h-16 rounded-[20px] bg-white/20 backdrop-blur flex items-center justify-center mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
        >
          <span className="text-3xl font-extrabold text-white">S</span>
        </motion.div>
        <h1 className="text-2xl font-extrabold text-white">Welcome Back</h1>
        <p className="text-white/70 text-sm mt-1">Sign in to Student Assistant Pro</p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        className="flex-1 px-6 -mt-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="glass-card-strong p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-[var(--radius-button)] bg-red-500/10 text-red-500 text-sm font-medium">
              {error}
            </div>
          )}
          <Input
            label="Email"
            type="email"
            placeholder="you@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
            }
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
            }
          />
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-primary-500 font-semibold">
              Forgot Password?
            </Link>
          </div>
          <Button type="submit" fullWidth loading={loading} size="lg">
            Sign In
          </Button>
        </div>

        <p className="text-center text-sm text-[var(--text-secondary)] mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-primary-500 font-semibold">
            Create Account
          </Link>
        </p>

        <p className="text-center text-xs text-[var(--text-tertiary)] mt-4">
          Demo: use any email with password 6+ chars
        </p>
      </motion.form>
    </div>
  );
};

export default Login;
