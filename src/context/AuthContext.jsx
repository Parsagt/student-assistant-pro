import { createContext, useState, useEffect, useCallback } from 'react';
import { storageService } from '../services/storageService';
import { defaultProfile } from '../data/mockData';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const auth = storageService.getAuth();
    if (auth?.user) {
      setUser(auth.user);
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    setError(null);
    setLoading(true);

    await new Promise((r) => setTimeout(r, 800));

    const registered = storageService.findUser(email);
    if (registered) {
      if (registered.password !== password) {
        setLoading(false);
        setError('Invalid email or password');
        return { success: false, error: 'Invalid email or password' };
      }
      const session = { user: { ...registered, password: undefined }, token: `token-${Date.now()}` };
      storageService.setAuth(session);
      setUser(session.user);
      setLoading(false);
      return { success: true };
    }

    if (email && password.length >= 6) {
      const session = {
        user: {
          ...defaultProfile,
          email,
          name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        },
        token: `token-${Date.now()}`,
      };
      storageService.setAuth(session);
      setUser(session.user);
      setLoading(false);
      return { success: true };
    }

    setLoading(false);
    setError('Invalid email or password');
    return { success: false, error: 'Invalid email or password' };
  }, []);

  const register = useCallback(async (name, email, password) => {
    setError(null);
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000));

    if (!name || !email || password.length < 6) {
      setLoading(false);
      setError('Please fill all fields. Password must be at least 6 characters.');
      return { success: false, error: 'Invalid registration data' };
    }

    const existing = storageService.findUser(email);
    if (existing) {
      setLoading(false);
      setError('An account with this email already exists');
      return { success: false, error: 'Email already registered' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      password,
      studentId: `STU${Date.now().toString().slice(-8)}`,
      major: 'Computer Science',
      year: 'Freshman',
      university: 'State University',
      avatar: null,
      bio: '',
      joinedAt: new Date().toISOString(),
    };

    storageService.saveUser(newUser);
    const session = { user: { ...newUser, password: undefined }, token: `token-${Date.now()}` };
    storageService.setAuth(session);
    setUser(session.user);
    setLoading(false);
    return { success: true };
  }, []);

  const forgotPassword = useCallback(async (email) => {
    setError(null);
    await new Promise((r) => setTimeout(r, 1200));
    const userExists = storageService.findUser(email);
    if (!userExists && !email.includes('@')) {
      return { success: false, error: 'Please enter a valid email address' };
    }
    return { success: true, message: 'Password reset link sent to your email (mock)' };
  }, []);

  const logout = useCallback(() => {
    storageService.clearAuth();
    setUser(null);
  }, []);

  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      const auth = storageService.getAuth();
      if (auth) {
        storageService.setAuth({ ...auth, user: updated });
      }
      return updated;
    });
  }, []);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        isAuthenticated,
        login,
        register,
        forgotPassword,
        logout,
        updateUser,
        setError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
