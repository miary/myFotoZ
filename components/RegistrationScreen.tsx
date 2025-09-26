import React, { useState } from 'react';
import Icon from './common/Icon';
import * as authService from '../services/authService';

interface RegistrationScreenProps {
  onRegister: () => void;
  onSwitchToLogin: () => void;
}

const RegistrationScreen: React.FC<RegistrationScreenProps> = ({ onRegister, onSwitchToLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError('');
    try {
      authService.register(email, password);
      authService.login(email, password); // Auto-login after registration
      onRegister();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <main className="flex-1 flex flex-col justify-center p-8 space-y-8">
        <div className="text-center">
            <div className="inline-flex items-center justify-center gap-2">
                <Icon name="auto_awesome" className="text-primary text-5xl" />
                <h1 className="text-4xl font-bold text-slate-900">PhotoSpark</h1>
            </div>
            <p className="text-slate-500 mt-2">Create your account</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
            <div>
                <label htmlFor="email-register" className="block text-sm font-medium text-slate-700 mb-1">
                    Email Address
                </label>
                <input
                    id="email-register"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-3 rounded-md bg-white border border-slate-200 focus:ring-secondary focus:border-secondary shadow-fun"
                    placeholder="you@example.com"
                />
            </div>
             <div>
                <label htmlFor="password-register" className="block text-sm font-medium text-slate-700 mb-1">
                    Password
                </label>
                <input
                    id="password-register"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full p-3 rounded-md bg-white border border-slate-200 focus:ring-secondary focus:border-secondary shadow-fun"
                    placeholder="••••••••"
                />
            </div>
             <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-slate-700 mb-1">
                    Confirm Password
                </label>
                <input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full p-3 rounded-md bg-white border border-slate-200 focus:ring-secondary focus:border-secondary shadow-fun"
                    placeholder="••••••••"
                />
            </div>

            {error && <p className="text-sm text-red-600 text-center">{error}</p>}

            <button
                type="submit"
                className="w-full py-3 px-5 rounded-lg bg-primary text-white font-bold shadow-lg shadow-primary/40 hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 disabled:bg-slate-300 disabled:shadow-none disabled:scale-100"
            >
                Sign Up
            </button>
        </form>

        <div className="text-center">
            <p className="text-sm text-slate-600">
                Already have an account?{' '}
                <button onClick={onSwitchToLogin} className="font-semibold text-secondary hover:underline">
                    Log In
                </button>
            </p>
        </div>
    </main>
  );
};

export default RegistrationScreen;