'use client'
import React, { useState, useEffect } from 'react'

import PropTypes from 'prop-types'
import { alpha } from '@mui/material/styles'

import Box from '@mui/material/Box'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TablePagination from '@mui/material/TablePagination'
import TableRow from '@mui/material/TableRow'
import TableSortLabel from '@mui/material/TableSortLabel'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField' // Add TextField for search
import { visuallyHidden } from '@mui/utils'
import { Button, TableContainer } from '@mui/material'
import Link from 'next/link'
import axios from 'axios'
import DialogModal from '@/components/dialog/dialog'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogTitle from '@mui/material/DialogTitle'
import AddHolidayForm from '@/components/controller/hr/holiday-management/addHoliday'
import EditHolidayForm from '@/components/controller/hr/holiday-management/editHoliday'

//import ViewAdvanceRequisition from '@/views/self-service/advance-requisition/view-advance-requisition-form'
import { useTheme } from '@mui/material/styles'

// Function to handle sorting
function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1
  }
  if (b[orderBy] > a[orderBy]) {
    return 1
  }
  return 0
}

function getComparator(order, orderBy) {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy)
}

const headCells = [
  { id: 'id', numeric: false, disablePadding: false, label: 'Sr. No' },
  { id: 'unit_name', numeric: false, disablePadding: false, label: 'Unit Name' },
  { id: 'holiday_name', numeric: false, disablePadding: false, label: 'Holiday Name' },
  { id: 'holiday_date', numeric: false, disablePadding: false, label: 'Date' },
  { id: 'holiday_dayname', numeric: false, disablePadding: false, label: 'Day Name ' },
  { id: 'action', numeric: false, disablePadding: false, label: 'Action' }
]

function User(props) {
  const { order, orderBy, onRequestSort } = props

  const createSortHandler = property => event => {
    onRequestSort(event, property)
  }

  const [open, setOpen] = React.useState(false)
  const theme = useTheme()
  //const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <TableHead>
      <TableRow className='bg-primary'>
        {headCells.map(headCell => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
            className={`text-white`}
            style={{
              color: 'white', // Common style
              textAlign:
                headCell.id === 'id'
                  ? 'left'
                  : headCell.id === 'unit_name'
                    ? 'center'
                    : headCell.id === 'holiday_name'
                      ? 'center'
                      : headCell.id === 'holiday_date'
                        ? 'center'
                        : headCell.id === 'holiday_dayname'
                          ? 'center'
                          : headCell.id === 'action'
                            ? 'right'
                            : 'left'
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
                <Box component='span' sx={visuallyHidden} className='text-white'>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  )
}

User.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired
}

function EnhancedTableToolbar(props) {
  const { numSelected, searchQuery, setSearchQuery } = props

  return (
    <Box
      sx={[
        {
          px: 10,
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          bgcolor: '#f6f6f6'
        },
        numSelected > 0 && {
          bgcolor: theme => alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity)
        }
      ]}
    >
      {numSelected > 0 ? (
        <Typography sx={{ flex: '1 1 100%' }} color='inherit' variant='subtitle1' component='div'>
          {numSelected} selected
        </Typography>
      ) : (
        <>
          <Box className='pb-5'>
            <Box
              sx={{ width: '100%' }}
              className='md:inline-flex sm:block xs:block justify-between align-middle mt-5 mx-4 '
            >
              <Typography
                variant='h5'
                id='utabTitle'
                component='div'
                className=' flex align-middle mb-0 pt-2 font-semibold'
              >
                Holiday List
              </Typography>
              <div className='flex justify-end mr-4'>

                <DialogModal triggerLabel='Add Holdiays' modalTitle=' ' saveButonText=' ' iconClassName='ri-add-line mr-2'>
                  <AddHolidayForm />
                </DialogModal>
                <TextField
                  label='Search'
                  variant='outlined'
                  size='small'
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  sx={{ minWidth: '20%', background: '#ffffff', borderRadius: 2 }}
                  className='mr-4 ml-4 z-0'
                />
              </div>
            </Box>
          </Box>

          {/* Search Field */}
        </>
      )}
    </Box>
  )
}

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired,
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired
}


