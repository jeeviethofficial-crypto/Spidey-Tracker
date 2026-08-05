import React, { useState } from 'react';
import { ArrowLeft, MapPin, Users, Activity, Trash2, Plus, LogOut } from 'lucide-react';
import type { Sighting, VisitorLog } from '../types';
import { LocationSearch } from './LocationSearch';

// Removed DUMMY_LOGS

interface AdminDashboardProps {
  adminName: string;
  onBack: () => void;
  onLogout: () => void;
  sightings: Sighting[];
  onAddAdminPin: (sighting: Sighting) => void;
  onRemoveAdminPin: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ adminName, onBack, onLogout, sightings, onAddAdminPin, onRemoveAdminPin }) => {
  const adminPins = sightings.filter(s => s.isAdminPin);
  const userSightings = sightings.filter(s => !s.isAdminPin);
  const [showAddPin, setShowAddPin] = useState(false);
  const [newPinLoc, setNewPinLoc] = useState<{lat: number, lng: number, city: string} | null>(null);
  const [newPinNote, setNewPinNote] = useState('');

  const handleLocationSelect = (lat: number, lng: number, displayName: string) => {
    // take the short city name
    const shortCity = displayName.split(',').slice(0, 2).join(',').trim();
    setNewPinLoc({ lat, lng, city: shortCity });
  };

  const handleAddSubmit = () => {
    if (newPinLoc && newPinNote) {
      onAddAdminPin({
        id: 'admin-' + Math.random().toString(36).substr(2, 9),
        lat: newPinLoc.lat,
        lng: newPinLoc.lng,
        city: newPinLoc.city,
        note: newPinNote,
        reporter: adminName,
        timestamp: new Date().toISOString(),
        isAdminPin: true
      });
      setShowAddPin(false);
      setNewPinLoc(null);
      setNewPinNote('');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#111] overflow-hidden animate-in fade-in">
      {/* Header */}
      <header className="bg-[#1a1a1a] border-b border-[#333] px-6 py-4 flex items-center justify-between shadow-md z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 bg-[#222] hover:bg-[#333] text-gray-300 rounded-full transition-colors"
            title="Exit Admin"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bangers text-[#e0121a] tracking-widest">COMMAND CENTER</h1>
            <p className="text-xs text-gray-500 font-mono">System Administrator Access</p>
          </div>
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="bg-[#222] px-4 py-2 rounded border border-[#333] flex items-center gap-3">
            <Activity size={18} className="text-green-500 animate-pulse" />
            <div>
              <p className="text-xs text-gray-400">Live Users</p>
              <p className="text-white font-bold text-sm">4 Active</p>
            </div>
          </div>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-[#e0121a]/20 hover:bg-[#e0121a]/40 text-[#e0121a] rounded border border-[#e0121a]/50 transition-colors font-bold text-sm"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Logs */}
        <div className="flex-1 space-y-6">
          <div className="bg-[#1a1a1a] border border-[#333] rounded-xl overflow-hidden shadow-lg">
            <div className="bg-[#222] px-5 py-4 border-b border-[#333] flex items-center gap-2">
              <Users size={20} className="text-[#1a3fa0]" />
              <h2 className="text-lg font-bold text-white tracking-wide">User Sightings</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#111] text-gray-400 text-xs uppercase tracking-wider">
                    <th className="px-5 py-3 font-semibold">Reporter</th>
                    <th className="px-5 py-3 font-semibold">Location</th>
                    <th className="px-5 py-3 font-semibold">Note</th>
                    <th className="px-5 py-3 font-semibold text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#333]">
                  {userSightings.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-5 py-8 text-center text-gray-500">
                        No user sightings reported yet.
                      </td>
                    </tr>
                  ) : (
                    userSightings.map(sighting => (
                      <tr key={sighting.id} className="hover:bg-[#222] transition-colors">
                        <td className="px-5 py-4">
                          <span className={`font-medium ${sighting.reporter === 'Anonymous' ? 'text-gray-500 italic' : 'text-gray-200'}`}>
                            {sighting.reporter}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-gray-300 text-sm">{sighting.city}</td>
                        <td className="px-5 py-4">
                          <span className="text-gray-400 text-sm max-w-[200px] truncate block">
                            {sighting.note}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right text-gray-500 text-sm">
                          {new Date(sighting.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Admin Pins */}
        <div className="w-full lg:w-96 space-y-6">
          <div className="bg-[#1a1a1a] border border-[#333] rounded-xl overflow-hidden shadow-lg">
            <div className="bg-[#222] px-5 py-4 border-b border-[#333] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin size={20} className="text-[#e0121a]" />
                <h2 className="text-lg font-bold text-white tracking-wide">Persistent Pins</h2>
              </div>
              <button 
                onClick={() => setShowAddPin(!showAddPin)}
                className="bg-[#e0121a] hover:bg-red-600 text-white p-1.5 rounded transition-colors"
                title="Add New Admin Pin"
              >
                <Plus size={18} />
              </button>
            </div>

            {showAddPin && (
              <div className="p-5 border-b border-[#333] bg-[#111]">
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-xs font-bold mb-1 uppercase">1. Search Location</label>
                    <LocationSearch 
                      onLocationSelect={handleLocationSelect} 
                      containerClassName="relative z-50 w-full" 
                    />
                  </div>
                  
                  {newPinLoc && (
                    <div className="bg-[#222] p-3 rounded border border-[#e0121a]/30 text-sm">
                      <span className="text-gray-400">Selected:</span> <span className="text-white font-bold">{newPinLoc.city}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-gray-400 text-xs font-bold mb-1 uppercase">2. Pin Note</label>
                    <input
                      type="text"
                      required
                      value={newPinNote}
                      onChange={(e) => setNewPinNote(e.target.value)}
                      className="w-full bg-[#1a1a1a] text-white border border-[#333] rounded px-3 py-2 focus:outline-none focus:border-[#e0121a]"
                      placeholder="e.g., HQ Base"
                    />
                  </div>
                  
                  <button
                    type="button"
                    onClick={handleAddSubmit}
                    disabled={!newPinLoc || !newPinNote}
                    className="w-full bg-[#1a3fa0] hover:bg-blue-600 disabled:opacity-50 disabled:hover:bg-[#1a3fa0] text-white font-bold py-2 rounded transition-colors"
                  >
                    Deploy Permanent Pin
                  </button>
                </div>
              </div>
            )}

            <div className="p-0">
              {adminPins.length === 0 ? (
                <p className="p-5 text-gray-500 text-sm text-center">No persistent pins deployed.</p>
              ) : (
                <ul className="divide-y divide-[#333]">
                  {adminPins.map(pin => (
                    <li key={pin.id} className="p-4 flex items-center justify-between hover:bg-[#222] transition-colors group">
                      <div>
                        <p className="text-white font-bold text-sm">{pin.city}</p>
                        <p className="text-gray-400 text-xs truncate max-w-[200px]">{pin.note}</p>
                      </div>
                      <button 
                        onClick={() => onRemoveAdminPin(pin.id)}
                        className="text-gray-600 hover:text-[#e0121a] p-2 transition-colors opacity-0 group-hover:opacity-100"
                        title="Remove Pin"
                      >
                        <Trash2 size={18} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
