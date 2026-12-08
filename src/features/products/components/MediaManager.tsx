// import { useState, useEffect, type ChangeEvent } from "react";

// // What an existing file from your database looks like
// export interface ExistingMedia {
//   id: number;
//   image_path: string; // Or media_path
//   type?: "image" | "video"; 
// }

// interface MediaManagerProps {
//   existingMedia?: ExistingMedia[];
//   onNewFilesChange: (files: File[]) => void;
//   onDeleteExisting: (id: number) => void;
// }

// export const MediaManager = ({
//   existingMedia = [],
//   onNewFilesChange,
//   onDeleteExisting,
// }: MediaManagerProps) => {
//   const [newFiles, setNewFiles] = useState<File[]>([]);
//   const [previews, setPreviews] = useState<{ url: string; type: string }[]>([]);

//   // Generate preview URLs for newly selected files
//   useEffect(() => {
//     const objectUrls = newFiles.map((file) => ({
//       url: URL.createObjectURL(file),
//       type: file.type.startsWith("video") ? "video" : "image",
//     }));
//     setPreviews(objectUrls);

//     // Cleanup memory to prevent browser lag!
//     return () => objectUrls.forEach((obj) => URL.revokeObjectURL(obj.url));
//   }, [newFiles]);

//   const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       const selected = Array.from(e.target.files);
//       const combined = [...newFiles, ...selected].slice(0, 10); // Limit to 10 files total
//       setNewFiles(combined);
//       onNewFilesChange(combined);
//     }
//   };

//   const removeNewFile = (indexToRemove: number) => {
//     const filtered = newFiles.filter((_, i) => i !== indexToRemove);
//     setNewFiles(filtered);
//     onNewFilesChange(filtered);
//   };

//   // Helper to guess if an existing DB file is a video based on extension
//   const isVideo = (path: string) => path.match(/\.(mp4|mov|ogg|webm)$/i);

//   return (
//     <div className="space-y-4">
//       <label className="block text-sm md:text-base text-slate-200">
//         Images & Videos (Max 10)
//       </label>

//       {/* The Upload Button */}
//       <input
//         type="file"
//         multiple
//         accept="image/*,video/*"
//         onChange={handleFileSelect}
//         className="block w-full text-sm md:text-base text-slate-300 file:mr-4 file:rounded-xl file:border-0 file:bg-emerald-500 file:px-4 file:py-2 file:font-semibold file:text-slate-950 hover:file:bg-emerald-400 transition"
//       />

//       {/* The Media Grid */}
//       <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 mt-4">
        
//         {/* Show Existing Media from Database */}
//         {existingMedia.map((media) => (
//           <div key={`existing-${media.id}`} className="group relative aspect-square rounded-xl bg-slate-800 overflow-hidden border border-white/10">
//             {isVideo(media.image_path) || media.type === "video" ? (
//               <video src={`http://example-app.test/storage/${media.image_path}`} className="h-full w-full object-cover opacity-70" />
//             ) : (
//               <img src={`http://example-app.test/storage/${media.image_path}`} alt="product" className="h-full w-full object-cover" />
//             )}
            
//             {/* Delete Button for Existing Media */}
//             <button
//               type="button"
//               onClick={() => onDeleteExisting(media.id)}
//               className="absolute top-2 right-2 rounded-full bg-red-500/80 p-1.5 text-white backdrop-blur-md transition hover:bg-red-500 hover:scale-110"
//               title="Delete this file"
//             >
//               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
//             </button>
//           </div>
//         ))}

//         {/* Show Previews of NEW files just selected */}
//         {previews.map((preview, index) => (
//           <div key={`new-${index}`} className="group relative aspect-square rounded-xl bg-slate-800 overflow-hidden border border-emerald-500/50">
//             <div className="absolute top-2 left-2 z-10 rounded bg-emerald-500/80 px-1.5 py-0.5 text-[10px] font-bold text-white uppercase backdrop-blur-md">New</div>
            
//             {preview.type === "video" ? (
//               <video src={preview.url} className="h-full w-full object-cover" />
//             ) : (
//               <img src={preview.url} alt="preview" className="h-full w-full object-cover" />
//             )}

