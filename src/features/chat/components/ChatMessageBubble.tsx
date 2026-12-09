import { useState, useRef, useEffect } from "react";

interface MessageProps {
  message: any;
  isMine: boolean;
  onMediaLoad?: () => void;
  onMediaClick: (url: string) => void;
}

export const ChatMessageBubble = ({ message, isMine, onMediaLoad, onMediaClick }: MessageProps) => {
  const isImage = (path: string) => path?.match(/\.(jpg|jpeg|png|gif|webp)$/i);
  const isAudio = (path: string) => path?.match(/\.(mp3|wav|m4a|ogg|webm)$/i);
  const isVideo = (path: string) => path?.match(/\.(mp4|mov)$/i);

  // --- AUDIO PLAYER STATE ---
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      // Some browsers return Infinity for webm duration until it's fully buffered or played
      if (audioRef.current.duration === Infinity) {
        audioRef.current.currentTime = 1e101;
        audioRef.current.ontimeupdate = () => {
          audioRef.current!.ontimeupdate = null;
          audioRef.current!.currentTime = 0;
          setDuration(audioRef.current!.duration);
          if (onMediaLoad) onMediaLoad();
        };
      } else {
        setDuration(audioRef.current.duration);
        if (onMediaLoad) onMediaLoad();
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) audioRef.current.currentTime = 0;
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className={`flex w-full mb-3 ${isMine ? "justify-end" : "justify-start"}`}>
      <div
        className={`relative max-w-[90%] sm:max-w-[75%] rounded-2xl shadow-sm ${
          isMine
            ? "bg-emerald-500 text-slate-950 rounded-br-sm"
            : "bg-slate-800 text-slate-100 border border-white/5 rounded-bl-sm"
        }`}
      >
        {/* Render Attachments */}
        {message.attachment_url && (
          <div className={`${isAudio(message.attachment_url) ? "p-1" : "p-1 mb-1 bg-slate-900/30 rounded-t-2xl"}`}>
            {isImage(message.attachment_url) ? (
              // IMAGE
              <img
                src={`http://127.0.0.1:8000/storage/${message.attachment_url}`}
                alt="attachment"
                className="max-w-full max-h-72 rounded-xl object-contain cursor-pointer transition-transform hover:opacity-90"
                onLoad={onMediaLoad}
                onClick={() => onMediaClick(message.attachment_url)}
              />
            ) : isAudio(message.attachment_url) ? (
              // AUDIO PLAYER
              <div className="flex items-center gap-3 p-2 pr-4 min-w-[260px] sm:min-w-[300px]">
                
                {/* Hidden Native Audio Element */}
                <audio
                  ref={audioRef}
                  src={`http://127.0.0.1:8000/storage/${message.attachment_url}`}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={handleEnded}
                  preload="metadata"
                />

                {/* Avatar / Mic Icon Indicator */}
                <div className="relative shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isMine ? "bg-emerald-600/30" : "bg-slate-700/50"
                  }`}>
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6 opacity-80"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
                  </div>
                  {/* Subtle pulsing dot when playing */}
                  {/* {isPlaying && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-emerald-500 rounded-full animate-pulse"></span>
                  )} */}
                </div>

                <div className="flex flex-col flex-grow gap-1.5 justify-center">
                  <div className="flex items-center gap-3">
                    
                    {/* Play/Pause Button */}
                    <button
                      onClick={togglePlayPause}
                      className={`shrink-0 flex items-center justify-center transition-transform active:scale-90 ${
                        isMine ? "text-slate-900 hover:text-black" : "text-emerald-400 hover:text-emerald-300"
                      }`}
                    >
                      {isPlaying ? (
                        <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                      ) : (
                        <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8"><path d="M8 5v14l11-7z"/></svg>
                      )}
                    </button>

                    {/* Scrubber / Progress Bar */}
                    <div className="relative flex-grow flex items-center h-5 group">
                      <input
                        type="range"
                        min="0"
                        max={duration || 100}
                        value={currentTime}
                        onChange={handleSeek}
                        className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      {/* Custom Track */}
                      <div className={`w-full h-1.5 rounded-full overflow-hidden ${
                        isMine ? "bg-slate-950/20" : "bg-black/40"
                      }`}>
                        {/* Custom Fill */}
                        <div 
                          className={`h-full transition-all duration-100 ease-linear ${
                            isMine ? "bg-slate-950" : "bg-emerald-500"
                          }`}
                          style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                        ></div>
                      </div>
                      {/* Scrubber Knob (appears on hover) */}
                      <div 
                        className={`absolute w-3 h-3 rounded-full shadow-sm pointer-events-none transition-opacity ${
                          isPlaying ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        } ${isMine ? "bg-slate-950" : "bg-emerald-500"}`}
                        style={{ 
                          left: `${duration ? (currentTime / duration) * 100 : 0}%`,
                          transform: 'translateX(-50%)'
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Timestamps */}
                  <div className={`flex justify-between items-center text-[11px] font-medium px-0.5 tracking-wide ${
                    isMine ? "text-slate-800" : "text-slate-400"
                  }`}>
                    <span className="tabular-nums">{formatTime(currentTime)}</span>
                    <span className="tabular-nums">{formatTime(duration)}</span>
                  </div>
                </div>
              </div>
            ) : isVideo(message.attachment_url) ? (
              // VIDEO
              <div className="relative rounded-xl overflow-hidden bg-black">
                <video
                  src={`http://127.0.0.1:8000/storage/${message.attachment_url}`}
                  className="max-w-full max-h-72 cursor-pointer opacity-90 hover:opacity-100 transition-opacity"
                  onLoadedMetadata={onMediaLoad}
                  onClick={() => onMediaClick(message.attachment_url)}
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-black/50 p-3 rounded-full backdrop-blur-sm text-white">
                    <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8 ml-1"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                </div>
              </div>
            ) : (
              // DOCUMENT / PDF
              <a
                href={`http://127.0.0.1:8000/storage/${message.attachment_url}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 hover:bg-black/5 transition"
              >
                <div className={`p-3 rounded-xl shadow-sm ${isMine ? "bg-emerald-600/50 text-slate-900" : "bg-slate-700 text-emerald-400"}`}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="font-semibold text-sm truncate">Document Attached</span>
                  <span className={`text-xs uppercase tracking-wider ${isMine ? "text-slate-800" : "text-slate-400"}`}>
                    {message.attachment_url.split('.').pop()} • Click to view
                  </span>
                </div>
              </a>
            )}
          </div>
        )}

        {/* Render Text */}
        {message.message && (
          <div className={`px-4 py-2.5 text-[15px] leading-relaxed ${!message.attachment_url ? "pt-3" : "pt-1"}`}>
            {message.message}
          </div>
        )}
      </div>
    </div>
  );
};