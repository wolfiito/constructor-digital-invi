import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '../config/firebase';

export const uploadInvitationImage = async (
  ticketId: string,
  file: File,
  folder: string = 'general',
  onProgress?: (progress: number) => void
): Promise<string> => {
  if (!file) throw new Error('No file provided');

  // Generamos un nombre único y opaco para la imagen para evitar colisiones y caché
  const extension = file.name.split('.').pop() || 'jpg';
  const randomName = typeof crypto !== 'undefined' && crypto.randomUUID 
    ? crypto.randomUUID() 
    : Math.random().toString(36).substring(2, 15);
    
  // Estructura segura: invitations/{ticketId}/{folder}/{random_name}.ext
  const path = `invitations/${ticketId}/${folder}/${randomName}.${extension}`;
  
  const storageRef = ref(storage, path);
  
  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        if (onProgress) {
          const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          onProgress(progress);
        }
      },
      (error) => {
        console.error('Upload failed:', error);
        reject(error);
      },
      async () => {
        try {
          // El getDownloadURL devuelve nativamente el enlace de descarga con un 'token' ofuscado y seguro
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        } catch (error) {
          reject(error);
        }
      }
    );
  });
};
