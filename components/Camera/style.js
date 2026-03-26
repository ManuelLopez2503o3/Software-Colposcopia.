import styled from 'styled-components';

export const CameraContainer = styled.div`
display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  padding: 20px;
  box-sizing: border-box;

  .video-container {
    margin-bottom: 20px;
    display: flex;
    justify-content: center;
    width: 100%;
  }

  .video {
    width: 90%;
    max-width: 800px;
    height: auto;
    border: 3px solid #ccc;
    border-radius: 10px;
    background-color: #000;
  }
      button {
    margin-bottom: 20px;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
    margin-right: 10px;

  }

  .photo-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr); /* 5 columnas */
    gap: 10px;
    margin-top: 20px;
  }

  .photo-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    img {
      width: 150px;
      height: 150px;
      object-fit: cover;
      border: 2px solid #ccc;
      border-radius: 8px;
    }

    button {
      margin-top: 10px;
    }
  }
`;


export const BoxStyle = {
  zIndex: 10,
  position: 'fixed',
  top: '80px',
  left: 0,
  right: 0,
  bottom: 0,
  overflowY: 'auto',
  padding: '90px',
  paddingTop: '40px',
}

export const BoxStyle2 = {
  mb: 2, display: 'flex', justifyContent: 'center', width: '100%'
}

export const VideoStyle = {
  width: '90%', maxWidth: 800, border: '3px solid #ccc', borderRadius: 2
}

export const BottonStyle = {
  mb: 2
}

export const CanvasStyle = {
  display: 'none'
}

export const TypographyStyle = {
  color: 'black', mb: 2
}

export const PaperStyle = {
  isplay: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', padding: 1
}

export const imgStyle = {
  width: 100, height: 100, objectFit: 'cover', border: '2px solid #ccc', borderRadius: 1
}

export const IconButtonStyle = {
  position: 'absolute', top: 8, left: 8, color: 'red'
}

export const iframeStyle = {
  border: 'none'
}

export const BoxStyled3 = {
  width: 900, padding: 2
}

export const Button2Style = {
  align: 'center'
}