import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../store/authSlice';
import { LogIn, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Save logged in user details
    dispatch(login({ name: name.trim(), email }));
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md border border-neutral-800 bg-neutral-900/60 p-8 rounded-2xl space-y-6 shadow-2xl">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="bg-[#ccff00] text-black w-12 h-12 rounded-2xl flex items-center justify-center mx-auto text-xl font-black">
            ⚡
          </div>
          <h1 className="text-2xl font-black tracking-tight">Welcome to SkyMart</h1>
          <p className="text-xs text-neutral-400">Enter your name to sign in to your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-300">Your Name</label>
            <input 
              type="text" 
              placeholder="e.g. Sanket Pradhan or Gemini" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ccff00] transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-300">Email Address (Optional)</label>
            <input 
              type="email" 
              placeholder="user@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ccff00] transition-colors"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#ccff00] hover:bg-[#b8e600] text-black font-bold py-3 rounded-xl transition-colors text-sm flex items-center justify-center gap-2 mt-2"
          >
            <LogIn className="w-4 h-4" /> Sign In
          </button>
        </form>

        {/* Quick Demo Login Option */}
        <div className="pt-2 border-t border-neutral-800 text-center">
          <p className="text-[11px] text-neutral-500 mb-2">Quick test login:</p>
          <div className="flex justify-center gap-2">
            <button 
              type="button"
              onClick={() => {
                dispatch(login({ name: 'Gemini', email: 'gemini@ai.com' }));
                navigate('/home');
              }}
              className="text-xs border border-neutral-700 bg-neutral-800/50 hover:bg-neutral-800 text-neutral-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-[#ccff00]" /> Login as Gemini
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}