// components/features/ClinicalHistory/styled.js
import { styled } from '@mui/system';

export const FixedBox = styled('div')({
  zIndex: 10,
  position: 'fixed',
  top: '20px',
  left: 0,
  right: 0,
  bottom: 0,
  overflowY: 'auto',
  padding: '110px',
  paddingTop: '20px',
});

export const customPaperStyle = {
  padding: '20px',
  maxWidth: '90%',
  margin: 'auto',
};

export const customTypographyStyle = {
  marginBottom: '20px',
  fontSize: '16px',
  backgroundColor: '#f0f0f0',
  padding: '10px',
  borderRadius: '4px',
  fontWeight: 'bold',
};

export const customTypographyH5Style = {
  fontSize: '16px',
  backgroundColor: '#f0f0f0',
  padding: '10px',
  borderRadius: '4px',
  fontWeight: 'bold',
};

export const errorMessageStyle = {
  color: 'red',
};

export const customTypographyH5StyleWithMargin = {
  marginTop: '30px',
  fontSize: '16px',
  backgroundColor: '#f0f0f0',
  padding: '10px',
  borderRadius: '4px',
  fontWeight: 'bold',
};

export const customTextFieldStyle = {
  fontSize: '12px',
};
