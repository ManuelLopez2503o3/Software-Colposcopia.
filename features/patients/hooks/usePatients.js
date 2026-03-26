import { useState, useEffect } from 'react';


export const usePatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  const fetchPatients = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/patient');
      const data = await response.json();
      setPatients(data);
    } catch (error) {
      console.log(error);
      setError('Error fetching patients');
    } finally {
      setLoading(false);
    }
  };

  
  const createPatient = async (newPatient) => {
    setLoading(true);
    try {
      const response = await fetch('/api/patient', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPatient),
      });
      const data = await response.json();
      setPatients([...patients, data]); 
    } catch (error) {
      setError('Error creating patient');
    } finally {
      setLoading(false);
    }
  };

  
  const updatePatient = async (id, updatedPatient) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/patient/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedPatient),
      });
      const data = await response.json();
      setPatients(
        patients.map((patient) =>
          patient.id === id ? data : patient
        )
      );
    } catch (error) {
      setError('Error updating patient');
    } finally {
      setLoading(false);
    }
  };

  
  const deletePatient = async (id) => {
    setLoading(true);
    try {
      await fetch(`/api/patient/${id}`, {
        method: 'DELETE',
      });
      setPatients(patients.filter((patient) => patient.id !== id));
    } catch (error) {
      setError('Error deleting patient');
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchPatients();
  }, []);

  return {
    patients,
    loading,
    error,
    fetchPatients,
    createPatient,
    updatePatient,
    deletePatient,
  };
};