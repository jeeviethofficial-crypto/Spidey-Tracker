import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MapView } from './components/MapView';
import { ReportSightingModal } from './components/ReportSightingModal';
import { LoginPage } from './components/LoginPage';
import { AdminDashboard } from './components/AdminDashboard';
import { DUMMY_SIGHTINGS } from './data';
import type { Sighting } from './types';
import { Bug } from 'lucide-react';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';

function App() {
  const [sightings, setSightings] = useState<Sighting[]>(DUMMY_SIGHTINGS);
  const [searchTerm, setSearchTerm] = useState('');
  const [guestName, setGuestName] = useState<string | null>(localStorage.getItem('spideyGuestName'));
  const [guestId, setGuestId] = useState<string | null>(localStorage.getItem('spideyGuestId'));
  
  const handleGuestLogin = (name: string) => {
    localStorage.setItem('spideyGuestName', name);
    const newId = Math.random().toString(36).substr(2, 9);
    localStorage.setItem('spideyGuestId', newId);
    setGuestName(name);
    setGuestId(newId);
  };

  const handleGuestLogout = () => {
    localStorage.removeItem('spideyGuestName');
    localStorage.removeItem('spideyGuestId');
    setGuestName(null);
    setGuestId(null);
  };
  
  // App routing & admin state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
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
      timestamp: new Date().toISOString(),
      userUid: guestId || undefined
    };
    
    // Add to top of list
    setSightings([newSighting, ...sightings]);
    setIsModalOpen(false);
    setSelectedLocation(null);
  };

  const handleAddAdminPin = (sighting: Sighting) => {
    setSightings([sighting, ...sightings]);
  };

  const handleRemoveAdminPin = (id: string) => {
    setSightings(sightings.filter(s => s.id !== id));
  };

  const handleDeleteSighting = (id: string) => {
    setSightings(sightings.filter(s => s.id !== id));
  };

  const handleFabClick = () => {
    // Just open the modal. If they haven't selected a location, the modal will tell them to.
    setIsModalOpen(true);
  };



  if (!guestName && !isAdminAuthenticated) {
    return (
      <LoginPage 
        onAdminLogin={() => {
          setIsAdminAuthenticated(true);
          setShowAdminDashboard(true);
        }}
        onCitizenLogin={handleGuestLogin}
      />
    );
  }

  if (showAdminDashboard) {
    return (
      <AdminDashboard 
        onBack={() => setShowAdminDashboard(false)}
        onLogout={() => {
          setIsAdminAuthenticated(false);
          setShowAdminDashboard(false);
        }}
        sightings={sightings}
        onAddAdminPin={handleAddAdminPin}
        onRemoveAdminPin={handleRemoveAdminPin}
      />
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden p-3 bg-[#0a0a0a]">
      {/* Retro Frame */}
      <div className="relative flex-1 rounded-[16px] pixel-border-blue overflow-hidden p-1 shadow-2xl flex flex-col">
        
        {/* Floating Header */}
        <div className="absolute top-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
          <div className="pointer-events-auto">
            <Header 
              guestName={guestName} 
              onLogout={handleGuestLogout}
              onAdminClick={isAdminAuthenticated ? () => setShowAdminDashboard(true) : undefined} 
            />
          </div>
        </div>
        
        {/* Full Screen Map */}
        <div className="absolute inset-1 z-0 rounded-[12px] overflow-hidden">
          <MapView 
            sightings={sightings} 
            onMapClick={handleMapClick}
            currentUserUid={guestId || undefined}
          />
          <div className="absolute inset-0 map-grid-overlay z-[400]" />
        </div>

        {/* Floating Sidebar Toggle & Sidebar */}
        <div className="absolute top-20 left-4 bottom-24 z-40 pointer-events-none flex items-start gap-2">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="pointer-events-auto mt-2 bg-[#4a8abf] border-4 border-black p-2 rounded-lg text-white hover:bg-[#5ea8db] transition-colors shadow-lg"
          >
            {isSidebarOpen ? '✖' : '☰'} DATA
          </button>
          
          {isSidebarOpen && (
            <div className="pointer-events-auto h-full w-80 max-w-[calc(100vw-100px)] rounded-xl border-4 border-black overflow-hidden shadow-2xl bg-black/90 backdrop-blur">
              <Sidebar 
                sightings={sightings} 
                searchTerm={searchTerm} 
                onSearchChange={setSearchTerm}
                currentUserUid={guestId || undefined}
                onDeleteSighting={handleDeleteSighting}
              />
            </div>
          )}
        </div>
        
        {/* Floating Action Button */}
        <button
          onClick={handleFabClick}
          className="absolute top-20 right-4 z-50 bg-[#e0121a] border-4 border-black hover:bg-red-600 text-white p-3 rounded shadow-lg transition-transform hover:scale-110 active:scale-95 group flex items-center justify-center"
          title="Report Sighting"
        >
          <Bug size={32} className="group-hover:animate-ping" />
        </button>

        {/* Floating Footer Placeholder */}
        <div className="absolute bottom-4 left-0 right-0 z-40 pointer-events-none flex justify-between items-end px-6">
           <div className="bg-black/80 backdrop-blur border-4 border-black px-4 py-2 text-white font-pixel text-[10px] pointer-events-auto rounded">
             Powered by SYSTEM OVERRIDE
           </div>
           
           <div className="w-32 h-32 rounded-full border-4 border-[#5ea8db] bg-[#0a1929] backdrop-blur shadow-[0_0_15px_#5ea8db] flex items-center justify-center overflow-hidden relative">
             {/* Spider Web SVG */}
             <svg className="absolute inset-0 w-full h-full opacity-60 z-0" viewBox="0 0 100 100">
               <polygon points="50,10 80,20 90,50 80,80 50,90 20,80 10,50 20,20" fill="none" stroke="#5ea8db" strokeWidth="1" />
               <polygon points="50,25 70,32 75,50 70,68 50,75 30,68 25,50 30,32" fill="none" stroke="#5ea8db" strokeWidth="1" />
               <polygon points="50,40 60,45 62,50 60,55 50,60 40,55 38,50 40,45" fill="none" stroke="#5ea8db" strokeWidth="1" />
               <line x1="50" y1="50" x2="50" y2="0" stroke="#5ea8db" strokeWidth="1" />
               <line x1="50" y1="50" x2="100" y2="50" stroke="#5ea8db" strokeWidth="1" />
               <line x1="50" y1="50" x2="50" y2="100" stroke="#5ea8db" strokeWidth="1" />
               <line x1="50" y1="50" x2="0" y2="50" stroke="#5ea8db" strokeWidth="1" />
               <line x1="50" y1="50" x2="15" y2="15" stroke="#5ea8db" strokeWidth="1" />
               <line x1="50" y1="50" x2="85" y2="15" stroke="#5ea8db" strokeWidth="1" />
               <line x1="50" y1="50" x2="85" y2="85" stroke="#5ea8db" strokeWidth="1" />
               <line x1="50" y1="50" x2="15" y2="85" stroke="#5ea8db" strokeWidth="1" />
             </svg>
             
             {/* Radar Blips */}
             <div className="absolute w-1.5 h-1.5 bg-red-500 rounded-full top-[30%] left-[20%] animate-pulse z-20 shadow-[0_0_5px_red]"></div>
             <div className="absolute w-1 h-1 bg-[#5ea8db] rounded-full top-[60%] right-[30%] animate-pulse z-20 shadow-[0_0_5px_#5ea8db]" style={{ animationDelay: '0.5s' }}></div>
             <div className="absolute w-1 h-1 bg-[#5ea8db] rounded-full bottom-[20%] left-[40%] animate-pulse z-20 shadow-[0_0_5px_#5ea8db]" style={{ animationDelay: '1.2s' }}></div>
             
             <div className="radar-sweep"></div>
             <div className="absolute inset-0 border-2 border-[#5ea8db]/50 rounded-full animate-ping opacity-20"></div>
             
             <div className="text-white font-pixel text-[8px] relative z-30 mt-16 px-1 bg-black/50 rounded">RADAR</div>
           </div>
        </div>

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
        guestName={guestName}
      />
    </div>
  );
}

export default App;
