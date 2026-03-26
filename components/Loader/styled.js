import styled, { keyframes } from "styled-components";

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const moveText = keyframes`
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0);
  }
`;

export const LoaderStyled = styled.div`
  .Container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.8);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .Spinner {
    border: 4px solid rgba(0, 0, 0, 0.1);
    border-left-color: #004094;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    animation: ${spin} 1s linear infinite;
    margin-bottom: 20px;
  }

  .Text {
    font-size: 24px;
    color: #000000;
    font-weight: bold;
    letter-spacing: 1px;
    text-align: center;
    animation: ${moveText} 2s ease-in-out infinite;
  }
`;