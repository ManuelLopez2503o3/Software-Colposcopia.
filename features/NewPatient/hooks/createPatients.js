import React, { useState } from 'react';
import { usePatients } from './hooks/usePatients';

const CreatePatients = ({ onClose }) => {
  const { createPatient, loading, error } = usePatients();
  const [newPatient, setNewPatient] = useState({
    nombre: '',
    sexo: '',
    contacto: '',
    fecha_nacimiento: '',
    informacion_adicional: '',
  });

  const handleCreatePatient = async () => {
    await createPatient(newPatient);
    onClose();
  };

  return (
    <div>
      <h2>Añadir Nuevo Paciente</h2>
      {loading && <p>Cargando...</p>}
      {error && <p>Error: {error}</p>}

      <input
        type="text"
        placeholder="Nombre"
        value={newPatient.nombre}
        onChange={(e) => setNewPatient({ ...newPatient, nombre: e.target.value })}
      />
      <input
        placeholder="Sexo"
        value={newPatient.sexo}
        onChange={(e) => setNewPatient({ ...newPatient, sexo: e.target.value })}
      />
      <input
        placeholder="Contacto"
        value={newPatient.contacto}
        onChange={(e) => setNewPatient({ ...newPatient, contacto: e.target.value })}
      />
      <input
        placeholder="Fecha de Nacimiento"
        value={newPatient.fecha_nacimiento}
        onChange={(e) => setNewPatient({ ...newPatient, fecha_nacimiento: e.target.value })}
      />
      <input
        placeholder="Información Adicional"
        value={newPatient.informacion_adicional}
        onChange={(e) => setNewPatient({ ...newPatient, informacion_adicional: e.target.value })}
      />

      <button onClick={handleCreatePatient}>Añadir Paciente</button>
      <button onClick={onClose}>Cerrar</button>
    </div>
  );
};

export default CreatePatients;
