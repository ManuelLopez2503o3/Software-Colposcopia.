import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { TableBody, TableHead, TableRow, Menu, MenuItem, IconButton, Checkbox, FormControlLabel, FormGroup, Dialog, DialogTitle, DialogContent, DialogActions, Pagination, Button } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SettingsIcon from '@mui/icons-material/Settings';
import { 
  CenteredContainer, 
  StyledArrowUpwardIcon, 
  StyledTableContainer, 
  StyledNameHeader, 
  StyledTableCell, 
  StyledHeaderCell, 
  AutoTable, 
  StyledButton, 
  StyledIconButtonAction, 
  StyledIconButtonExport, 
  StyledCheckbox, 
  StyledDialog, 
  StyledDialogTitle, 
  StyledDialogContent, 
  StyledDialogActions, 
  StyledMenu, 
  StyledMenuItem, 
  StyledFormControlLabel, 
  StyledActionButton, 
  StyledSortIcon, 
  StyledArrowDownwardIcon  
} from './styled';
import { Sort } from '@mui/icons-material';
import { PaginationStyle } from '../LayoutApp/styled';
//import DescriptionIcon from '@mui/icons-material/Description'; // Si la usas, descomenta
import DescriptionIcon from '@mui/icons-material/Description'; // Asegúrate de que esté importada si la usas

const TableGeneral = ({ data = [], heads = [], actions = [], rowsPerPage = 10 }) => {
  const [visibleHeads, setVisibleHeads] = useState(heads);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(1);

  const handleSort = (index) => {
    let direction = 'ascending';
    if (sortConfig.key === index && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key: index, direction });
  };

  const sortedData = React.useMemo(() => {
    if (sortConfig.key !== null) {
      return [...data].sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.direction === 'ascending'
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }
        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return data;
  }, [data, sortConfig]);

  const handleVisibilityChange = (event) => {
    const { name, checked } = event.target;
    setVisibleHeads((prev) => {
      if (!checked && prev.length === 1) {
        return prev;
      }
      return checked ? [...prev, name] : prev.filter((head) => head !== name);
    });
  };

  const handleMenuOpen = (event, rowIndex) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(rowIndex);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const handleDialogOpen = () => {
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  // EJEMPLO DE FUNCIÓN PARA EXPORTAR A EXCEL
  const handleExportExcel = () => {
    const workbook = XLSX.utils.book_new();
    const worksheetData = [visibleHeads];

    data.forEach((row) => {
      const rowData = heads.map((head, index) => {
        // Ejemplo especial para la columna "Nombre"
        if (head === 'Nombre' && row[index]?.props?.children) {
          return row[index].props.children;
        }
        // Si la columna está visible, devuélvela; si no, null
        return visibleHeads.includes(head) ? row[index] : null;
      }).filter((cell) => cell !== null);

      worksheetData.push(rowData);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Table Data');
    XLSX.writeFile(workbook, 'table_data.xlsx');
  };

  const paginatedData = sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const totalPages = Math.ceil(data.length / rowsPerPage);

  return (
    <CenteredContainer>
      <StyledTableContainer>
        <div>
          <Dialog open={dialogOpen} onClose={handleDialogClose}>
            <DialogTitle className="Nombre">Seleccionar Parámetros</DialogTitle>
            <DialogContent>
              <FormGroup>
                {heads.map((head, index) => (
                  <FormControlLabel
                    key={index}
                    control={
                      <Checkbox
                        checked={visibleHeads.includes(head)}
                        onChange={handleVisibilityChange}
                        name={head}
                      />
                    }
                    label={head}
                  />
                ))}
              </FormGroup>
            </DialogContent>
            <DialogActions>
              <StyledActionButton onClick={handleDialogClose}>Cerrar</StyledActionButton>
            </DialogActions>
          </Dialog>

          <AutoTable>
            <TableHead>
              <TableRow>
                {heads.map((head, index) =>
                  visibleHeads.includes(head) ? (
                    head === 'Nombre' || head === 'ID' ? (
                      <StyledNameHeader key={index}>{head}</StyledNameHeader>
                    ) : (
                      <StyledHeaderCell key={index} onClick={() => handleSort(index)}>
                        {head}{' '}
                        <span>
                          {sortConfig.key === index ? (
                            sortConfig.direction === 'ascending' ? (
                              <StyledArrowUpwardIcon />
                            ) : (
                              <StyledArrowDownwardIcon />
                            )
                          ) : (
                            <Sort />
                          )}
                        </span>
                      </StyledHeaderCell>
                    )
                  ) : null
                )}
                <StyledHeaderCell>
                  Acción
                  <StyledIconButtonAction onClick={handleDialogOpen}>
                    <SettingsIcon />
                  </StyledIconButtonAction>

                  {/* BOTÓN PARA EXPORTAR A EXCEL */}
                  <StyledIconButtonExport onClick={handleExportExcel}>
                    <DescriptionIcon />
                  </StyledIconButtonExport>
                </StyledHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {row.map(
                    (cell, cellIndex) =>
                      visibleHeads.includes(heads[cellIndex]) && (
                        <StyledTableCell key={cellIndex}>{cell}</StyledTableCell>
                      )
                  )}
                  <StyledTableCell>
                    <IconButton onClick={(event) => handleMenuOpen(event, rowIndex)}>
                      <MoreVertIcon />
                    </IconButton>
                    <Menu
                      anchorEl={anchorEl}
                      open={Boolean(anchorEl) && selectedRow === rowIndex}
                      onClose={handleMenuClose}
                    >
                      {actions.map((action, actionIndex) => (
                        <StyledMenuItem
                          key={actionIndex}
                          onClick={() => {
                            action.onClick(row);
                            handleMenuClose();
                          }}
                        >
                          {action.label}
                        </StyledMenuItem>
                      ))}
                    </Menu>
                  </StyledTableCell>
                </TableRow>
              ))}
            </TableBody>
          </AutoTable>

          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
            style={PaginationStyle}
          />
        </div>
      </StyledTableContainer>
    </CenteredContainer>
  );
};

export default TableGeneral;
