import { styled } from '@mui/material/styles';
import { Drawer, Box, Typography, IconButton, Avatar, Button } from "@mui/material";

/* Drawer Principal */
export const StyledDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
    width: '650px',
    height: '100%',
    backgroundColor: '#d2eaea',
    padding: '20px',
    borderRadius: '12px',
  }
}));

/* Contenedor General */
export const BoxContainer = styled(Box)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  overflowY: 'auto',
  backgroundColor: '#f5fafd',
  borderRadius: '12px',
  padding: '20px',
}));

/* Cabeceras */
export const BoxHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '24px',
  borderBottom: '2px solid #62a6d4',
  paddingBottom: '16px',
}));

export const BoxHeade = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: '16px',
  borderBottom: '2px solid #62a6d4',
  paddingBottom: '8px',
}));

/* Títulos */
export const Title = styled(Typography)(({ theme }) => ({
  color: '#62a6d4',
  fontWeight: 'bold',
  textAlign: 'center',
  flexGrow: 1,
  fontSize: '24px',
  letterSpacing: '0.5px',
}));

/* Botones */
export const ButtonStyled = styled(Button)(({ theme }) => ({
  backgroundColor: '#62a6d4',
  color: '#ffffff',
  fontWeight: 'bold',
  textTransform: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease',

  '&:hover': {
    backgroundColor: '#88d4ff',
    boxShadow: '0px 6px 15px rgba(0, 0, 0, 0.15)',
    transform: 'translateY(-2px)',
  },

  '&:active': {
    backgroundColor: '#62a6d4',
    boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.2)',
    transform: 'translateY(1px)',
  },

  '&:disabled': {
    backgroundColor: '#a9ffff',
    color: '#d2eaea',
    cursor: 'not-allowed',
    boxShadow: 'none',
  },
}));

/* Botón de Cerrar */
export const IconButtonStyled = styled(IconButton)(({ theme }) => ({
  color: '#62a6d4',
  position: 'absolute',
  top: '10px',
  right: '10px',
  transition: 'color 0.3s ease',

  '&:hover': {
    color: '#88d4ff',
  },
}));

/* Avatar */
export const AvatarStyled = styled(Avatar)(({ theme }) => ({
  backgroundColor: '#62a6d4',
  width: '100px',
  height: '100px',
  border: '4px solid #88d4ff',
  boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.1)',
  transition: 'transform 0.3s ease',

  '&:hover': {
    transform: 'scale(1.1)',
  },
}));

/* Contenedor de Información */
export const InfoContainer = styled(Box)(({ theme }) => ({
  marginTop: '20px',
  padding: '20px',
  backgroundColor: '#d2eaea',
  borderRadius: '12px',
  boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.05)',
}));

export const BoxStyled = styled(Box)(({ theme }) => ({
  backgroundColor: '#ffffff',
  borderRadius: '15px',
  padding: '24px',
  boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
}));

/* Etiquetas y Valores */
export const Label = styled(Typography)(({ theme }) => ({
  color: '#62a6d4',
  fontWeight: 600,
  fontSize: '16px',
  marginRight: '10px',
  flexBasis: '30%',
}));

export const Value = styled(Typography)(({ theme }) => ({
  color: '#4B5563',
  fontSize: '16px',
  textAlign: 'left',
  flexBasis: '70%',
  wordWrap: 'break-word',
}));

/* Caja de Estudios */
export const StudyBox = styled(Box)(({ theme }) => ({
  backgroundColor: '#ffffff',
  borderRadius: '15px',
  border: '1px solid #88d4ff',
  padding: '20px',
  marginTop: '24px',
  boxShadow: '0px 8px 25px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease',

  '&:hover': {
    boxShadow: '0px 12px 30px rgba(0, 0, 0, 0.15)',
    transform: 'translateY(-3px)',
  },
}));

/* Títulos de Estudios */
export const StudyTitle = styled(Typography)(({ theme }) => ({
  color: '#62a6d4',
  marginBottom: '16px',
  textAlign: 'center',
  fontWeight: 'bold',
  fontSize: '20px',
}));

export const StudyText = styled(Typography)(({ theme }) => ({
  color: '#4B5563',
  marginBottom: '8px',
  lineHeight: '1.6',
}));

export const NoStudyText = styled(Typography)(({ theme }) => ({
  color: '#9CA3AF',
  marginTop: '16px',
  textAlign: 'center',
  fontStyle: 'italic',
  fontSize: '16px',
}));

export const PersonIconStyle = {
  fontSize: 60,
  color: "#62a6d4"
};