import React from 'react';

import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel,
  Paper, TablePagination, Button, Box, TextField, Typography, Link
} from '@mui/material';
import { visuallyHidden } from '@mui/utils';

import Tooltip from '@mui/material/Tooltip'

//import makeStyles from '@mui/styles/makeStyles';

// Define the head cells (columns)
const headCells = [
  { id: 'id', numeric: true, disablePadding: false, label: 'Sr No.' },
  { id: 'firstName', numeric: false, disablePadding: false, label: 'First Name' },
  { id: 'lastName', numeric: false, disablePadding: false, label: 'Last Name' },
  { id: 'emailAddress', numeric: false, disablePadding: false, label: 'Email' },
  { id: 'phoneNo', numeric: false, disablePadding: false, label: 'Phone' },
  { id: 'skillSet', numeric: false, disablePadding: false, label: 'Skill Set' },
  { id: 'created_time', numeric: false, disablePadding: false, label: 'Application Date' },
  { id: 'action', numeric: false, disablePadding: false, label: 'Action' },
];

// const FileDownload = `/public/upload/resume_files/${row.uploadedCvFile}`;






// Table Header component
function EnhancedTableHead(props) {
  const { order, orderBy, onRequestSort } = props;

  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead className="bg-primary">
      <TableRow >
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'left' : 'center'}
            sortDirection={orderBy === headCell.id ? order : false}
            style={{ color: 'white' }}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
              className='text-white text-center'
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

export default function RecruitmentOpeningsTable({
  tableTitle, tableSubtitle, order, orderBy, handleRequestSort, rows, page, rowsPerPage, handleChangePage, handleChangeRowsPerPage,
  searchQuery, handleSearchChange, actionButton, count, deleteButton
}) {
  return (
    <>
      <Paper sx={{ width: '100%', mb: 2 }}>
        {/* Search and Add New Button */}
        <Box sx={{ width: '100%' }} className='inline-flex justify-between align-middle pt-4  bg-slate-100'>
          <Typography variant='h5' id='utabTitle' className='flex align-middle mb-0 pt-2 font-semibold ms-4'>
            {tableTitle}
          </Typography>
          <Typography variant='h5' id='utabTitle' className='flex align-middle mb-0 pt-2 font-semibold ms-4'>
            {tableSubtitle}
          </Typography>

          <Box>
            {actionButton}
            <TextField
              label='Search'
              variant='outlined'
              size='small'
              value={searchQuery}
              onChange={handleSearchChange}
              sx={{ minWidth: '30%', background: '#ffffff', borderRadius: 2 }}
              className='mr-8 ml-4 mb-4'
            />
          </Box>
        </Box>

        {/* Table */}
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table sx={{ minWidth: 750 }} aria-labelledby='tableTitle'>
            <EnhancedTableHead order={order} orderBy={orderBy} onRequestSort={handleRequestSort} />
            <TableBody>
              {rows.length > 0 ? (
                rows.map((row, index) => (
                  <TableRow hover key={row.id}>
                    <TableCell className='pl-2' align='center'>
                      {row.id}
                    </TableCell>
                    <TableCell className='pl-2' align='center'>
                      {row.firstName}
                    </TableCell>
                    <TableCell className='pl-2' align='center'>
                      {row.lastName}
                    </TableCell>
                    <TableCell className='pl-2' align='center'>
                      {row.emailAddress}
                    </TableCell>
                    <TableCell className='pl-2' align='center'>
                      {row.phoneNo}
                    </TableCell>
                    <TableCell className='pl-2' align='center'>
                      {row.skillSet}
                    </TableCell>
                    <TableCell className='pl-2' align='center'>
                      {row.created_time}
                    </TableCell>

                    <TableCell className='pl-2' align='center'>
                      <Box className='flex justify-center text-right'>
                        <Tooltip title='Download' placement='left-start'>

                          <Link
                            href={`/upload/resume_files/${row.uploadedCvFile}`}
                            download={`${row.uploadedCvFile}`}
                            className='mr-3'
                          >
                            <i className='ri-import-fill' />
                          </Link>
                        </Tooltip>
                        <Tooltip title='View' placement='right-start'>
                          <Link href={`/recruitment/openings/view-applicants-details/${row.id}`}>
                            <i className='ri-eye-fill' />
                          </Link>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align='center'>
                    No data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component='div'
          count={count}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </>
  )
}


