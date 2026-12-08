import type { ReactNode, FormEvent } from "react";
import { Link } from "react-router-dom";

interface ProfileFormLayoutProps {
  title: string;
  subtitle?: string;
  backLinkTo: string;
  backLinkText: string;
  onSubmit: (e: FormEvent) => void;
  isLoading: boolean;
  submitText: string;
  loadingText: string;
  errorMessage?: string;
  children: ReactNode;
}

export const ProfileFormLayout = ({
  title, subtitle, backLinkTo, backLinkText, onSubmit, isLoading, submitText, loadingText, errorMessage, children,
}: ProfileFormLayoutProps) => {
  return (
    <div className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          
          <div>
            {/* RESPONSIVE TEXT APPLIED: Scales up on medium (md) and large screens */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-400">{title}</h1>
            {subtitle && <p className="mt-1 sm:mt-2 text-sm md:text-base text-slate-300">{subtitle}</p>}
          </div>

          <Link 
            to={backLinkTo} 
            className="group flex shrink-0 h-fit items-center justify-center gap-2 rounded-xl sm:rounded-xl bg-white/5 border border-white/10 p-3 sm:px-4 sm:py-2.5 text-sm md:text-base font-medium text-slate-300 hover:bg-white/10 hover:text-white transition w-fit"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 sm:w-4 sm:h-4 text-emerald-400 transition-transform group-hover:-translate-x-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
            </svg>
            <span className="hidden sm:inline">{backLinkText}</span>
          </Link>

        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          <form onSubmit={onSubmit} className="space-y-6">
            
            {errorMessage && (
              <div className="rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm md:text-base text-red-300">
                {errorMessage}
              </div>
            )}

            {children} 

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-2xl bg-emerald-500 px-4 py-4 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 text-base md:text-lg"
            >
              {isLoading ? loadingText : submitText}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};


interface ProfileFormInputProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export const ProfileFormInput = ({ label, name, type = "text", value, onChange, required = false }: ProfileFormInputProps) => (
  <div>
    <label className="mb-2 block text-sm md:text-base text-slate-200">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full rounded-2xl border border-white/10 bg-slate-900/50 px-4 py-3 outline-none text-base md:text-lg placeholder:text-slate-400 focus:border-emerald-400 transition"
    />
  </div>
);