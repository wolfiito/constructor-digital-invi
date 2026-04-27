import { useState } from 'react';
import { uploadInvitationImage } from '../services/storageService';

interface UseImageUploadReturn {
  upload: (file: File) => Promise<string | null>;
  isUploading: boolean;
  progress: number;
  error: string | null;
}

export const useImageUpload = (ticketId: string, folder: string = 'media'): UseImageUploadReturn => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File): Promise<string | null> => {
    setIsUploading(true);
    setProgress(0);
    setError(null);

    try {
      // Inyectamos el progreso en tiempo real para UI robustas
      const url = await uploadInvitationImage(ticketId, file, folder, (p) => setProgress(p));
      return url;
    } catch (err: any) {
      setError(err.message || 'Error al subir la imagen.');
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  return { upload, isUploading, progress, error };
};
