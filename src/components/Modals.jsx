import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!isLogin) {
      // 1. REGISTER FLOW: Account save chesi Login tab ki switch chesthundi
      const registeredUsers = JSON.parse(localStorage.getItem('gj_registered_users')) || [];
      const alreadyExists = registeredUsers.some((u) => u.email === email);

      if (alreadyExists) {
        setError('This email is already registered. Please login.');
        return;
      }

      const newUser = { name, email, password };
      localStorage.setItem('gj_registered_users', JSON.stringify([...registeredUsers, newUser]));

      // Auto-login cheyyakunda Login screen ki pampisthundi
      setPassword('');
      setIsLogin(true);
      setSuccessMsg('Registration successful! Please login with your email & password.');
      return;
    }

    // 2. LOGIN FLOW: Registered details check chesi appudu matrame login chesthundi
    const registeredUsers = JSON.parse(localStorage.getItem('gj_registered_users')) || [];
    const matchedUser = registeredUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!matchedUser) {
      setError('Invalid email or password. Please register first or check credentials.');
      return;
    }

    localStorage.setItem('gj_user', JSON.stringify(matchedUser));
    onLoginSuccess(matchedUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 relative border border-[#d4af37]/50 shadow-2xl">
            <div className="flex items-center justify-center w-full select-none mb-4">
      <img
        src="../../logo.png"
        alt="Gayatri JewelleryBridal"
        className="h-8 sm:h-16 md:h-12 w-auto object-contain shrink-0"
      />
    </div>
        <button
          onClick={onClose} title="Close"
          className="absolute top-4 right-4 text-gray-400 hover:text-[#801818]"
        >
          <X size={20} />
        </button>

        {/* Tabs: Login / Register */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            type="button"
            onClick={() => {
              setIsLogin(true);
              setError('');
              setSuccessMsg('');
            }}
            className={`flex-1 pb-3 text-xs font-bold uppercase tracking-widest border-b-2 transition ${
              isLogin ? 'border-[#801818] text-[#801818]' : 'border-transparent text-gray-400'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setIsLogin(false);
              setError('');
              setSuccessMsg('');
            }}
            className={`flex-1 pb-3 text-xs font-bold uppercase tracking-widest border-b-2 transition ${
              !isLogin ? 'border-[#801818] text-[#801818]' : 'border-transparent text-gray-400'
            }`}
          >
            Register
          </button>
        </div>

        {/* Success Message after Registration */}
        {successMsg && (
          <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-xs flex items-center gap-2">
            <CheckCircle2 size={16} className="shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#801818] hover:bg-[#5e1111] text-white py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition shadow-md"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
