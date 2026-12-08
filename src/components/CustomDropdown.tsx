import { useState, useRef, useEffect } from "react";

interface Option {
  value: string;
  label: string;
}

interface CustomDropdownProps {
  value: string | number;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  required?: boolean;
  // Allows us to pass different styles for Forms vs Filters
  triggerClassName?: string; 
}

export const CustomDropdown = ({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  required = false,
  triggerClassName = "w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-base md:text-lg outline-none transition focus:border-emerald-400",
}: CustomDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = options.find((opt) => opt.value === String(value))?.label || placeholder;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`${triggerClassName} cursor-pointer flex items-center justify-between ${isOpen ? "border-emerald-400" : ""}`}
      >
        <span className={!value ? "text-slate-400 truncate" : "text-white truncate"}>
          {selectedLabel}
        </span>
        
        <div className="pointer-events-none flex items-center text-emerald-400 shrink-0 ml-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={`h-5 w-5 opacity-80 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-800 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <ul className="max-h-60 overflow-y-auto p-2 no-scrollbar">
            {!required && (
              <li 
                onClick={() => { onChange(""); setIsOpen(false); }}
                className="cursor-pointer rounded-xl px-4 py-3 text-base md:text-lg text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
              >
                {placeholder}
              </li>
            )}
            {options.map((option) => (
              <li
                key={option.value}
                onClick={() => { onChange(option.value); setIsOpen(false); }}
                className={`cursor-pointer rounded-xl px-4 py-3 text-base md:text-lg transition-colors mt-1 first:mt-0 ${
                  String(value) === option.value ? "bg-emerald-500/20 text-emerald-400 font-medium" : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};