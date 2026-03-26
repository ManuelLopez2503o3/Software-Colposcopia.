import { styled } from '@mui/material/styles';
import { TextField } from '@mui/material';

export const SearchBarContainer = styled('div')({
  position: 'relative',
});

export const StyledTextField = styled(TextField)(({ theme }) => ({
  width: '15%',  // Se eligió la opción de 15%
  display: 'block',
  marginRight: '20px',
  float: 'right',
}));
