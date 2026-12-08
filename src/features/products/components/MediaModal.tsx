import { useState } from "react";

interface MediaModalProps {
  urls: string[]; // Pass an array of URLs. (Pass just 1 for Chat, pass multiple for Products)
  initialIndex?: number;
  onClose: () => void;
}

export const MediaModal = ({ urls, initialIndex = 0, onClose }: MediaModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  
  if (!urls || urls.length === 0) return null;

  const currentUrl = urls[currentIndex];
  const isVideo = !!currentUrl?.match(/\.(mp4|webm|ogg|mov)$/i);
  const hasMultiple = urls.length > 1;

  const nextMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % urls.length);
  };

  const prevMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? urls.length - 1 : prev - 1));
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
      onClick={onClose} 
    >
      {/* Close Button */}
      <button 
        className="absolute top-4 right-4 md:top-6 md:right-6 z-[110] flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition backdrop-blur-md "
        onClick={onClose}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Image Counter (Only show if multiple) */}
      {hasMultiple && (
        <div className="absolute top-4 left-4 md:top-6 md:left-6 z-[110] rounded-xl bg-white/10 px-4 py-2 text-sm md:text-base font-medium text-white backdrop-blur-md">
          {currentIndex + 1} / {urls.length}
        </div>
      )}

      <div className="relative flex h-full w-full items-center justify-center max-w-6xl">
        
        {/* Previous Arrow */}
        {hasMultiple && (
          <button 
            onClick={prevMedia}
            className="absolute left-0 md:-left-12 z-[110] flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white hover:bg-emerald-500 transition backdrop-blur-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          </button>
        )}

        {/* Media Player */}
        {isVideo ? (
          <video 
            src={currentUrl}
            controls
            autoPlay
            className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl bg-black outline-none ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()} 
          />
        ) : (
          <img 
            src={currentUrl}
            alt="Media Viewer"
            className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl outline-none ring-1 ring-white/10"
            onClick={(e) => e.stopPropagation()} 
          />
        )}

        {/* Next Arrow */}
        {hasMultiple && (
          <button 
            onClick={nextMedia}
            className="absolute right-0 md:-right-12 z-[110] flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white hover:bg-emerald-500 transition backdrop-blur-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
          </button>
        )}
      </div>
    </div>
  );
};