import { useState, type ReactNode } from "react";
import { CustomDropdown } from "@/components/CustomDropdown"; 

export interface FilterOptions {
  minPrice: string;
  maxPrice: string;
  sort: string;
  category: string;
  lat?: string;
  lng?: string;
}

interface ProductFilterProps {
  onApplyFilter: (filters: FilterOptions) => void;
  isLoading?: boolean;
  children?: ReactNode; 
}

// Ensure you have your categories defined here or imported
const CATEGORY_OPTIONS = [
  { value: "Vegetables", label: "Vegetables" },
  { value: "Fruits", label: "Fruits" },
  { value: "Dairy", label: "Dairy" },
  { value: "Grains", label: "Grains" },
  { value: "Spices", label: "Spices" },
];

export const ProductFilter = ({ onApplyFilter, isLoading, children }: ProductFilterProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // --- FILTER STATES ---
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [activeTab, setActiveTab] = useState("latest"); 
  const [category, setCategory] = useState("");
  
  const [isFetchingGps, setIsFetchingGps] = useState(false);
  const [gpsError, setGpsError] = useState("");

  const activeFiltersCount = [
    minPrice, 
    maxPrice, 
    category, 
    activeTab !== "latest" ? activeTab : ""
  ].filter(Boolean).length;

  const handleTabClick = (tabValue: string) => {
    setActiveTab(tabValue);
    setGpsError("");

    if (tabValue === "nearest") {
      if (!navigator.geolocation) {
        setGpsError("Geolocation is not supported by your browser.");
        return;
      }
      setIsFetchingGps(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setIsFetchingGps(false);
          onApplyFilter({
            minPrice,
            maxPrice,
            category, 
            sort: "nearest",
            lat: position.coords.latitude.toString(),
            lng: position.coords.longitude.toString(),
          });
        },
        () => {
          setIsFetchingGps(false);
          setGpsError("Please allow location access to find nearest products.");
          setActiveTab("latest"); 
        }
      );
    } else {
      onApplyFilter({ minPrice, maxPrice, category, sort: tabValue });
    }
  };

  const handleApplyFilters = () => {
    if (activeTab === "nearest") {
      handleTabClick("nearest"); 
    } else {
      onApplyFilter({ minPrice, maxPrice, category, sort: activeTab });
    }
    setIsOpen(false); 
  };

  const handleClear = () => {
    setMinPrice("");
    setMaxPrice("");
    setCategory("");
    setActiveTab("latest");
    setGpsError("");
    onApplyFilter({ minPrice: "", maxPrice: "", category: "", sort: "latest" });
  };

  return (
    <div className="w-full">
      
      {/* --- TOP ROW: SEARCH BAR & TOGGLE BUTTON --- */}
      <div className="flex flex-row gap-3 items-center mb-4">
        
        {/* 1. The Search Bar takes up the remaining space */}
        <div className="flex-1">
          {children} 
        </div>

        {/* 2. The Filter Icon Button sits right next to it */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`group flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 sm:px-5 sm:py-3.5 text-sm font-medium transition-all duration-300 shrink-0 ${
            isOpen || activeFiltersCount > 0
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
              : "border-white/10 bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
          </svg>
          <span className="hidden sm:inline">Filters</span>
          {activeFiltersCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-slate-900">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* --- COLLAPSIBLE FILTER PANEL --- */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[800px] opacity-100 mb-8" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between flex-wrap">
            
            {/* Sorting Tabs */}
            <div className="flex-1 min-w-[250px]">
              <label className="text-xs font-semibold text-slate-400 mb-3 block uppercase tracking-wider">Sort By</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "latest", label: "Latest" },
                  { id: "low-high", label: "Price: Low to High" },
                  { id: "high-low", label: "Price: High to Low" },
                  { id: "nearest", label: "📍 Nearest to Me" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    disabled={isFetchingGps || isLoading}
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-emerald-500 text-slate-900 shadow-lg shadow-emerald-500/20"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                    }`}
                  >
                    {activeTab === tab.id && isFetchingGps ? "Locating..." : tab.label}
                  </button>
                ))}
              </div>
              {gpsError && <p className="mt-2 text-xs text-red-400">{gpsError}</p>}
            </div>

            {/* --- Custom Category Dropdown --- */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-400 mb-3 block uppercase tracking-wider">Category</label>
              <CustomDropdown 
                value={category}
                onChange={(val) => setCategory(val)}
                options={CATEGORY_OPTIONS}
                placeholder="All Categories"
                triggerClassName="w-full sm:w-48 rounded-xl border border-white/10 bg-slate-800/50 p-2.5 text-sm text-white outline-none transition hover:bg-slate-800"
              />
            </div>

            {/* Price Range */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-400 mb-3 block uppercase tracking-wider">Price Range (₹)</label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <input type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min" className="w-24 rounded-xl border border-white/10 bg-slate-800/50 p-2.5 text-sm text-white outline-none focus:border-emerald-500 transition" />
                  <span className="text-slate-500">-</span>
                  <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max" className="w-24 rounded-xl border border-white/10 bg-slate-800/50 p-2.5 text-sm text-white outline-none focus:border-emerald-500 transition" />
                </div>
                
                <div className="flex gap-2 mt-2 sm:mt-0">
                  <button onClick={handleApplyFilters} disabled={isLoading} className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-medium text-slate-900 transition hover:bg-emerald-400 disabled:opacity-50">Apply</button>
                  {activeFiltersCount > 0 && (
                    <button onClick={handleClear} className="rounded-xl border border-white/10 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-700 hover:text-white">Clear</button>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};