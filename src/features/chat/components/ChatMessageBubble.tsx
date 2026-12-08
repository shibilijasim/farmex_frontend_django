interface MessageProps {
  message: any; 
  isMine: boolean;
  onMediaLoad?: () => void; 
  onMediaClick: (url: string) => void; 
}

export const ChatMessageBubble = ({ message, isMine, onMediaLoad, onMediaClick }: MessageProps) => {
  
  const isImage = (path: string) => path?.match(/\.(jpg|jpeg|png|gif|webp)$/i);
  const isVideo = (path: string) => path?.match(/\.(mp4|webm|ogg|mov)$/i);

  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] sm:max-w-[70%] rounded-2xl p-1 shadow-md overflow-hidden ${
        isMine ? "bg-emerald-500 rounded-br-none" : "bg-slate-800 border border-white/5 rounded-bl-none"
      }`}>
        
        {/* Render Attachments */}
        {message.attachment_url && (
          <div className="mb-1 rounded-xl overflow-hidden bg-slate-900/50">
            {isImage(message.attachment_url) ? (
              <img 
                src={`http://example-app.test/storage/${message.attachment_url}`} 
                alt="attachment" 
                className="max-w-full max-h-64 object-contain cursor-pointer transition hover:opacity-80" 
                onLoad={onMediaLoad} 
                onClick={() => onMediaClick(message.attachment_url)}
              />
            ) : isVideo(message.attachment_url) ? (
              <video 
                src={`http://example-app.test/storage/${message.attachment_url}`} 
                className="max-w-full max-h-64 cursor-pointer transition hover:opacity-80" 
                onLoadedMetadata={onMediaLoad} 
                onClick={() => onMediaClick(message.attachment_url)}
              />
            ) : (
              <a 
                href={`http://example-app.test/storage/${message.attachment_url}`} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 p-3 text-sm md:text-base hover:bg-white/5 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
                <span className="underline font-medium">Download Document</span>
              </a>
            )}
          </div>
        )}

        {/* Render Text */}
        {message.message && (
          <div className={`px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base md:text-lg ${isMine ? "text-slate-950" : "text-white"}`}>
            {message.message}
          </div>
        )}
      </div>
    </div>
  );
};