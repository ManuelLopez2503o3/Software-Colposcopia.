import styled from 'styled-components';
export const FormStyled = styled.div`
  padding: 20px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  margin: auto;
  margin-top: 500px; 
  
.h2 {
    margin-bottom: 20px;
    color: #333;
  }

  p {
    color: red;
  }

  input {
    width: 100%;
    padding: 10px;
    margin-bottom: 10px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 16px;
    transition: border-color 0.3s;

    &:focus {
      border-color: #5564eb;
      outline: none;
    }
  }

  button {
    margin: 5px;
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
    background-color: #5564eb;
    color: #fff;
    cursor: pointer;
    font-size: 16px;
    transition: background-color 0.3s;
    margin-top: 500px; 

    &:hover {
      background-color: #0044d0;
    }
  }
`;


export const ButtonStyle = {
  backgroundColor: '#157EBF',
  color: '#ffffff',
  borderRadius: '50px',
  padding: '5px',
  fontSize: '1.2rem',
  textTransform: 'none',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '90%',
  maxWidth: '290px',
  height: '6.5vh',
  textAlign: 'center',
  boxSizing: 'border-box',
  transition: 'background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    backgroundColor: '#E91E63',
    transform: 'scale(1.1)',
    boxShadow: '0px 10px 25px rgba(233, 30, 99, 0.5)',
    color: '#FFFFFF',
    border: '2px solid #F06292',
  },
};


export const containerStyle = {
  display: 'flex',
  justifyContent: 'center', 
  alignItems: 'center',
  height: '15vh',
  width: '48%',
  position: 'absolute',
  top: '80%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: 'rgba(255, 255, 255, 0)',
  borderRadius: '20px',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.6)',
};

export const selectStyles = {
  control: (base) => ({
    ...base,
    margin: '8px 0',
    height: '56px', 
    minHeight: '56px',
    padding: '0 14px', 
    borderColor: 'rgba(0, 0, 0, 0.23)',
  }),
  menu: (base) => ({
    ...base,
    zIndex: 100, 
  }),
  option: (base) => ({
    ...base,
    padding: '10px',
  }),
};

export const selectErrorStyle = {
  ...selectStyles,
  control: (base) => ({
    ...selectStyles.control(base),
    borderColor: 'red',
  }),
};

export const ErrorMesages = {
  color: 'red'
}
