import React, { useState } from 'react';
import { X, Target } from 'lucide-react';

interface ReportSightingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reporter: string, city: string, note: string) => void;
  selectedLocation: { lat: number; lng: number } | null;
}

export const ReportSightingModal: React.FC<ReportSightingModalProps> = ({ isOpen, onClose, onSubmit, selectedLocation }) => {
  const [reporter, setReporter] = useState('');
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reporter && city && note && selectedLocation) {
      onSubmit(reporter, city, note);
      // Reset form
      setReporter('');
      setCity('');
      setNote('');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#111] border-4 border-[#e0121a] rounded-xl shadow-[10px_10px_0_rgba(224,18,26,0.3)] w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-[#e0121a] text-white px-4 py-3 flex justify-between items-center font-bangers tracking-wider text-xl">
          <h2>Report a Sighting</h2>
          <button onClick={onClose} className="hover:bg-red-700 p-1 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {!selectedLocation ? (
            <div className="bg-[#1a1a1a] p-4 rounded border border-[#333] text-center">
              <Target className="mx-auto text-[#1a3fa0] mb-2 animate-pulse" size={32} />
              <p className="text-gray-300 font-semibold">Please select a location on the map first.</p>
              <button 
                type="button" 
                onClick={onClose}
                className="mt-3 text-sm text-[#e0121a] hover:underline"
              >
                Close and select on map
              </button>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-gray-400 text-xs font-bold mb-1 uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  required
                  value={reporter}
                  onChange={(e) => setReporter(e.target.value)}
                  className="w-full bg-[#1a1a1a] text-white border border-[#333] rounded px-3 py-2 focus:outline-none focus:border-[#1a3fa0]"
                  placeholder="Peter P."
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-bold mb-1 uppercase tracking-wider">City / Area</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#1a1a1a] text-white border border-[#333] rounded px-3 py-2 focus:outline-none focus:border-[#1a3fa0]"
                  placeholder="e.g. Colombo 03"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-bold mb-1 uppercase tracking-wider">What did you see?</label>
                <textarea
                  required
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-[#1a1a1a] text-white border border-[#333] rounded px-3 py-2 focus:outline-none focus:border-[#1a3fa0] min-h-[80px]"
                  placeholder="Swinging from the street lamp..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#e0121a] hover:bg-red-600 text-white font-bangers text-xl py-3 rounded-md uppercase tracking-wider transition-all transform active:scale-95 shadow-[0_4px_0_#990c12]"
              >
                Submit Sighting
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
};
