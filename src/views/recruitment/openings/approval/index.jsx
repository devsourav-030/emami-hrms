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
import TextField from '@mui/material/TextField' // Add TextField for search
import { visuallyHidden } from '@mui/utils'
import { Button, TableContainer } from '@mui/material'
import axios from 'axios'

import DialogModal from '@/components/dialog/dialog'
import ViewOpeningsPage from '@components/controller/job-openings/opening-form/approval/ViewDetails'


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
    { id: 'id', numeric: true, disablePadding: false, label: 'Sr No.' },
    { id: 'requisitionCode', numeric: false, disablePadding: false, label: 'Requisition Code' },
    { id: 'jobTitle', numeric: false, disablePadding: false, label: 'Job Title' },
    { id: 'raisedBy', numeric: false, disablePadding: false, label: 'Raised By' },
    { id: 'branch_name', numeric: false, disablePadding: false, label: 'Branch' },
    { id: 'department_name', numeric: false, disablePadding: false, label: 'Department' },
    { id: 'section_name', numeric: false, disablePadding: false, label: 'Section' },
    { id: 'requisitionStatus', numeric: false, disablePadding: false, label: 'Requisition Status' },
    { id: 'applied_on', numeric: false, disablePadding: false, label: 'Apply On' },
    { id: 'action', numeric: false, disablePadding: false, label: 'Action' },
]

function User(props) {
    const { order, orderBy, onRequestSort } = props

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
                        className={`text-white`}
                        style={{
                            color: 'white', // Common style
                            textAlign:
                                headCell.id === 'id'
                                    ? 'left'
                                    : headCell.id === 'requisitionCode'
                                        ? 'left'
                                        : headCell.id === 'jobTitle'
                                            ? 'left'
                                            : headCell.id === 'raisedBy'
                                                ? 'left'
                                                : headCell.id === 'branch_name'
                                                    ? 'left'
                                                    : headCell.id === 'department_name'
                                                        ? 'left'
                                                        : headCell.id === 'section_name'
                                                            ? 'left'
                                                            : headCell.id === 'requisitionStatus'
                                                                ? 'left'
                                                                : headCell.id === 'applied_on'
                                                                    ? 'left'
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
    const { numSelected, searchQuery, setSearchQuery, PageTitle } = props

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
                                {PageTitle}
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

export default function MedicalReimbursementTable({ rows, PageTitle }) {

    const [order, setOrder] = React.useState('asc')
    const [orderBy, setOrderBy] = React.useState('name') // Changed default to 'name'
    const [selected, setSelected] = React.useState([])
    const [page, setPage] = React.useState(0)
    const [rowsPerPage, setRowsPerPage] = React.useState(5)
    const [searchQuery, setSearchQuery] = React.useState('') // Added state for search



    //const [mode,setmode]=React.useState([])
    const [SuccessMessage, setSuccessMessage] = React.useState("")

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
        const searchValue = searchQuery.toLowerCase()


        return (
            row.amount?.toString().toLowerCase().includes(searchValue) ||
            row.requisitionCode?.toString().toLowerCase().includes(searchValue) ||
            row.jobTitle?.toString().toLowerCase().includes(searchValue) ||
            row.raisedBy?.toString().toLowerCase().includes(searchValue) ||
            row.id?.toString().toLowerCase().includes(searchValue) ||
            row.branch_name?.toLowerCase().includes(searchValue) ||
            row.department_name?.toLowerCase().includes(searchValue) ||
            row.section_name?.toLowerCase().includes(searchValue) ||
            row.requisitionStatus?.toLowerCase().includes(searchValue) ||
            row.applied_on?.toString().toLowerCase().includes(searchValue)
        )
    })

    const visibleRows = React.useMemo(
        () =>
            [...filteredRows].sort(getComparator(order, orderBy)).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
        [order, orderBy, page, rowsPerPage, filteredRows]
    )


    return (
        <Box sx={{ width: '100%' }}>
            <Typography className='block text-center font-semibold text-lg text-green-500 mb-4 mt-2'>{SuccessMessage}</Typography>
            <Paper sx={{ width: '100%', mb: 2, overflow: 'hidden' }}>
                <EnhancedTableToolbar numSelected={selected.length} searchQuery={searchQuery} setSearchQuery={setSearchQuery} PageTitle={PageTitle} />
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
                                        <TableCell className="pl-2" align="center">{row.requisitionCode}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.jobTitle}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.raisedBy}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.branch_name}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.department_name}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.section_name}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.requisitionStatus}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.applied_on}</TableCell>
                                        <TableCell>
                                            <Box className='text-right'>
                                                <DialogModal triggerLabel='View' modalTitle=' ' saveButonText=' '>
                                                    <ViewOpeningsPage openingID={row.id} approval_id={row.approval_id} />
                                                </DialogModal>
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
