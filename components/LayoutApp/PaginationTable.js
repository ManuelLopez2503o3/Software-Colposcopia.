
import { useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Pagination } from '@mui/material';
import { LayoutStyled } from './styled';

function PaginationTablePatient({ rows, rowsPerPage }) {
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(rows.length / rowsPerPage);
    const handlePageChange = (event, value) => {setPage(value);};
    const getPaginatedData = () => {
      const startIndex = (page - 1) * rowsPerPage;
      return rows.slice(startIndex, startIndex + rowsPerPage);
    };
  
    return (
      <LayoutStyled>
      <div>
        <Pagination count={totalPages} page={page} onChange={handlePageChange} color="primary"shape="rounded" />
      </div>
      </LayoutStyled>
    );
  }
  
  export default PaginationTablePatient;
  