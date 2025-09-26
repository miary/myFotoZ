import React, { useState } from 'react';
import Icon from './common/Icon';
import * as authService from '../services/authService';

interface LoginScreenProps {
  onLogin: () => void;
  onSwitchToRegister: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      authService.login(email, password);
      onLogin();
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
            <p className="text-slate-500 mt-2">Log in to enhance your photos</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
            <div>
                <label htmlFor="email-login" className="block text-sm font-medium text-slate-700 mb-1">
                    Email Address
                </label>
                <input
                    id="email-login"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-3 rounded-md bg-white border border-slate-200 focus:ring-secondary focus:border-secondary shadow-fun"
                    placeholder="you@example.com"
                />
            </div>
             <div>
                <label htmlFor="password-login" className="block text-sm font-medium text-slate-700 mb-1">
                    Password
                </label>
                <input
                    id="password-login"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
                Login
            </button>
        </form>

        <div className="text-center">
            <p className="text-sm text-slate-600">
                Don't have an account?{' '}
                <button onClick={onSwitchToRegister} className="font-semibold text-secondary hover:underline">
                    Sign Up
                </button>
            </p>
        </div>
    </main>
  );
};

export default LoginScreen;