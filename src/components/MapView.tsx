import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import type { Sighting } from '../types';
import { renderToString } from 'react-dom/server';
import { Bug } from 'lucide-react';

interface MapViewProps {
  sightings: Sighting[];
  onMapClick: (lat: number, lng: number) => void;
}

// Custom hook to handle map clicks
const MapClickHandler: React.FC<{ onMapClick: (lat: number, lng: number) => void }> = ({ onMapClick }) => {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

// Create a custom Leaflet icon using Lucide's Spider
const createSpiderIcon = () => {
  const iconHtml = renderToString(
    <div className="w-8 h-8 bg-black border-2 border-[#e0121a] rounded-full flex items-center justify-center text-[#e0121a] shadow-[0_0_10px_rgba(224,18,26,0.8)] hover:bg-[#e0121a] hover:text-white transition-colors duration-300">
      <Bug size={20} />
    </div>
  );

  return L.divIcon({
    html: iconHtml,
    className: 'custom-spider-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
};

const spiderIcon = createSpiderIcon();

export const MapView: React.FC<MapViewProps> = ({ sightings, onMapClick }) => {
  // Center of Sri Lanka
  const center: [number, number] = [7.8731, 80.7718];

  // Bounding box for Sri Lanka [SouthWest, NorthEast]
  const sriLankaBounds: L.LatLngBoundsExpression = [
    [5.8, 79.5],
    [9.9, 82.0]
  ];

  return (
    <div className="flex-1 h-[50vh] md:h-auto relative z-0 animate-in fade-in duration-1000">
      <MapContainer 
        center={center} 
        zoom={8}
        minZoom={7}
        maxBounds={sriLankaBounds}
        maxBoundsViscosity={1.0}
        className="w-full h-full"
        zoomControl={false}
        fadeAnimation={true}
        markerZoomAnimation={true}
      >
        <ZoomControl position="bottomright" />
        
        {/* CartoDB Dark Matter for a dark theme aesthetic */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          keepBuffer={8}
          updateWhenZooming={false}
          updateWhenIdle={true}
        />

        <MapClickHandler onMapClick={onMapClick} />

        {sightings.map((sighting) => (
          <Marker 
            key={sighting.id} 
            position={[sighting.lat, sighting.lng]} 
            icon={spiderIcon}
          >
            <Popup className="spidey-popup">
              <div className="p-1">
                <h3 className="font-bangers text-xl text-[#e0121a] m-0 mb-1">{sighting.city}</h3>
                <p className="text-sm m-0 mb-2 italic">"{sighting.note}"</p>
                <div className="text-xs text-gray-400">
                  By <span className="font-bold text-gray-200">{sighting.reporter}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
