import React, { useState } from 'react';
import { usePatients } from './hooks/usePatients';
import TableGeneral from '../../components/TableGeneral';

const PatientList = () => {
  const {
    patients,
    loading,
    error,
    createPatient,
    updatePatient,
    deletePatient,
  } = usePatients();

  const [newPatient, setNewPatient] = useState({
    nombre: '',
    sexo: '',
    contacto: '',
    fecha_nacimiento: '',
    informacion_adicional: '',
  });

  const handleCreatePatient = () => {
    createPatient(newPatient);
    setNewPatient({ nombre: '', sexo: '', contacto: '', fecha_nacimiento: '', informacion_adicional: '' });
  };

  const handleUpdatePatient = (id) => {
    const updatedPatient = { nombre: 'Nuevo Nombre', edad: 30 };
    updatePatient(id, updatedPatient);
  };

  const tableHeads = ['Nombre', 'Sexo', 'Contacto', 'Fecha Nacimiento', 'Información Adicional'];

  const tableData = patients.map((patient) => [
    patient.nombre,
    patient.sexo,
    patient.contacto,
    patient.fecha_nacimiento,
    patient.informacion_adicional,
  ]);

  const tableActions = [
    {
      label: 'Actualizar',
      onClick: (row) => handleUpdatePatient(row[0]),
    },
    {
      label: 'Eliminar',
      onClick: (row) => deletePatient(row[0]),
    },
  ];

  return (
    <>
      <h1>Lista de Pacientes</h1>

      {loading && <p>Cargando pacientes...</p>}

      {error && <p>{error}</p>}

      <TableGeneral data={tableData} heads={tableHeads} actions={tableActions} />

      <h2>Añadir Nuevo Paciente</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={newPatient.nombre}
        onChange={(e) => setNewPatient({ ...newPatient, nombre: e.target.value })}
      />
      <input
        type="text"
        placeholder="Sexo"
        value={newPatient.sexo}
        onChange={(e) => setNewPatient({ ...newPatient, sexo: e.target.value })}
      />
      <input
        type="text"
        placeholder="Contacto"
        value={newPatient.contacto}
        onChange={(e) => setNewPatient({ ...newPatient, contacto: e.target.value })}
      />
      <input
        type="date"
        placeholder="Fecha de Nacimiento"
        value={newPatient.fecha_nacimiento}
        onChange={(e) => setNewPatient({ ...newPatient, fecha_nacimiento: e.target.value })}
      />
      <input
        type="text"
        placeholder="Información Adicional"
        value={newPatient.informacion_adicional}
        onChange={(e) => setNewPatient({ ...newPatient, informacion_adicional: e.target.value })}
      />
      <button onClick={handleCreatePatient}>Añadir Paciente</button>
    </>
  );
};

export default PatientList;