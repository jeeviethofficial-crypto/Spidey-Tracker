import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import type { Sighting } from '../types';
import { renderToString } from 'react-dom/server';
import { Bug } from 'lucide-react';

interface MapViewProps {
  sightings: Sighting[];
  onMapClick: (lat: number, lng: number) => void;
  currentUserUid?: string;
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
const getSpiderIcon = (isMine: boolean) => {
  const iconHtml = renderToString(
    <div className={`w-10 h-10 bg-black/80 backdrop-blur border-[3px] rounded-full flex items-center justify-center text-[#ff2a2a] hover:bg-[#ff2a2a] hover:text-white transition-colors duration-300 ${isMine ? 'border-white animate-pulse shadow-[0_0_30px_rgba(255,255,255,1)]' : 'border-[#ff2a2a] shadow-[0_0_20px_rgba(255,42,42,1)]'}`}>
      <Bug size={24} />
    </div>
  );

  return L.divIcon({
    html: iconHtml,
    className: 'custom-spider-marker',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  });
};

export const MapView: React.FC<MapViewProps> = ({ sightings, onMapClick, currentUserUid }) => {
  // Center of Sri Lanka
  const center: [number, number] = [7.8731, 80.7718];

  // Bounding box for Sri Lanka [SouthWest, NorthEast]
  const sriLankaBounds: L.LatLngBoundsExpression = [
    [5.8, 79.5],
    [9.9, 82.0]
  ];

  return (
    <div className="w-full h-full relative z-0 animate-in fade-in duration-1000">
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
        
        {/* Custom blue style using CSS filters on a light basemap */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          className="spidey-map-tiles"
          keepBuffer={8}
          updateWhenZooming={false}
          updateWhenIdle={true}
        />

        <MapClickHandler onMapClick={onMapClick} />

        {sightings.map((sighting) => {
          const isMine = !!currentUserUid && sighting.userUid === currentUserUid;
          return (
            <Marker 
              key={sighting.id} 
              position={[sighting.lat, sighting.lng]} 
              icon={getSpiderIcon(isMine)}
              eventHandlers={{
                mouseover: (e) => e.target.openPopup(),
                mouseout: (e) => e.target.closePopup(),
              }}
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
        )})}
      </MapContainer>
    </div>
  );
};
