import React, { useState } from 'react';
import { ButtonPrimary } from '../../utils/GlobalStyle';
import Grafica from '../../components/Graphs/Grafica';
import styled from 'styled-components';
import Sidebar from "../../components/Navbar";
import { LayoutStyled } from "../../components/LayoutApp/styled";

// 📌 Contenedor del botón, centrado y más abajo del navbar
const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 150px; /* 📌 Aumentado para que baje más */
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
`;

// 📌 Modal para la gráfica
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: #ffffff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0px 6px 15px rgba(0, 0, 0, 0.2);
  width: 90%;
  max-width: 900px;
  position: relative;
  text-align: center;
`;

// 📌 Botón de cierre dentro del modal
const CloseButton = styled(ButtonPrimary)`
  background-color: #d9534f;
  margin-top: 15px;

  &:hover {
    background-color: #c9302c;
  }
`;

const Reporte = () => {
  const [showGraph, setShowGraph] = useState(false);

  return (
    <LayoutStyled>
      <Sidebar />

      {/* 📌 Botón centrado y más abajo del navbar */}
      <ButtonContainer>
        <ButtonPrimary onClick={() => setShowGraph(true)}>
          📊 Generar Reporte
        </ButtonPrimary>
      </ButtonContainer>

      {/* 📌 Modal con la gráfica */}
      {showGraph && (
        <ModalOverlay>
          <ModalContent>
            <h2>📊 Reporte de Pacientes</h2>
            <Grafica /> {/* Muestra la gráfica */}
            <CloseButton onClick={() => setShowGraph(false)}>❌ Ocultar Reporte</CloseButton>
          </ModalContent>
        </ModalOverlay>
      )}
    </LayoutStyled>
  );
};

export default Reporte;