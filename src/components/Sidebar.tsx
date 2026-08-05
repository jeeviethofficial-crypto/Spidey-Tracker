import React from 'react';
import type { Sighting } from '../types';
import { MapPin, Clock, User, Search, Trash2 } from 'lucide-react';

interface SidebarProps {
  sightings: Sighting[];
  searchTerm: string;
  onSearchChange: (term: string) => void;
  currentUserUid?: string;
  onDeleteSighting?: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ sightings, searchTerm, onSearchChange, currentUserUid, onDeleteSighting }) => {
  const filteredSightings = sightings.filter(s =>
    s.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.note.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col bg-black/90">
      <div className="p-3 border-b-4 border-[#333] sticky top-0 bg-black/95 z-20">
        <h2 className="font-pixel text-[12px] text-white mb-3 flex items-center justify-between">
          <span>Recent Sightings</span>
          <span className="bg-[#e0121a] text-white text-sm px-2 py-1 rounded-md font-sans">
            {filteredSightings.length}
          </span>
        </h2>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-[#111] text-white border-2 border-[#333] font-pixel text-[8px] rounded-none py-2 pl-10 pr-3 focus:outline-none focus:border-[#5ea8db]"
            />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredSightings.length === 0 ? (
          <div className="text-center text-gray-500 mt-10 italic">
            No sightings found for "{searchTerm}"
          </div>
        ) : (
          filteredSightings.map((sighting) => (
            <div
              key={sighting.id}
              className="bg-black p-3 border-2 border-[#333] hover:border-[#5ea8db] group relative"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-[#e0121a] font-pixel text-[10px] flex items-center gap-1">
                  <MapPin size={12} />
                  {sighting.city}
                </h3>
                <span className="text-gray-500 font-pixel text-[8px] flex items-center gap-1">
                  <Clock size={10} />
                  {new Date(sighting.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-gray-300 text-xs mb-2 font-mono">
                "{sighting.note}"
              </p>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center text-gray-500 text-xs">
                  <User size={12} className="mr-1" />
                  Reported by {sighting.reporter}
                </div>
                {currentUserUid && sighting.userUid === currentUserUid && onDeleteSighting && (
                  <button 
                    onClick={() => onDeleteSighting(sighting.id)}
                    className="text-gray-500 hover:text-[#e0121a] transition-colors p-1 rounded hover:bg-[#e0121a]/10"
                    title="Delete your pin"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
