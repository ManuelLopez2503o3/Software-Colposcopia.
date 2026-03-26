import { styled } from '@mui/system';
import { Button } from '@mui/material'; 


export const StyledBackButton = styled(Button)(({ theme }) => ({
  position: 'absolute', 
  top: '130px', 
  left: '35px', 
  zIndex: 100,
  fontSize: '1rem', 
  borderRadius: '8px', 
  backgroundColor: '#1b70a6', 
  color: '#fff',
 }));
