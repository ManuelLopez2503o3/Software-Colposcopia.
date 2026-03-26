import { useState, useEffect } from 'react';

export const createPatients = () => {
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
      console.error("❌ Error al obtener pacientes:", error);
      setError('Error al obtener pacientes');
    } finally {
      setLoading(false);
    }
  };

  const createPatient = async (newPatient) => {
    setLoading(true);
    try {
      console.log("📤 Datos enviados a la API:", JSON.stringify(newPatient, null, 2));

      const response = await fetch('/api/patient', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newPatient,
          fecha_nacimiento: new Date(newPatient.fecha_nacimiento).toISOString(), // Asegurar DateTime válido
          edad: newPatient.edad ? Number(newPatient.edad) : null, // Convertir edad a número
        }),
      });

      console.log("📡 Código de respuesta HTTP:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error("❌ Error devuelto por la API:", errorData);
        throw new Error(errorData.error || 'Error al crear el paciente');
      }

      const data = await response.json();
      console.log("✅ Paciente creado correctamente:", data);

      setPatients((prevPatients) => [...prevPatients, data]);

      return data;
    } catch (error) {
      console.error("❌ Error en createPatient:", error);
      setError(error.message);
      throw error;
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
    createPatient,
    fetchPatients,
  };
};
