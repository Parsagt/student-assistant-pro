import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }
    const result = await register(name, email, password);
    if (result.success) navigate('/dashboard');
  };

  return (
    <div className="min-h-full flex flex-col app-bg scroll-container">
      <motion.div className="gradient-bg px-6 pt-10 pb-12 rounded-b-[32px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-extrabold text-white">Create Account</h1>
        <p className="text-white/70 text-sm mt-1">Join Student Assistant Pro today</p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        className="flex-1 px-6 -mt-6 pb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="glass-card-strong p-6 space-y-4">
          {(error || localError) && (
            <div className="p-3 rounded-[var(--radius-button)] bg-red-500/10 text-red-500 text-sm font-medium">
              {error || localError}
            </div>
          )}
          <Input label="Full Name" placeholder="Alex Johnson" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Email" type="email" placeholder="you@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" placeholder="Min. 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Input label="Confirm Password" type="password" placeholder="Repeat password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          <Button type="submit" fullWidth loading={loading} size="lg">
            Create Account
          </Button>
        </div>
        <p className="text-center text-sm text-[var(--text-secondary)] mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-500 font-semibold">Sign In</Link>
        </p>
      </motion.form>
    </div>
  );
};

export default Register;
