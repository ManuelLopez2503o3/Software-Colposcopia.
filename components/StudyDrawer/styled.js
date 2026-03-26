import { styled } from '@mui/material/styles';
import { Drawer, Box, Typography, IconButton } from "@mui/material";

export const CustomDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
    width: '800px',
    height: '100%',
    backgroundColor: '#d2eaea',
    padding: '20px',
    borderRadius: '12px',
  }
}));

export const DrawerContent = styled(Box)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  padding: '20px',
  width: '750px',
  backgroundColor: '#f5fafd',
  borderRadius: '12px',
}));

export const HeaderBox = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  border-bottom: 1px solid #bbdefb;
  padding-bottom: 16px;
`;

export const InfoContainer = styled(Box)`
  background-color: #def1ef;
  border-radius: 8px;
  padding: 22px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

export const InfoTypography = styled(Typography)`
  color: #1565c0;
  font-weight: bold;
  font-size: 15px;
  margin-bottom: 4px;
`;

export const StudyText = styled(Typography)`
  color: #424242;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 12px;
`;

export const HorizontalContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  margin-bottom: -5px;
`;

export const BoxHeade = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  border-bottom: 1px solid #B0BEC5;
  padding-bottom: 16px;
`;

export const Title = styled(Typography)`
  color: #1976d2;
  font-weight: bold;
  text-align: center;
  flex-grow: 1;
  font-size: 20px;
  letter-spacing: 0.5px;
`;

export const IconButtonStyled = styled(IconButton)`
  color: #1976d2;
  position: absolute;
  top: 10px;
  right: 10px;
  &:hover {
    background-color: rgba(25, 118, 210, 0.1);
  }
`;
