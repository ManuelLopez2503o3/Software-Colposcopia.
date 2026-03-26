import { useState, useEffect } from 'react';

export const useClinicReport = (initialData) => {
  const [clinic, setClinic] = useState(initialData);
  const [clinics, setClinics] = useState([]);
  const [error, setError] = useState(null);

  const fetchClinics = async () => {
    try {
      const response = await fetch('/api/doctorReport');
      if (!response.ok) {
        throw new Error('Error al obtener las clínicas');
      }
      const data = await response.json();
      setClinics(data);
    } catch (error) {
      console.error('Error al obtener las clínicas:', error);
    }
  };

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/Images', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error al subir la imagen:', errorText);
      throw new Error('Error al subir la imagen');
    }

    return await response.json();
  };

  const createClinic = async (data) => {
    try {
      const imageData = await uploadImage(data.image);

      const response = await fetch('/api/doctorReport', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clinica: data.clinica,
          direccion: data.direccion,
          responsable: data.responsable,
          cedula: data.cedula,
          contacto: data.contacto,
          horarioEntrada: data.horarioEntrada || "",
          horarioCierre: data.horarioCierre || "",
          imageId: imageData.id,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al crear la clínica');
      }

      const clinicData = await response.json();
      setClinic(clinicData);
      fetchClinics();
      return clinicData;
    } catch (error) {
      console.error('Error al crear la clínica:', error);
      setError(error.message); 
    }
  };

  const updateImage = async (file, id) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`/api/Images?id=${id}`, {
      method: 'PUT',
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error al actualizar la imagen:', errorText);
      throw new Error('Error al actualizar la imagen');
    }

    return await response.json();
  };

  const updatedClinic = async (id, data) => {
    try {
 
      if (data.image) {
        const imageData = await updateImage(data.image, data.imageId); 
        data.imageId = imageData.id;
      }

      const response = await fetch(`/api/doctorReport?id=${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data), 
      });

      if (!response.ok) {
        throw new Error('Error al actualizar clínica');
      }

      const updatedClinic = await response.json();
      setClinics((prev) => prev.map((clinic) => (clinic.id === id ? updatedClinic : clinic)));
    } catch (err) {
      console.error('Error al actualizar la clínica:', err);
      setError(err.message);
    }
  };
  const deleteClinic = async (clinicId) => {
    try {
      const response = await fetch(`/api/doctorReport?id=${clinicId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Error al eliminar clínica');
      }

      setClinics((prev) => prev.filter((clinic) => clinic.id !== clinicId));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchClinics();
  }, []);

  return { clinic, clinics, createClinic, updatedClinic, error, deleteClinic};
};

export default useClinicReport;
