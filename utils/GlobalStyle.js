import styled from 'styled-components';

export const StyledFont = styled.div`
  font-family: "Montserrat", sans-serif;
  font-optical-sizing: auto;
  font-weight: ${({ weight }) => weight || '400'}; 
  font-style: ${({ style }) => style || 'normal'};
  font-style: italic;
`;

export const ButtonPrimary = styled.div`
  background-color: #1e73b9;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #166195;
  }

  &:active {
    background-color: #124d73;
    transform: translateY(1px);
  }
`;

export const ButtonSecondary = styled.div`
  margin-top: 20px; 
  display: inline-block;
  background-color: transparent; 
  color: #1e73b9; 
  padding: 10px 20px;
  border: 0.01px solid #1e73b9;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
  font-style: italic;

  &:hover {
    background-color: #1e73b9;
    color: white;
  }

  &:active {
    background-color: #166195;
    border-color: #166195;
    transform: translateY(1px);
  }
`;

export const ButtonDelete = styled.button`
  display: inline-block;
  margin-top: 20px;
  background-color: #dc3545;
  color: white;
  padding: 10px 20px;
  border: none; 
  border-radius: 5px; 
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  font-style: italic;

  &:hover {
    background-color: #c82333;
  }

  &:active {
    background-color: #bd2130;
    transform: translateY(1px);
  }
`;

export const ButtonUpdate = styled.button`
  display: inline-block;
  margin-top: auto;
  background-color: #ffd100;
  color: black;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  font-style: italic;

  &:hover {
    background-color: #e5be01;
  }

  &:active {
    background-color: #004080;
    transform: translateY(1px);
  }
`;

export const ButtonAdd = styled.button`
  /* Eliminamos margin-top: auto para evitar empujarlo hacia abajo */
  margin: 0; 
  /* En caso de estar en un contenedor flex, forzamos la alineación a la izquierda */
  align-self: center; 
  display: inline-block;
  background-color: #0a9c00;
  color: white;
  padding: 10px 110px;
  border: none;
  border-radius: 5px;
  font-size: 17px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  font-style: italic;
  

  &:hover {
    background-color: #087d00;
  }

  &:active {
    background-color: #1e7e34;
    transform: translateY(1px);
  }



`;