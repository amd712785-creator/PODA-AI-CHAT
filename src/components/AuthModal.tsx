import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, Sparkles, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, darkMode }) => {
  const { loginWithGoogle, loginWithEmail, registerWithEmail } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState<number>(20);
  const [country, setCountry] = useState('Bangladesh');
  const [interestInput, setInterestInput] = useState('Chat, Tech, Music');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegister) {
        if (age < 18) {
          throw new Error("You must be 18 or older to use PODA AI CHAT.");
        }
        const interests = interestInput.split(',').map(i => i.trim()).filter(Boolean);
        await registerWithEmail(email, password, name, age, country, interests);
      } else {
        await loginWithEmail(email, password);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Google Sign-In failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fade-in">
      <div className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 relative transition-all ${
        darkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-zinc-200 text-zinc-900'
      }`}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/20">
            <Sparkles className="w-6 h-6 text-zinc-950" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            {isRegister ? 'Create PODA Account' : 'Welcome Back'}
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            {isRegister ? 'Join the minimal stranger chat community' : 'Sign in to connect with strangers worldwide'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Google Auth Button */}
        <button
          onClick={handleGoogle}
          disabled={loading}
          className={`w-full py-3 px-4 rounded-xl font-medium border flex items-center justify-center space-x-3 transition-all mb-2 ${
            darkMode 
              ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-zinc-100' 
              : 'bg-zinc-50 border-zinc-300 hover:bg-zinc-100 text-zinc-800'
          }`}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          <span>Continue with Google</span>
        </button>
        <p className="text-[11px] text-zinc-500 text-center mb-4">
          Tip: If Google sign-in shows an unauthorized domain error, please use Email & Password below, which works instantly.
        </p>

        <div className="relative flex py-2 items-center mb-4">
          <div className="flex-grow border-t border-zinc-700"></div>
          <span className="flex-shrink mx-4 text-xs text-zinc-500 uppercase">or email</span>
          <div className="flex-grow border-t border-zinc-700"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Display Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your alias or name"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                      darkMode ? 'bg-zinc-800 border-zinc-700 focus:border-emerald-500 text-zinc-100' : 'bg-zinc-50 border-zinc-300 focus:border-emerald-500 text-zinc-900'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Age (Must be 18+)</label>
                  <input
                    type="number"
                    min="18"
                    max="100"
                    required
                    value={age}
                    onChange={e => setAge(parseInt(e.target.value) || 18)}
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                      darkMode ? 'bg-zinc-800 border-zinc-700 focus:border-emerald-500 text-zinc-100' : 'bg-zinc-50 border-zinc-300 focus:border-emerald-500 text-zinc-900'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Country</label>
                  <select
                    value={country}
                    onChange={e => setCountry(e.target.value)}
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                      darkMode ? 'bg-zinc-800 border-zinc-700 focus:border-emerald-500 text-zinc-100' : 'bg-zinc-50 border-zinc-300 focus:border-emerald-500 text-zinc-900'
                    }`}
                  >
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Germany">Germany</option>
                    <option value="Worldwide">Worldwide</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Interests (Comma separated)</label>
                <input
                  type="text"
                  value={interestInput}
                  onChange={e => setInterestInput(e.target.value)}
                  placeholder="Coding, Music, Travel, Gaming"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                    darkMode ? 'bg-zinc-800 border-zinc-700 focus:border-emerald-500 text-zinc-100' : 'bg-zinc-50 border-zinc-300 focus:border-emerald-500 text-zinc-900'
                  }`}
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                  darkMode ? 'bg-zinc-800 border-zinc-700 focus:border-emerald-500 text-zinc-100' : 'bg-zinc-50 border-zinc-300 focus:border-emerald-500 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                  darkMode ? 'bg-zinc-800 border-zinc-700 focus:border-emerald-500 text-zinc-100' : 'bg-zinc-50 border-zinc-300 focus:border-emerald-500 text-zinc-900'
                }`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 hover:opacity-95 shadow-lg shadow-emerald-500/20 transition-all mt-2"
          >
            {loading ? 'Please wait...' : (isRegister ? 'Create Account & Agree (18+)' : 'Sign In')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-xs text-emerald-400 hover:underline font-medium"
          >
            {isRegister ? 'Already have an account? Sign in' : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
};
