import React from 'react';
import {ProfileCardStyled} from './styles'

const PatientProfile = ({ patient }) => {
    return (
      <ProfileCardStyled>
        <div className="profile-card">
          <img
            className="profile-image"
            src={patient.imageUrl || '/img/perfil.jp g'}
            alt="Profile"
          />
          <div className="profile-info">
            <h2>{patient.name}</h2>
            <p>{patient.email}</p>
          </div>
          <div className="profile-data">
            <p><strong>Edad:</strong> {patient.age}</p>
            <p><strong>Genero:</strong> {patient.gender}</p>
            <p><strong>Celular:</strong> {patient.phone}</p>
            <p><strong>Direccion:</strong> {patient.address}</p>
            <p><strong>Historial Medico:</strong> {patient.medicalHistory}</p>
          </div>
          <div className="action-buttons">
            <button className="action-button">Actualizar</button>
            <button className="action-button">Borrar</button>
          </div>
        </div>
      </ProfileCardStyled>
    );
  };
  

export default PatientProfile;
