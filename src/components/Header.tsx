import { Bug } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-black/90 border-b-4 border-[#e0121a] p-4 flex flex-col md:flex-row items-center justify-between sticky top-0 z-50 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="bg-[#e0121a] p-2 rounded-full shadow-[0_0_15px_rgba(224,18,26,0.5)]">
          <Bug size={32} className="text-white" />
        </div>
        <div>
          <h1 className="font-bangers text-4xl text-white tracking-wider m-0 uppercase drop-shadow-md">
            Spidey Tracker
          </h1>
          <p className="text-[#1a3fa0] font-semibold text-sm uppercase tracking-widest mt-[-4px]">
            Sri Lanka's Neighborhood Watch
          </p>
        </div>
      </div>
      <div className="mt-4 md:mt-0 px-4 py-2 bg-[#1a1a1a] rounded border border-[#333] text-gray-300 font-mono text-sm hidden md:block">
        STATUS: <span className="text-[#e0121a] font-bold animate-pulse">ACTIVE</span>
      </div>
    </header>
  );
};
