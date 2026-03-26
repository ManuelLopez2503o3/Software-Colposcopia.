import { styled } from '@mui/material/styles';
import { TableContainer, TableCell, Table, TableRow, Button, IconButton, Menu, MenuItem, Checkbox, FormControlLabel, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { ArrowUpward, ArrowDownward } from '@mui/icons-material';


export const CenteredContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
}));

export const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  margin: theme.spacing(0),
  width: '125%',
  padding: '10px',
  marginRight: '-500px',
}));

export const StyledNameHeader = styled(TableCell)(({ theme }) => ({
  backgroundColor: '#1b70a6',
  fontWeight: 'bold',
  color: 'white',
  padding: theme.spacing(0.5),
  textAlign: 'center',
  borderTopLeftRadius: '8px',
}));

export const StyledTableCell = styled(TableCell)(({ theme }) => ({
  padding: theme.spacing(0.5),
  textAlign: 'center',
}));

export const StyledHeaderCell = styled(TableCell)(({ theme }) => ({
  backgroundColor: '#bde0fe',
  fontWeight: 'bold',
  color: 'Black',
  padding: theme.spacing(0.5),
  textAlign: 'center',
  boxShadow: 'none',
  border: 'none',
}));

export const AutoTable = styled(Table)(({ theme }) => ({
  tableLayout: 'fixed',
  width: '100%',
  borderRadius: 0,
}));

export const StyledButton = styled(Button)(({ theme }) => ({}));
export const StyledIconButtonAction = styled(IconButton)(({ theme }) => ({}));
export const StyledIconButtonExport = styled(IconButton)(({ theme }) => ({}));
export const StyledCheckbox = styled(Checkbox)(({ theme }) => ({}));
export const StyledDialog = styled(Dialog)(({ theme }) => ({}));
export const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({}));
export const StyledDialogContent = styled(DialogContent)(({ theme }) => ({}));
export const StyledDialogActions = styled(DialogActions)(({ theme }) => ({}));
export const StyledMenu = styled(Menu)(({ theme }) => ({}));
export const StyledMenuItem = styled(MenuItem)(({ theme }) => ({}));
export const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({}));
export const StyledActionButton = styled(Button)(({ theme }) => ({}));
export const StyledSortIcon = styled('span')(() => ({}));
// export const StyledArrowUpwardIcon = styled(ArrowUpward)``;
// export const StyledArrowDownwardIcon = styled(ArrowDownward)``;

export const StyledArrowUpwardIcon = styled(ArrowUpward)`
  font-size: 20px;
  color: #5e6c74;
`;

export const StyledArrowDownwardIcon = styled(ArrowDownward)`
  font-size: 20px;
  color: #5e6c74;
`;