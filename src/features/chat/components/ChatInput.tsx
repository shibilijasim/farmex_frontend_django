import { useState, useRef, ChangeEvent } from "react";

interface ChatInputProps {
  onSend: (text: string, files: File[]) => Promise<void>;
  isLoading?: boolean;
}

export const ChatInput = ({ onSend, isLoading }: ChatInputProps) => {
  const [messageText, setMessageText] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Voice States
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  // --- MULTIPLE FILE HANDLER ---
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...newFiles].slice(0, 10)); // Limit to 10
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // --- VOICE RECORDER ---
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      audioChunks.current = [];

      mediaRecorder.current.ondataavailable = (e) => audioChunks.current.push(e.data);
      mediaRecorder.current.onstop = async () => {
        const audioBlob = new Blob(audioChunks.current, { type: "audio/webm" });
        const audioFile = new File([audioBlob], `vn_${Date.now()}.webm`, { type: "audio/webm" });
        
        await onSend("", [audioFile]); // Send the voice note as an array of 1
        stream.getTracks().forEach(t => t.stop());
      };

      mediaRecorder.current.start();
      setIsRecording(true);
      setTimer(0);
      timerInterval.current = setInterval(() => setTimer(prev => prev + 1), 1000);
    } catch (err) {
      alert("Mic access denied. Secure connection (HTTPS or localhost) required.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
      mediaRecorder.current.stop();
      setIsRecording(false);
      if (timerInterval.current) clearInterval(timerInterval.current);
    }
  };

  const cancelRecording = () => {
    if (mediaRecorder.current) {
      mediaRecorder.current.onstop = null; 
      mediaRecorder.current.stop();
      mediaRecorder.current.stream.getTracks().forEach(t => t.stop());
    }
    setIsRecording(false);
    if (timerInterval.current) clearInterval(timerInterval.current);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const handleSubmit = async () => {
    if (!messageText.trim() && selectedFiles.length === 0) return;
    await onSend(messageText, selectedFiles);
    setMessageText("");
    setSelectedFiles([]);
  };

  const hasContent = messageText.trim().length > 0 || selectedFiles.length > 0;

  return (
    <div className="p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md border-t border-white/10 flex flex-col gap-2">
      
      {/* 1. FILE PREVIEWS (Handles Images & PDFs) */}
      {selectedFiles.length > 0 && !isRecording && (
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar pl-2">
          {selectedFiles.map((file, i) => {
            const isImage = file.type.startsWith("image/");
            return (
              <div key={i} className="relative shrink-0 w-16 h-16 rounded-xl bg-slate-800 border border-emerald-500/30 overflow-hidden flex items-center justify-center">
                {isImage ? (
                  <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover opacity-80" />
                ) : (
                  <div className="text-[10px] font-bold uppercase text-emerald-400 break-all p-1 text-center">
                    {file.name.slice(-4)}
                  </div>
                )}
                <button onClick={() => removeFile(i)} className="absolute -top-1 -right-1 bg-red-500 rounded-full text-white p-1 hover:scale-110 transition">
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. THE MAIN INPUT */}
      <div className="flex items-end gap-2 w-full">
        
        <div className="flex-grow flex items-end bg-slate-900 border border-white/10 rounded-3xl min-h-[50px] overflow-hidden px-2">
          {isRecording ? (
            <div className="flex items-center justify-between w-full px-4 py-3">
              <div className="flex items-center gap-3 text-red-500">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="font-mono font-bold tracking-wider">{formatTime(timer)}</span>
              </div>
              <button onClick={cancelRecording} className="text-slate-400 hover:text-red-400 text-sm font-semibold uppercase tracking-wider">
                Cancel
              </button>
            </div>
          ) : (
            <>
              <button type="button" onClick={() => fileInputRef.current?.click()} className="p-3.5 text-slate-400 hover:text-emerald-400 transition">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" /></svg>
              </button>
              {/* Notice the 'multiple' attribute is here now! */}
              <input type="file" multiple ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,video/*,audio/*,.pdf,.doc,.docx" />
              
              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Message"
                rows={1}
                className="w-full bg-transparent outline-none py-3.5 pr-2 text-slate-100 placeholder:text-slate-500 resize-none max-h-24 scrollbar-hide"
                onInput={(e) => {
                  const t = e.target as HTMLTextAreaElement;
                  t.style.height = "auto";
                  t.style.height = `${t.scrollHeight}px`;
                }}
              />
            </>
          )}
        </div>

        {/* 3. ACTION BUTTON */}
        <button
          onClick={hasContent ? handleSubmit : (isRecording ? stopRecording : startRecording)}
          disabled={isLoading}
          className={`shrink-0 w-[50px] h-[50px] rounded-full flex items-center justify-center transition-all ${
            hasContent ? "bg-emerald-500 text-slate-950" : isRecording ? "bg-red-500 text-white animate-pulse" : "bg-emerald-500 text-slate-950"
          }`}
        >
          {hasContent ? (
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-1"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
          ) : isRecording ? (
            <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M6 6h12v12H6z" /></svg>
          ) : (
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" /></svg>
          )}
        </button>
      </div>
    </div>
  );
};