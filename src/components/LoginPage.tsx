import React, { useState } from 'react';
import { LogIn, Shield, Bug } from 'lucide-react';


interface LoginPageProps {
  onAdminLogin: (name: string) => void;
  onCitizenLogin: (name: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onAdminLogin, onCitizenLogin }) => {
  const [adminName, setAdminName] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  const [citizenName, setCitizenName] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleCitizenLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!citizenName.trim()) {
      setLoginError('Please enter your name.');
      return;
    }
    
    setLoginError('');
    onCitizenLogin(citizenName.trim());
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminName.trim()) {
      setAdminError('Please enter admin username.');
      return;
    }
    if (adminPassword === 'spiderman2024') {
      onAdminLogin(adminName.trim());
    } else {
      setAdminError('Access Denied. Incorrect Override Code.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 flex items-center justify-center p-4 sm:p-8">
      {/* Comic Book Halftone Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2px)',
        backgroundSize: '16px 16px'
      }} />

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 z-10">
        
        {/* Citizen Access Card */}
        <div className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8 border-4 border-black transform transition-transform hover:-translate-y-1">
          <div className="flex justify-center mb-6">
            <div className="bg-[#e0121a] p-4 rounded-full border-4 border-black">
              <Bug size={48} className="text-white" />
            </div>
          </div>
          <h1 className="font-bangers text-5xl text-center text-black tracking-wider mb-2 uppercase">
            Spidey Tracker
          </h1>
          <p className="text-center font-bold text-gray-600 mb-8 uppercase tracking-widest text-sm">
            Brand New Day Protocol
          </p>
          
          <form onSubmit={handleCitizenLogin} className="space-y-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2 uppercase tracking-wider">
                Enter Your Name
              </label>
              <input
                type="text"
                value={citizenName}
                onChange={(e) => {
                  setCitizenName(e.target.value);
                  setLoginError('');
                }}
                className="w-full bg-gray-50 text-black border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600 transition-colors"
                placeholder="e.g. Peter Parker"
              />
            </div>
            
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl border-4 border-black transition-colors"
            >
              <LogIn size={24} />
              <span className="text-lg">Citizen Login</span>
            </button>
            
            {loginError && (
              <p className="text-red-500 text-sm font-bold text-center mt-4 bg-red-500/10 py-2 rounded">
                {loginError}
              </p>
            )}
          </form>

          <p className="text-center text-sm text-gray-500 mt-6 font-medium">
            Join the neighborhood watch. Report sightings safely.
          </p>
        </div>

        {/* Admin Access Card */}
        <div className="bg-black/95 backdrop-blur rounded-2xl shadow-2xl p-8 border-4 border-[#e0121a] transform transition-transform hover:-translate-y-1 flex flex-col justify-center">
          <div className="flex justify-center mb-6">
            <Shield size={48} className="text-[#e0121a]" />
          </div>
          <h2 className="font-bangers text-4xl text-center text-white tracking-wider mb-8 uppercase">
            System Admin
          </h2>
          
          <form onSubmit={handleAdminSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-400 text-sm font-bold mb-2 uppercase tracking-wider">
                Admin Username
              </label>
              <input
                type="text"
                value={adminName}
                onChange={(e) => {
                  setAdminName(e.target.value);
                  setAdminError('');
                }}
                className="w-full bg-[#111] text-white font-mono border-2 border-[#333] rounded-lg px-4 py-3 focus:outline-none focus:border-[#e0121a] transition-colors"
                placeholder="e.g. Jeev"
              />
            </div>
            
            <div>
              <label className="block text-gray-400 text-sm font-bold mb-2 uppercase tracking-wider">
                Override Code
              </label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => {
                  setAdminPassword(e.target.value);
                  setAdminError('');
                }}
                className="w-full bg-[#111] text-white font-mono border-2 border-[#333] rounded-lg px-4 py-3 focus:outline-none focus:border-[#e0121a] transition-colors"
                placeholder="••••••••••••"
              />
            </div>
            
            {adminError && (
              <p className="text-red-500 text-sm font-bold text-center bg-red-500/10 py-2 rounded">
                {adminError}
              </p>
            )}

            <button 
              type="submit"
              className="w-full bg-[#e0121a] hover:bg-red-600 text-white font-bold py-4 px-6 rounded-xl border-4 border-black transition-colors"
            >
              Initialize Override
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
