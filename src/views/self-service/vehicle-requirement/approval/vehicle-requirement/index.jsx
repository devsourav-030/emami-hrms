'use client'
import * as React from 'react'

import Link from 'next/link'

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
import TextField from '@mui/material/TextField'
import { visuallyHidden } from '@mui/utils'
import { Button, TableContainer, Grid } from '@mui/material'
import Collapse from '@mui/material/Collapse'

import PermissionTab from '@/components/tab/permissionTab'
import Approval from '@/components/approvalPermissions/approval'
import ViewPendingDetails from '@/components/controller/self-service/vehicle-requirement/approval/pending/PendingDetails'


// Sorting helpers
function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) return -1
  if (b[orderBy] > a[orderBy]) return 1

  return 0
}

function getComparator(order, orderBy) {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy)
}

const headCells = [
  { id: 'id', numeric: false, disablePadding: false, label: 'Sr. No' },
  { id: 'request_id', numeric: false, disablePadding: false, label: 'Request No' },
  { id: 'name', numeric: false, disablePadding: false, label: 'Name' },
  { id: 'sapid', numeric: false, disablePadding: false, label: 'Employee Id' },
  { id: 'designation', numeric: false, disablePadding: false, label: 'Designation' },
  { id: 'department', numeric: false, disablePadding: false, label: 'Department' },
  { id: 'purpose', numeric: false, disablePadding: false, label: 'Purpose' },
  { id: 'applied_on', numeric: false, disablePadding: false, label: 'Applied On' },
  { id: 'status', numeric: false, disablePadding: false, label: 'Approved Status' },
  { id: 'action', numeric: false, disablePadding: false, label: 'Action' }
]

function EnhancedTableToolbar({ numSelected, searchQuery, setSearchQuery }) {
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
        <Box className='pb-5'>
          <Box
            sx={{ width: '100%' }}
            className='md:inline-flex sm:block xs:block justify-between align-middle mt-5 mx-4'
          >
            <Typography
              variant='h5'
              id='utabTitle'
              component='div'
              className='flex align-middle mb-0 pt-2 font-semibold'
            >
              Vehicle Requirement List
            </Typography>
            <div className='flex justify-end mr-4'>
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
      )}
    </Box>
  )
}

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired,
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired
}

function User({ order, orderBy, onRequestSort }) {
  const createSortHandler = property => event => {
    onRequestSort(event, property)
  }

  return (
    <TableHead>
      <TableRow className='bg-primary'>
        {headCells.map(headCell => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
            className='text-white'
            style={{
              color: 'white',
              textAlign: headCell.id === 'action' ? 'right' : 'left'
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
  onRequestSort: PropTypes.func.isRequired,
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired
}

// Each row component manages its own collapse state.
function Row({ row, index, approvalHistory, isSelected, handleToggle, formattedData }) {

  const labelId = `enhanced-table-checkbox-${index}`
  const [open, setOpen] = React.useState(false)

  const toggleCollapse = () => {
    setOpen(prev => !prev)
    handleToggle(row.id) // Optional: if you want to track it at the parent as well
  }

  return (
    <>
      <TableRow hover selected={isSelected} sx={{ cursor: 'pointer' }}>
        <TableCell component='th' id={labelId} scope='row' padding='normal'>
          {index + 1}
        </TableCell>
        <TableCell align='left'>{row.request_id}</TableCell>
        <TableCell align='left'>{row.name}</TableCell>
        <TableCell align='left'>{row.sapid}</TableCell>
        <TableCell align='left'>{row.designantion}/ {row.approval_id}</TableCell>
        <TableCell align='left'>{row.department}</TableCell>
        <TableCell align='left'>{row.purpose}</TableCell>
        <TableCell align='left'>{row.applied_on}</TableCell>
        <TableCell align='left'>{row.status}</TableCell>
        <TableCell>
          <Button onClick={toggleCollapse} startIcon={open ? <i className='ri-arrow-down-s-line' /> : <i className='ri-arrow-up-s-line' />}>
            Details
          </Button>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={12}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              {/* Your detailed view content */}
              <ViewPendingDetails vhrid={row.vhrid} approval_id={row.approvalId} formattedData={formattedData} />
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  )
}

Row.propTypes = {
  row: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  approvalHistory: PropTypes.array.isRequired,
  isSelected: PropTypes.bool.isRequired,
  handleToggle: PropTypes.func.isRequired
}

export default function VehicleRequirementTable({ rows, approvalHistory, approval_id, applicationDeteils, formattedData }) {

  const [order, setOrder] = React.useState('asc')
  const [orderBy, setOrderBy] = React.useState('name')
  const [selected, setSelected] = React.useState([])
  const [page, setPage] = React.useState(0)
  const [rowsPerPage, setRowsPerPage] = React.useState(5)
  const [searchQuery, setSearchQuery] = React.useState('')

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


  // This handler is optional if you want to track collapse state at the parent level.
  const handleToggleRow = id => {

  }

  return (
    <Box sx={{ width: '100%' }} className='mt-8'>
      <Paper sx={{ width: '100%', mb: 2, overflow: 'hidden' }}>
        {/* <EnhancedTableToolbar numSelected={selected.length} searchQuery={searchQuery} setSearchQuery={setSearchQuery} /> */}
        <TableContainer>
          <Table sx={{ minWidth: 750 }} aria-labelledby='tableTitle'>
            <User order={order} orderBy={orderBy} onRequestSort={handleRequestSort} />
            <TableBody>
              {rows.map((pending, index) => (
                <Row
                  key={pending.vhrid}
                  row={pending}
                  index={index}
                  approvalHistory={approvalHistory}
                  isSelected={isSelected(pending.id)}
                  handleToggle={handleToggleRow}
                  formattedData={formattedData}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[100, 150, 250]}
          component='div'
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}

        />
      </Paper>
    </Box>
  )
}
