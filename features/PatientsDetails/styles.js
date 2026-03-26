import styled from 'styled-components';

export const ProfileCardStyled = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh; /* Centra el perfil verticalmente */
  background-color: #f4f4f9;

  .profile-card {
    background-color: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    padding: 20px;
    max-width: 400px;
    width: 100%;
    text-align: center;
    font-family: Arial, sans-serif;
  }

  .profile-image {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    margin-bottom: 20px;
    border: 4px solid #5564eb;
    object-fit: cover;
  }

  .profile-info {
    margin-bottom: 20px;
  }

  .profile-info h2 {
    margin: 0;
    color: #333;
  }

  .profile-info p {
    color: #777;
    margin: 5px 0;
  }

  .profile-data {
    text-align: left;
    margin-top: 20px;
  }

  .profile-data p {
    margin: 8px 0;
  }

  .profile-data strong {
    color: #5564eb;
  }

  .action-buttons {
    display: flex;
    justify-content: space-around;
    margin-top: 20px;
  }

  .action-button {
    padding: 8px 16px;
    border: none;
    border-radius: 5px;
    background-color: #5564eb;
    color: #fff;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  .action-button:hover {
    background-color: #0044d0;
  }
`;