import React from 'react';
import ReactDOM from 'react-dom'; 
import CreatePatients from "./hooks/createPatients";
import { ModalEstilo } from './style';

const openPopup = () => {
  const popup = window.open('', 'Agregar Paciente', 'width=400,height=600');
  popup.document.write(`
    <html>
      <head>
        <title>Añadir Paciente</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
        </style>
      </head>
      <body>
        <div id="root"></div>
        <script src="${process.env.PUBLIC_URL}/static/js/bundle.js"></script>
      </body>
    </html>
  `);
  popup.document.close();
  popup.onload = () => {
    const root = popup.document.getElementById('root');
    const modalRoot = document.createElement('div');
    root.appendChild(modalRoot);
    ReactDOM.render(<CreatePatients onClose={() => popup.close()} />, modalRoot);
  };
};

const PatientList = () => {
  return (
    <>
    <ModalEstilo>
    <h1>Lista de Pacientes</h1>
    <button className='ModalButton' onClick={openPopup}>Añadir Nuevo Paciente</button>
    </ModalEstilo>

    </>
  );
};

export default PatientList;

