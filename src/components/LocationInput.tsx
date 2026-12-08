import { useState, useEffect, useRef } from "react";

interface LocationInputProps {
  value: string;
  onChange: (newLocation: string, lat: string, lng: string) => void;
}

interface Suggestion {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

export const LocationInput = ({ value, onChange }: LocationInputProps) => {
  const [isFetchingGps, setIsFetchingGps] = useState(false);
  const [error, setError] = useState("");
  
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isFetchingSuggestions, setIsFetchingSuggestions] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!value || value.length < 3 || !showDropdown) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsFetchingSuggestions(true);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(value)}&limit=5&countrycodes=in`
        );
        const data = await response.json();
        setSuggestions(data);
      } catch (err) {
        console.error("Failed to fetch suggestions");
      } finally {
        setIsFetchingSuggestions(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [value, showDropdown]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Send empty lat/lng if user is typing manually
    onChange(e.target.value, "", "");
    setShowDropdown(true); 
    setError("");
  };

  // Accepts the full suggestion object to get lat/lon
  const handleSelectSuggestion = (suggestion: Suggestion) => {
    const parts = suggestion.display_name.split(",").map(part => part.trim());
    
    let cleanName = suggestion.display_name;
    
    if (parts.length >= 3) {
      const localArea = parts[0];
      const state = parts[parts.length - 3] || parts[parts.length - 2]; 
      cleanName = `${localArea}, ${state}`;
    }

    // Pass the name AND the coordinates to the parent!
    onChange(cleanName, suggestion.lat, suggestion.lon);
    setShowDropdown(false); 
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setIsFetchingGps(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        // Convert coordinates to strings
        const latStr = latitude.toString();
        const lonStr = longitude.toString();

        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await response.json();
          const address = data.address || {};
          
          const localArea = address.city || address.town || address.village || address.suburb || "";
          const district = address.county || address.district || "";
          const state = address.state || "";
          
          const locationParts = [localArea, district, state].filter(Boolean);
          const locationString = locationParts.length > 0 
            ? locationParts.join(", ") 
            : `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;

          // Pass the name AND the coordinates!
          onChange(locationString, latStr, lonStr);
          setShowDropdown(false); 
        } catch (err) {
          onChange(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`, latStr, lonStr);
        } finally {
          setIsFetchingGps(false);
        }
      },
      () => {
        setIsFetchingGps(false);
        setError("Could not get your location. Please type it manually.");
      }
    );
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="relative" ref={dropdownRef}>
        <label className="mb-2 block text-sm md:text-base text-slate-200">Location</label>
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={() => { if (value.length >= 3) setShowDropdown(true); }}
          placeholder="Search city/town in India..."
          className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base md:text-lg text-white outline-none placeholder:text-slate-400 focus:border-emerald-400 transition"
        />

        {showDropdown && (suggestions.length > 0 || isFetchingSuggestions) && (
          <ul className="absolute z-50 mt-2 w-full max-h-60 overflow-y-auto rounded-xl border border-white/10 bg-slate-800 shadow-2xl backdrop-blur-xl custom-scrollbar">
            {isFetchingSuggestions ? (
              <li className="px-4 py-3 text-sm text-slate-400 italic">Searching India...</li>
            ) : (
              suggestions.map((suggestion) => (
                <li
                  key={suggestion.place_id}
                  // Pass the whole suggestion object, not just the text
                  onClick={() => handleSelectSuggestion(suggestion)}
                  className="cursor-pointer border-b border-white/5 px-4 py-3 text-sm text-slate-300 transition hover:bg-emerald-500/20 hover:text-white last:border-0 truncate"
                >
                  {suggestion.display_name}
                </li>
              ))
            )}
          </ul>
        )}
      </div>
      
      {error && <p className="text-xs text-red-400 px-2">{error}</p>}
      
      <button 
        type="button" 
        onClick={handleGetLocation}
        disabled={isFetchingGps}
        className="self-end text-sm md:text-base font-medium text-emerald-400 hover:text-emerald-300 transition flex items-center gap-1 disabled:opacity-50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
        </svg>
        {isFetchingGps ? "Getting location..." : "Auto-fetch my location"}
      </button>
    </div>
  );
};