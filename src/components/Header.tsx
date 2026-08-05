import { Bug, LogIn, LogOut } from 'lucide-react';
import type { User } from 'firebase/auth';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';

interface HeaderProps {
  guestName?: string | null;
  onLogout?: () => void;
  onAdminClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ guestName, onLogout, onAdminClick }) => {

  const handleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Failed to sign in", error);
    }
  };

  return (
    <header className="bg-black border-4 border-[#1a3fa0] shadow-[0_0_15px_#1a3fa0] px-6 py-2 flex items-center justify-between z-10 w-[600px] max-w-[90vw] rounded-full mx-auto">
      <div className="flex items-center gap-2">
        <Bug size={24} className="text-[#e0121a]" />
        <h1 className="text-xl md:text-2xl font-pixel text-white tracking-widest pixel-text-shadow mt-1">
          <span className="text-white">SPIDEY</span><span className="text-[#e0121a]">TRACKER</span>
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        {onAdminClick && (
          <button 
            onClick={onAdminClick}
            className="p-2 bg-red-900/40 hover:bg-red-900/80 rounded border-2 border-red-500/50 text-red-200 font-pixel text-[10px] hidden md:block transition-colors"
            title="Admin Panel"
          >
            SYS
          </button>
        )}
        <div className="px-3 py-1 bg-[#1a1a1a] rounded border-2 border-[#333] text-gray-300 font-pixel text-[10px] hidden md:block">
          SYS: <span className="text-[#e0121a] animate-pulse">ON</span>
        </div>
        
        {guestName ? (
          <div className="flex items-center gap-3">
            <span className="text-sm font-pixel text-[10px] hidden md:block max-w-[100px] truncate" title={guestName}>
              {guestName.toUpperCase()}
            </span>
            <button 
              onClick={onLogout}
              className="p-2 bg-[#222] border-2 border-[#333] hover:bg-[#333] hover:text-[#e0121a] rounded-full transition-colors"
              title="Sign Out"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button 
            onClick={handleSignIn}
            className="flex items-center gap-2 bg-[#1a3fa0] hover:bg-[#5ea8db] text-white px-3 py-1.5 rounded border-2 border-black font-pixel text-[10px] transition-colors"
          >
            <LogIn size={14} />
            <span className="hidden md:inline">LOGIN</span>
          </button>
        )}
      </div>
    </header>
  );
};
