import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MapView } from './components/MapView';
import { ReportSightingModal } from './components/ReportSightingModal';
import { DUMMY_SIGHTINGS } from './data';
import type { Sighting } from './types';
import { Plus } from 'lucide-react';

function App() {
  const [sightings, setSightings] = useState<Sighting[]>(DUMMY_SIGHTINGS);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<{lat: number, lng: number} | null>(null);

  const handleMapClick = (lat: number, lng: number) => {
    setSelectedLocation({ lat, lng });
    setIsModalOpen(true);
  };

  const handleAddSighting = (reporter: string, city: string, note: string) => {
    if (!selectedLocation) return;
    
    const newSighting: Sighting = {
      id: Math.random().toString(36).substr(2, 9),
      lat: selectedLocation.lat,
      lng: selectedLocation.lng,
      city,
      note,
      reporter,
      timestamp: new Date().toISOString()
    };
    
    // Add to top of list
    setSightings([newSighting, ...sightings]);
    setIsModalOpen(false);
    setSelectedLocation(null);
  };

  const handleFabClick = () => {
    // Just open the modal. If they haven't selected a location, the modal will tell them to.
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden relative">
        <Sidebar 
          sightings={sightings} 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm} 
        />
        
        <MapView 
          sightings={sightings} 
          onMapClick={handleMapClick} 
        />
        
        {/* Floating Action Button for mobile mostly, but helpful on desktop too */}
        <button
          onClick={handleFabClick}
          className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-50 bg-[#e0121a] hover:bg-red-600 text-white p-4 rounded-full shadow-[0_0_20px_rgba(224,18,26,0.8)] transition-transform hover:scale-110 active:scale-95 group"
          title="Report Sighting"
        >
          <Plus size={32} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>

      <ReportSightingModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          if (!selectedLocation) {
            // Keep it null if they closed without doing anything
          }
        }}
        onSubmit={handleAddSighting}
        selectedLocation={selectedLocation}
      />
    </div>
  );
}

export default App;
