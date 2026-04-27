'use client';
import React, { useRef } from 'react';
import { useImageUpload } from '@/shared/hooks/useImageUpload';

interface ImageUploaderProps {
  ticketId: string;
  folder?: string;
  currentImageUrl?: string;
  onUploadSuccess: (url: string) => void;
  label?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  ticketId, 
  folder = 'media', 
  currentImageUrl, 
  onUploadSuccess,
  label
}) => {
  const { upload, isUploading, progress, error } = useImageUpload(ticketId, folder);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const url = await upload(file);
    if (url) {
      onUploadSuccess(url);
    }
    
    // Resetear el input para permitir subir el mismo archivo si es necesario
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="flex flex-col gap-2 mt-2">
      {label && <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>}
      {currentImageUrl && (
        <div className="h-24 w-36 rounded-md border border-slate-200 overflow-hidden relative shadow-sm group">
           <img src={currentImageUrl} className="w-full h-full object-cover" alt="Uploaded" />
        </div>
      )}
      <div className="flex items-center gap-2">
         <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={inputRef} 
            onChange={handleFileChange} 
         />
         <button 
           type="button" 
           onClick={() => inputRef.current?.click()}
           disabled={isUploading}
           className="bg-white border text-xs font-semibold border-slate-300 text-slate-700 px-3 py-2 rounded-md hover:bg-slate-50 shadow-sm transition-colors disabled:opacity-50"
         >
           {isUploading ? `Subiendo ${progress}%...` : currentImageUrl ? 'Cambiar Imagen' : 'Subir Imagen'}
         </button>
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};
