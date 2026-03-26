import styled, { keyframes } from "styled-components";
import { ButtonPrimary } from '../../utils/GlobalStyle';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const FilterStyled = styled.div`
  .filter {
    background-color: white;
    padding: 10px;
    margin: 20px auto;
    animation: ${fadeIn} 0.5s ease-out;
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    align-items: center;
    justify-content: flex-end;
  }

  .filter-left {
    display: flex;
    gap: 10px;
    flex: 1;
  }

  h4 {
    font-size: 18px;
    color: #333;
    margin-bottom: 10px;
  }

  select,
  input[type="date"],
  input[type="text"] {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    background-color: #fff;
    color: #333;
    font-size: 16px;
    transition: border-color 0.3s ease;
    flex: 1;
  }

  select {
    &:hover {
      border-color: #004094;
    }
  }

  input[type="date"] {
    &:hover {
      border-color: #004094;
    }
    &:focus {
      border-color: #004094;
      outline: none;
    }
  }

  .date-inputs {
    display: flex;
    gap: 15px;
    justify-content: flex-start;
    align-items: center;
  }

  label {
    margin-right: 10px;
    font-size: 16px;
    color: #555;
  }

  .select-date-row {
    display: flex;
    gap: 15px;
    align-items: center;
    width: 100%;
    justify-content: flex-end;
  }

  button {
    margin-top: 20px;
    padding: 10px;
    font-size: 16px;
    background-color: #1b70a6;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s ease;
    &:hover {
      background-color: #003080;
    }
  }
`;
