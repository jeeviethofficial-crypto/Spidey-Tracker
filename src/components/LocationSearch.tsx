import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';

interface SearchResult {
  place_id: number;
  lat: string;
  lon: string;
  display_name: string;
}

interface LocationSearchProps {
  onLocationSelect: (lat: number, lng: number, displayName: string) => void;
  containerClassName?: string;
}

export const LocationSearch: React.FC<LocationSearchProps> = ({ onLocationSelect, containerClassName }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setIsOpen(true);
    try {
      // Limit search to Sri Lanka using countrycodes=lk, per the map bounds.
      // But maybe they want to search anywhere? The MapView has bounds for Sri Lanka.
      // Let's add countrycodes=lk to stay within bounds, or just a general search.
      // The previous code had Sri Lanka bounds, but Spider-Man is global. Let's keep it global or just use the bounds.
      // I'll leave country codes out, but prioritize the map's area if possible.
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelect = (result: SearchResult) => {
    setQuery('');
    setIsOpen(false);
    onLocationSelect(parseFloat(result.lat), parseFloat(result.lon), result.display_name);
  };

  return (
    <div ref={wrapperRef} className={containerClassName || "absolute top-4 left-1/2 -translate-x-1/2 md:left-4 md:translate-x-0 z-[1000] w-[90%] md:w-80"}>
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search location for sighting..."
          className="w-full bg-[#111]/90 backdrop-blur-md text-white border-2 border-[#e0121a] rounded-full pl-11 pr-4 py-3 focus:outline-none focus:border-[#1a3fa0] shadow-[0_0_15px_rgba(224,18,26,0.3)] transition-colors placeholder-gray-400 font-medium"
        />
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e0121a]">
          {isSearching ? <Loader2 size={20} className="animate-spin" /> : <Search size={20} />}
        </div>
      </form>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#111]/95 backdrop-blur-md border border-[#333] rounded-xl overflow-hidden shadow-2xl max-h-60 overflow-y-auto">
          {results.map((result) => (
            <button
              key={result.place_id}
              onClick={() => handleSelect(result)}
              className="w-full text-left px-4 py-3 border-b border-[#222] hover:bg-[#e0121a]/20 transition-colors flex items-start gap-3 group last:border-0"
            >
              <MapPin size={18} className="text-[#1a3fa0] group-hover:text-[#e0121a] shrink-0 mt-0.5 transition-colors" />
              <span className="text-sm text-gray-200 line-clamp-2">{result.display_name}</span>
            </button>
          ))}
        </div>
      )}
      
      {isOpen && !isSearching && query && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#111]/95 backdrop-blur-md border border-[#333] rounded-xl overflow-hidden shadow-2xl p-4 text-center">
          <p className="text-gray-400 text-sm">No locations found.</p>
        </div>
      )}
    </div>
  );
};
