import { Link } from "react-router-dom";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badgeText?: string; // Optional!
  backLinkTo: string;
  backLinkText: string;
}

export const PageHeader = ({
  title,
  subtitle,
  badgeText,
  backLinkTo,
  backLinkText,
}: PageHeaderProps) => {
  return (
    <div className="flex items-start justify-between gap-4 mb-8 w-full">
      
      <div>
        {badgeText && (
          <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] text-emerald-300">
            {badgeText}
          </p>
        )}
        <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-emerald-400">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base md:text-lg text-slate-400 mt-1 sm:mt-2">
            {subtitle}
          </p>
        )}
      </div>

      <Link 
        to={backLinkTo} 
        className="group flex shrink-0 h-fit items-center justify-center gap-2 rounded-xl sm:rounded-xl bg-white/5 border border-white/10 p-3 sm:px-4 sm:py-2.5 text-sm md:text-base font-medium text-slate-300 hover:bg-white/10 hover:text-white transition w-fit"
        aria-label={backLinkText}
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth={2.5} 
          stroke="currentColor" 
          className="w-5 h-5 sm:w-4 sm:h-4 text-emerald-400 transition-transform group-hover:-translate-x-1"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
        </svg>
        <span className="hidden sm:inline">{backLinkText}</span>
      </Link>

    </div>
  );
};