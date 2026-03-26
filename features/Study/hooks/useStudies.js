import { useState, useEffect } from 'react';

export const useStudies = () => {
  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fetchStudies = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/study');
      const data = await response.json();
      setStudies(data); 
    } catch (error) {
      console.error(error);
      setError('Error fetching studies');
    } finally {
      setLoading(false);
    }
  };

  const createStudy = async (newStudy) => {
    setLoading(true);
    try {
      console.log('Datos a enviar:', newStudy);
      const response = await fetch('/api/study', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newStudy,
          patientId: parseInt(newStudy.patientId, 10),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Error creating study: ${errorData.error || 'Unknown error'}`);
      }

      const data = await response.json();
      setStudies((prevStudies) => [...prevStudies, data]);
    } catch (error) {
      console.error('Error en createStudy:', error);
      setError('Error creating study');
    } finally {
      setLoading(false);
    }
  };

  const updatedStudy = async ( id, patientData) => {
    setLoading(true);
    
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      setError('Invalid ID');
      setLoading(false);
      return;
    }
  
    try {
      console.log('Datos a enviar:', patientData);
      const response = await fetch(`/api/study`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: numericId, ...updatedStudy }),
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Error updating study: ${errorData.error || 'Unknown error'}`);
      }
  
      const data = await response.json();
      setStudies((prevStudies) =>
        prevStudies.map((study) => (study.id === numericId ? data : study))
      );
    } catch (error) {
      console.error('Error en updateStudy:', error);
      setError('Error updating study');
    } finally {
      setLoading(false);
    }
  };
  
  const deleteStudy = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/study?id=${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Error deleting study: ${errorData.error || 'Unknown error'}`);
      }

      setStudies((prevStudies) => prevStudies.filter((study) => study.id !== id)); 
    } catch (error) {
      console.error('Error en deleteStudy:', error);
      setError('Error deleting study');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudies();
  }, []);

  return {
    studies,
    loading,
    error,
    createStudy,
    updatedStudy,
    deleteStudy,
    fetchStudies,
  };
};