export default function HolidayListTable() {
  const [order, setOrder] = React.useState('asc')
  const [orderBy, setOrderBy] = React.useState('name') // Changed default to 'name'
  const [selected, setSelected] = React.useState([])
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)
  const [searchQuery, setSearchQuery] = React.useState('') // Added state for search
  const [rows, setRows] = React.useState([])
  const [data, setdata] = React.useState([])
  const [id, setId] = useState('')
  const [open, setOpen] = React.useState(false)
  const [success, setSuccess] = useState('')
  const [formErrormessage, setFromErrorMessage] = useState('')
  const [formSuccessmessage, setFormSuccessMessage] = useState('')


  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  const handleSelectAllClick = event => {
    if (event.target.checked) {
      const newSelected = rows.map(n => n.id)
      setSelected(newSelected)
      return
    }
    setSelected([])
  }

  const handleChangePage = (event, newPage) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const isSelected = id => selected.indexOf(id) !== -1

  const filteredRows = rows.filter(row => {
    const searchValue = searchQuery.toLowerCase();
    return (
      row.id?.toString().toLowerCase().includes(searchValue) ||
      row.unit_name?.toLowerCase().includes(searchValue) ||
      row.holiday_name?.toLowerCase().includes(searchValue)
    );
  });


  const visibleRows = React.useMemo(
    () =>
      [...filteredRows].sort(getComparator(order, orderBy)).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [order, orderBy, page, rowsPerPage, filteredRows]
  )

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem('tokenData'))

    const user = token.username

    const fetchHolidayList = async () => {
      try {
        const response = await axios.post('/api/hr/holiday', {
          user
        })


        const mappedData = Array.isArray(response.data)
          ? response.data.map(holiday => ({
            id: holiday.id,
            holiday_name: holiday.name,
            unit_name: holiday.bunit_name,
            holiday_date: holiday.date,
            holiday_dayname: holiday.day_name
          }))
          : []

        setRows(mappedData)
        // Ensure rows is set to an array
      } catch (error) {
        console.error('Error fetching openings:', error)
      }
    }
    fetchHolidayList()
  }, []);

  const handlDelete = async () => {
    try {
      const response = await axios.post('/api/hr/holiday/delete', {
        id
      });

      setOpen(false);
      if (response.status == 200) {

        setSuccess(response.data.message)

        setTimeout(() => {
          setSuccess(' ')
          window.location.reload();
        }, 2000);

        //window.location.reload()

      } else {
        window.location.reload()
      }
    } catch (error) {
      console.log(error)


      setOpen(false)
    }
  }

  const theme = useTheme()
  //const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClickOpen = id => {
    setOpen(true)
    setId(id)

  }

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Typography className='text-lg text-red-600 my-auto mb-3 font-semibold text-center'>{success}</Typography>
      <Paper sx={{ width: '100%', mb: 2, overflow: 'hidden' }}>
        <EnhancedTableToolbar numSelected={selected.length} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <TableContainer>
          <Table sx={{ minWidth: 750 }} aria-labelledby='tableTitle'>
            <User
              numSelected={selected.length}
              order={order}
              orderBy={orderBy}
              onSelectAllClick={handleSelectAllClick}
              onRequestSort={handleRequestSort}
              rowCount={rows.length}
            />
            <TableBody>
              {visibleRows.map((row, index) => {
                const isItemSelected = isSelected(row.id)
                const labelId = `enhanced-table-checkbox-${index}`

                return (
                  <TableRow
                    hover
                    key={row.id}
                    sx={{ cursor: 'pointer' }}
                    selected={isItemSelected}
                    href={`user-details/${row.id}`} //Open tab on the same page
                  >
                    <TableCell component='th' id={labelId} scope='row' padding='normal'>
                      {index + 1}
                    </TableCell>
                    <TableCell align='center'>{row.unit_name}</TableCell>
                    <TableCell align='center'>{row.holiday_name}</TableCell>
                    <TableCell align='center'>{new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(row.holiday_date))}
                    </TableCell>
                    <TableCell align='center'>{row.holiday_dayname}</TableCell>
                    <TableCell>
                      <Box className='text-right'>
                        {/* <Button variant='contained' color='primary' className='mr-3'>
                          Edit
                        </Button> */}
                        <DialogModal triggerLabel='Edit' modalTitle=' ' saveButonText=' ' iconClassName='ri-edit-box-line text-lg mr-2'>
                          <EditHolidayForm hid={row.id} />
                        </DialogModal>

                        {/* Delete section */}
                        <Button variant='contained' color='error' onClick={() => handleClickOpen(row.id)} className='ml-3'>
                          <i className='ri-delete-bin-line text-lg mr-2' /> Delete
                        </Button>
                        <Dialog
                          //fullScreen={fullScreen}
                          open={open}
                          onClose={() => handleClose(row.id)}
                          aria-labelledby='responsive-dialog-title'
                          //BackdropProps={{ style: { backgroundColor: '#00000020' } }}
                          slotProps={{ backdrop: { style: { backgroundColor: '#00000020' } } }}
                        >
                          <DialogTitle id='responsive-dialog-title'>
                            Are you sure to delete Holiday from Holidays Lists?
                          </DialogTitle>
                          <DialogActions>
                            <Button variant='contained' color='secondary' autoFocus onClick={handlDelete}>
                              Yes
                            </Button>
                            <Button onClick={handleClose} autoFocus>
                              Cancel
                            </Button>
                          </DialogActions>
                        </Dialog>
                      </Box>
                    </TableCell>
                  </TableRow>
                )
              })}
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
