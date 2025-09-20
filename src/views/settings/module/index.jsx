'use client'
import * as React from 'react';
import { useState } from 'react';

import PropTypes from 'prop-types';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import { visuallyHidden } from '@mui/utils';
import { Button, TableContainer, Link } from '@mui/material';

//import ApprovalLevelsDialog from '@components/approvalDialog/approvalLevelsDialog';
import DialogModal from '@components/dialog/dialog';
import ApprovalForm from '@/components/controller/settings/module/approvalLevels';
import ApproverPersonForm from '@/components/controller/settings/module/approverPersons';

import { encode } from '@configs/encryption'


// Function to handle sorting
function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }

  if (b[orderBy] > a[orderBy]) {
    return 1;
  }


  return 0;
}

function getComparator(order, orderBy) {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

const headCells = [
  { id: 'id', numeric: false, disablePadding: false, label: 'Sr. No' },
  { id: 'module_code', numeric: false, disablePadding: false, label: 'Module Name' },

  { id: 'action', numeric: false, disablePadding: false, label: 'Action' }
]

function TableHeader(props) {
  const { order, orderBy, onRequestSort } = props;

  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };



  return (
    <TableHead>
      <TableRow className="bg-primary">
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}

            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
            className={`text-white text-center
                            `}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
              className='text-white text-center'
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden} className='text-white'>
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

TableHeader.propTypes = {
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
  onRequestSort: PropTypes.func.isRequired,
};

function ModuleTableToolbar(props) {
  const { searchQuery, setSearchQuery } = props;



  return (
    <Box sx={{ width: '100%', px: 10, pl: { sm: 2 }, pr: { xs: 1, sm: 1 }, bgcolor: '#f6f6f6' }} className='flex lg:inline-flex md:inline-flex justify-between items-center px-3 py-3'>
      <Typography
        variant='h5'
        id='utabTitle'
        component='div'
        className=' flex align-middle mb-0 pt-2 font-semibold'
      >
        Module List
      </Typography>
      <TextField
        label='Search'
        variant='outlined'
        size='small'
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        sx={{ minWidth: '30%', background: '#ffffff', borderRadius: 2, maxWidth: 200 }}
        className='mr-4 ml-4'
      />
    </Box>
  )
}

ModuleTableToolbar.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
};

export default function ModuleTable({ modellist }) {
  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('id');
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedModuleID, setSelectedModuleID] = useState(null);


  const handleOpenDialog = (moduleID) => {
    setSelectedModuleID(moduleID);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedModuleID(null);
  };

  //console.log(modellist);
  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';

    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredRows = modellist.filter(row => {
    return row.name.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const visibleRows = React.useMemo(
    () =>
      [...filteredRows]
        .sort(getComparator(order, orderBy))
        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [order, orderBy, page, rowsPerPage, filteredRows]
  );

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2, overflow: 'hidden' }}>
        <ModuleTableToolbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <TableContainer>
          <Table sx={{ minWidth: 750 }} aria-labelledby='tableTitle'>
            <TableHeader order={order} orderBy={orderBy} onRequestSort={handleRequestSort} />
            <TableBody>
              {visibleRows.map((row, index) => (
                <TableRow hover key={row.id} sx={{ cursor: 'pointer' }} className='text-center'>
                  <TableCell component='th' scope='row' padding='normal' align='center'>
                    {index + 1}
                  </TableCell>
                  <TableCell align='center'>{row.name}</TableCell>

                  <TableCell align='center' className='flex justify-center'>
                    <Box className='mr-2'>
                      <DialogModal triggerLabel='Approval Levels' modalTitle=' ' saveButonText=' ' iconclass={<i className="ri-add-circle-line" />} >
                        <ApprovalForm moduleID={row.id} />
                      </DialogModal >
                    </Box>

                    <DialogModal triggerLabel='Approval Persons' modalTitle=' ' saveButonText=' ' iconclass={<i className="ri-add-circle-line" />} >
                      <ApproverPersonForm moduleID={row.id} color=' ' />
                    </DialogModal >


                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component='div'
          count={filteredRows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />

      </Paper>
    </Box>
  )
}
