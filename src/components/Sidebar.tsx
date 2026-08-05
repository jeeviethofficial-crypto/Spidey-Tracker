import React from 'react';
import type { Sighting } from '../types';
import { MapPin, Clock, User, Search } from 'lucide-react';

interface SidebarProps {
  sightings: Sighting[];
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ sightings, searchTerm, onSearchChange }) => {
  const filteredSightings = sightings.filter(s =>
    s.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.note.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full md:w-96 bg-[#0a0a0a] border-t md:border-t-0 md:border-r border-[#333] flex flex-col h-[50vh] md:h-[calc(100vh-80px)] z-10 relative shadow-[5px_0_15px_rgba(0,0,0,0.5)]">
      <div className="p-4 border-b border-[#333] sticky top-0 bg-[#0a0a0a]/95 backdrop-blur z-20">
        <h2 className="font-bangers text-2xl text-white tracking-wide mb-3 flex items-center justify-between">
          <span>Recent Sightings</span>
          <span className="bg-[#e0121a] text-white text-sm px-2 py-1 rounded-md font-sans">
            {filteredSightings.length}
          </span>
        </h2>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search city or note..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-[#1a1a1a] text-white border border-[#333] rounded-md py-2 pl-10 pr-3 focus:outline-none focus:border-[#1a3fa0] transition-colors"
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
              className="bg-[#111] p-4 rounded-lg border border-[#333] hover:border-[#1a3fa0] transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1 h-full bg-[#1a3fa0] transform translate-x-full group-hover:translate-x-0 transition-transform"></div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-[#e0121a] font-bold flex items-center gap-1">
                  <MapPin size={16} />
                  {sighting.city}
                </h3>
                <span className="text-gray-500 text-xs flex items-center gap-1">
                  <Clock size={12} />
                  {new Date(sighting.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                "{sighting.note}"
              </p>
              <div className="flex items-center text-gray-500 text-xs">
                <User size={12} className="mr-1" />
                Reported by {sighting.reporter}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
