'use client'
import * as React from 'react';

import Link from 'next/link';

import PropTypes from 'prop-types';
import { alpha } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField'; // Add TextField for search
import { visuallyHidden } from '@mui/utils';
import { Button, TableContainer, Card, Grid, FormLabel, CardContent } from '@mui/material';
import axios from 'axios';

import Vehiclerequirement from '@/views/self-service/vehicle-requirement/search-vehicle-requirement/view-vehicle-requirement-form'

import DialogModal from '@/components/dialog/dialog'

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
  { id: 'request_id', numeric: false, disablePadding: false, label: 'Request No' },
  { id: 'name', numeric: false, disablePadding: false, label: 'Name' },
  { id: 'designation', numeric: false, disablePadding: false, label: 'Designation' },
  { id: 'destination', numeric: false, disablePadding: false, label: 'Destination' },
  { id: 'reason', numeric: false, disablePadding: false, label: 'Reason' },
  { id: 'purpose', numeric: false, disablePadding: false, label: 'Purpose' },
  { id: 'action', numeric: false, disablePadding: false, label: 'Action' },
];

function User(props) {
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
            align={headCell.numeric ? 'right' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
            className={`text-white`}
            style={{
              color: 'white', // Common style
              textAlign: headCell.id === 'id' ? 'left' :
                headCell.id === 'name' ? 'left' :
                  headCell.id === 'designation' ? 'left' :
                    headCell.id === 'amount' ? 'left' :
                      headCell.id === 'applied_on' ? 'left' :
                        headCell.id === 'action' ? 'right' : 'left'
            }}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
              className='text-white'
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

User.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};

function EnhancedTableToolbar(props) {
  const { numSelected, searchQuery, setSearchQuery } = props;

  return (
    <Box
      sx={[
        {
          px: 10,
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          bgcolor: '#f6f6f6',
        }, numSelected > 0 && {
          bgcolor: (theme) => alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity),
        },

      ]}
    >
      {numSelected > 0 ? (
        <Typography sx={{ flex: '1 1 100%' }} color="inherit" variant="subtitle1" component="div">
          {numSelected} selected
        </Typography>
      ) : (
        <>
          <Box className='pb-5'>
            <Box sx={{ width: '100%' }} className="md:inline-flex sm:block xs:block justify-between align-middle mt-5 mx-4 ">
              <div className='flex justify-end mr-4'>

              </div>


            </Box>

          </Box>

          {/* Search Field */}

        </>
      )}
    </Box>
  );
}

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired,
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
};

export default function MedicalReimbursementTable({ mode }) {


  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('name'); // Changed default to 'name'
  const [selected, setSelected] = React.useState([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [searchQuery, setSearchQuery] = React.useState(''); // Added state for search
  const [rows, setRows] = React.useState([]);

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';

    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n.id);

      setSelected(newSelected);

      return;
    }

    setSelected([]);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const isSelected = (id) => selected.indexOf(id) !== -1;


  const filteredRows = rows.filter((row) => {
    const searchValue = searchQuery.toLowerCase();


    return (
      row.amount?.toString().toLowerCase().includes(searchValue) ||
      row.applied_on?.toString().toLowerCase().includes(searchValue) ||
      row.designantion?.toString().toLowerCase().includes(searchValue) ||
      row.id?.toString().toLowerCase().includes(searchValue) ||
      row.name?.toLowerCase().includes(searchValue)
    );
  });



  const visibleRows = React.useMemo(() =>
    [...filteredRows]
      .sort(getComparator(order, orderBy))
      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [order, orderBy, page, rowsPerPage, filteredRows]
  );


  const [formData, setFormData] = React.useState({
    fromDate: '',
    toDate: ''
  })

  const today = new Date().toISOString().split('T')[0]

  const [errors, setErrors] = React.useState({})
  const [searchresult, setsearchresult] = React.useState(mode.erroemessage)
  const [username, setusername] = React.useState("")


  React.useEffect(() => {
    const token = JSON.parse(localStorage.getItem('tokenData'));

    setusername(token.username);
  }, [])




  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  const validateForm = () => {
    const newErrors = {};



    if (!formData.fromDate) newErrors.fromDate = 'From Date is required';
    if (!formData.toDate) newErrors.toDate = 'To Date is required';

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  // const handleSubmit = async (event) => {
  //   event.preventDefault()

  //   // Validation logic here
  //   if (validateForm()) {

  //     try {
  //       const response = await axios.post('/api/self-service/vehicle-requirement/search-vehicle-requirement', {
  //         formData,
  //         username
  //       });
  //       setsearchresult(response.data.erroemessage)
  //       console.log(response);  // Check the structure of response data
  //       const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
  //         id: item.id,
  //         name: item.name,
  //         designantion: item.designation,
  //         destination: item.destination_to,
  //         journy_date: item.journy_date,
  //         return_date: item.return_date,
  //         reason: item.reason,
  //         purpose: item.purpose
  //       })) : [];

  //       setRows(mappedData);
  //       console.log(mappedData)
  //       // Ensure rows is set to an array
  //     } catch (error) {
  //       console.error('Error fetching openings:', error);
  //     }

  //   }
  // }




  return (
    <>
      <Box className='flex justify-end'>
        <Link href='/self-service/vehicle-requirement/search-vehicle-requirement'>
          <Button variant='contained'>
            <i className='ri-arrow-left-line me-3' /> Back to Previous
          </Button>
        </Link>
      </Box>

      <Box sx={{ width: '100%' }}>


        {/* Table Start */}

        {mode.length > 0 ?

          <Paper sx={{ width: '100%', mb: 2, mt: 5, overflow: 'hidden' }}>
            <EnhancedTableToolbar numSelected={selected.length} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <TableContainer>
              <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
                <User
                  numSelected={selected.length}
                  order={order}
                  orderBy={orderBy}
                  onSelectAllClick={handleSelectAllClick}
                  onRequestSort={handleRequestSort}
                  rowCount={rows.length}
                />
                <TableBody>
                  {mode.map((row, index) => {
                    const isItemSelected = isSelected(row.id);
                    const labelId = `enhanced-table-checkbox-${index}`;

                    return (
                      <TableRow
                        hover
                        key={row.id}
                        sx={{ cursor: 'pointer' }}
                        selected={isItemSelected}
                        href={`user-details/${row.id}`} //Open tab on the same page
                      >
                        <TableCell component="th" id={labelId} scope="row" padding="normal">
                          {index + 1}
                        </TableCell>
                        <TableCell align='left'>{row.request_id}</TableCell>
                        <TableCell align="left">{row.name}</TableCell>
                        <TableCell align="left">{row.designation}</TableCell>
                        <TableCell align="left">{row.destination_to}</TableCell>
                        <TableCell align="left">{row.reason}</TableCell>
                        <TableCell align="left">{row.purpose}</TableCell>
                        <TableCell>
                          <Box className='text-right'>

                            <DialogModal triggerLabel='View' modalTitle=' ' saveButonText=' ' >
                              <Vehiclerequirement mode={row} />
                            </DialogModal>

                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filteredRows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </Paper> : <Typography component='h3' color='error' className='font-semibold text-xl mx-auto mt-10 text-center'>
            {searchresult}
          </Typography>

        }

      </Box>
    </>
  );
}
