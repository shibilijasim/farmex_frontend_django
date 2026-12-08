import { useState, useRef, type ChangeEvent, type FormEvent } from "react";

interface ChatInputProps {
  onSend: (text: string, file: File | null) => Promise<void>;
  isLoading?: boolean;
}

export const ChatInput = ({ onSend, isLoading }: ChatInputProps) => {
  const [messageText, setMessageText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() && !selectedFile) return;

    await onSend(messageText, selectedFile);
    
    setMessageText("");
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="p-3 sm:p-5 border-t border-white/10 bg-slate-900/40 flex flex-col gap-3">
      
      {/* File Preview Area */}
      {selectedFile && (
        <div className="relative flex items-center gap-3 rounded-xl bg-slate-800 p-3 w-fit border border-emerald-500/30">
          <div className="text-emerald-400">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M18.97 3.659a2.25 2.25 0 00-3.182 0l-10.94 10.94a3.75 3.75 0 105.304 5.303l7.693-7.693a.75.75 0 011.06 1.06l-7.693 7.693a5.25 5.25 0 11-7.424-7.424l10.939-10.94a3.75 3.75 0 115.303 5.304L9.097 18.835l-.008.008-.007.007-.002.002-.003.002A2.25 2.25 0 015.91 15.66l7.81-7.81a.75.75 0 011.061 1.06l-7.81 7.81a.75.75 0 001.054 1.068L18.97 6.84a2.25 2.25 0 000-3.182z" clipRule="evenodd" /></svg>
          </div>
          <div className="text-sm md:text-base truncate max-w-[200px] text-slate-200">
            {selectedFile.name}
          </div>
          <button 
            type="button" 
            onClick={() => setSelectedFile(null)}
            className="rounded-full bg-red-500/20 p-1 text-red-400 hover:bg-red-500 hover:text-white transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      )}

      {/* The actual chat form */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 sm:gap-3">
        {/* Hidden File Input */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="image/*,video/*,.pdf,.doc,.docx"
        />
        
        {/* 1. Text Input */}
        <input
          type="text"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Ask about this product..."
          className="flex-grow w-full rounded-xl bg-slate-900/50 border border-white/10 px-3 py-2 sm:px-4 sm:py-3 outline-none focus:border-emerald-500 text-sm sm:text-base md:text-lg"
        />

        {/* 2. Attachment Paperclip Button */}
        <button 
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="shrink-0 p-3 rounded-xl bg-slate-800 text-slate-400 hover:text-emerald-400 hover:bg-slate-700 transition border border-white/5"
          title="Attach a file"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 sm:w-6 sm:h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" /></svg>
        </button>
        
        {/* 3. Send Button */}
        <button 
          type="submit" 
          disabled={isLoading || (!messageText.trim() && !selectedFile)}
          className="shrink-0 rounded-xl bg-emerald-500 px-4 py-2 sm:px-6 sm:py-3 text-base md:text-lg font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "..." : "Send"}
        </button>
      </form>
    </div>
  );
};