//             {/* Delete Button for New Media */}
//             <button
//               type="button"
//               onClick={() => removeNewFile(index)}
//               className="absolute top-2 right-2 rounded-full bg-red-500/80 p-1.5 text-white backdrop-blur-md transition hover:bg-red-500 hover:scale-110"
//             >
//                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
//             </button>
//           </div>
//         ))}

//       </div>
//     </div>
//   );
// };


import { useState, useEffect, type ChangeEvent } from "react";

// What an existing file from your database looks like
export interface ExistingMedia {
  id: number;
  image_path: string; // Or media_path
  type?: "image" | "video"; 
}

interface MediaManagerProps {
  existingMedia?: ExistingMedia[];
  onNewFilesChange: (files: File[]) => void;
  onDeleteExisting: (id: number) => void;
}

export const MediaManager = ({
  existingMedia = [],
  onNewFilesChange,
  onDeleteExisting,
}: MediaManagerProps) => {
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<{ url: string; type: string }[]>([]);

  // Generate preview URLs for newly selected files
  useEffect(() => {
    const objectUrls = newFiles.map((file) => ({
      url: URL.createObjectURL(file),
      type: file.type.startsWith("video") ? "video" : "image",
    }));
    setPreviews(objectUrls);

    // Cleanup memory to prevent browser lag!
    return () => objectUrls.forEach((obj) => URL.revokeObjectURL(obj.url));
  }, [newFiles]);

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selected = Array.from(e.target.files);
      const combined = [...newFiles, ...selected].slice(0, 10); // Limit to 10 files total
      setNewFiles(combined);
      onNewFilesChange(combined);
    }
  };

  const removeNewFile = (indexToRemove: number) => {
    const filtered = newFiles.filter((_, i) => i !== indexToRemove);
    setNewFiles(filtered);
    onNewFilesChange(filtered);
  };

  // Helper to guess if an existing DB file is a video based on extension
  const isVideo = (path: string) => path.match(/\.(mp4|mov|ogg|webm)$/i);

  return (
    <div className="space-y-4">
      <label className="block text-sm md:text-base text-slate-200">
        Images & Videos (Max 10)
      </label>

      {/* The Upload Button */}
      <input
        type="file"
        multiple
        accept="image/*,video/*"
        onChange={handleFileSelect}
        className="block w-full text-sm md:text-base text-slate-300 file:mr-4 file:rounded-xl file:border-0 file:bg-emerald-500 file:px-4 file:py-2 file:font-semibold file:text-slate-950 hover:file:bg-emerald-400 transition"
      />

      {/* The Media Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 mt-4">
        
        {/* Show Existing Media from Database */}
        {existingMedia.map((media) => (
          <div key={`existing-${media.id}`} className="group relative aspect-square rounded-xl bg-slate-800 overflow-hidden border border-white/10">
            {isVideo(media.image_path) || media.type === "video" ? (
              <video src={`http://127.0.0.1:8000/storage/${media.image_path}`} className="h-full w-full object-cover opacity-70" />
            ) : (
              <img src={`http://127.0.0.1:8000/storage/${media.image_path}`} alt="product" className="h-full w-full object-cover" />
            )}
            
            {/* Delete Button for Existing Media */}
            <button
              type="button"
              onClick={() => onDeleteExisting(media.id)}
              className="absolute top-2 right-2 rounded-full bg-red-500/80 p-1.5 text-white backdrop-blur-md transition hover:bg-red-500 hover:scale-110"
              title="Delete this file"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        ))}

        {/* Show Previews of NEW files just selected */}
        {previews.map((preview, index) => (
          <div key={`new-${index}`} className="group relative aspect-square rounded-xl bg-slate-800 overflow-hidden border border-emerald-500/50">
            <div className="absolute top-2 left-2 z-10 rounded bg-emerald-500/80 px-1.5 py-0.5 text-[10px] font-bold text-white uppercase backdrop-blur-md">New</div>
            
            {preview.type === "video" ? (
              <video src={preview.url} className="h-full w-full object-cover" />
            ) : (
              <img src={preview.url} alt="preview" className="h-full w-full object-cover" />
            )}

            {/* Delete Button for New Media */}
            <button
              type="button"
              onClick={() => removeNewFile(index)}
              className="absolute top-2 right-2 rounded-full bg-red-500/80 p-1.5 text-white backdrop-blur-md transition hover:bg-red-500 hover:scale-110"
            >
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        ))}

      </div>
    </div>
  );
};