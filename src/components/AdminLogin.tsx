import React, { useState } from 'react';
import { Lock, ShieldAlert, ArrowLeft } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onBack }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      onLogin();
    } else {
      setError('Incorrect password. Try "admin".');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#111] overflow-hidden animate-in fade-in">
      <div className="absolute top-4 left-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors p-2"
        >
          <ArrowLeft size={20} />
          <span>Back to Map</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-[#1a1a1a] border border-[#333] p-8 rounded-2xl shadow-[0_0_50px_rgba(224,18,26,0.15)] w-full max-w-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e0121a] to-[#1a3fa0]"></div>
          
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-[#e0121a]/10 rounded-full flex items-center justify-center border border-[#e0121a]/30">
              <ShieldAlert size={32} className="text-[#e0121a]" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bangers text-center text-white mb-2 tracking-wider">Admin Portal</h2>
          <p className="text-gray-400 text-center text-sm mb-8">Access restricted to authorized personnel.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  className="w-full bg-[#111] text-white border border-[#333] rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-[#e0121a] transition-colors"
                  placeholder="••••••••"
                  autoFocus
                />
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              </div>
              {error && <p className="text-[#e0121a] text-xs mt-2 font-semibold animate-pulse">{error}</p>}
            </div>
            
            <button
              type="submit"
              className="w-full bg-[#e0121a] hover:bg-red-600 text-white font-bangers text-xl py-3 rounded-lg uppercase tracking-wider transition-all transform active:scale-95 shadow-[0_4px_0_#990c12]"
            >
              Verify Identity
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
