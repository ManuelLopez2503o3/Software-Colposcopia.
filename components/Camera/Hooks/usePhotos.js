import { useState } from 'react';

export const usePhotos = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createPhotos = async ({ patientId, photos }) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/photos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ patientId, photos }),
      });
      
      if (!response.ok) {
        throw new Error('Error al guardar las fotos');
      }

      return await response.json();
    } catch (err) {
      setError(err);
      console.error(err);
      throw err; 
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, createPhotos };
};