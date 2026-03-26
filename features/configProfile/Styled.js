import { PaddingTwoTone } from "@mui/icons-material";
import styled from "styled-components";

export const ConfiStyled = styled.div`
  max-width: 600px;
  margin: 0 auto;
  margin-top: 100px; 
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  background-color: #f9f9f9;
  height: 70vh;
  width: 70vw;
  overflow-y: auto;
  overflow-x: hidden;
  .titulo {
    text-align: center;
    margin-bottom: 20px;
    color: #333;
  }

  .label {
    display: block;
    margin-bottom: 10px;
    font-weight: bold;
    color: #555;
  }

  .input-file {
    display: block;
    width: 100%;
    margin-top: 10px;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
    background-color: white;
  }

  button {
    display: block;
    width: 100%;
    padding: 10px;
    margin-top: 20px;
    background-color: #0070f3;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
  }

  button:hover {
    background-color: #005bb5;
  }
`;

export const customBoxStyle = {
  zIndex: 10,
  position: 'relative',
  width: '100%',
  paddingTop: '50px',
  overflowX: 'hidden',
};
export const customGridStyle = {
  maxWidth: 'lg',
};
export const customGridItemStyle = {
  display: 'flex',
  flexDirection: 'column',
  marginTop: '65px',
  alignItems: 'flex-start',
  justifyContent: 'flex-start',
  maxWidth: '400px',
};
export const imagePreviewStyle = {
  marginTop: '16px',
  maxWidth: '100%',
  height: 'auto',
  maxHeight: '300px',
};