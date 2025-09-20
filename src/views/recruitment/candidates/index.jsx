'use client'
import * as React from 'react'
import { useState, useEffect } from 'react'

import Link from 'next/link'

import PropTypes from 'prop-types'
import { alpha } from '@mui/material/styles'
import * as XLSX from 'xlsx';
import dayjs from 'dayjs';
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
import { Tooltip, IconButton, TableContainer, Button } from '@mui/material'
import axios from 'axios'

import { encode } from '@configs/encryption'
import Loader from '@/components/loder'
import DialogModal from '@/components/dialog/dialog'
import ViewCandicateForm from '@/components/controller/job-openings/candidate/ViewCandidate'
import AddCandicateForm from '@/components/controller/job-openings/candidate/AddCandidate'

// Sorting functions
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
    { id: 'is_forrowrded', numeric: false, disablePadding: false, label: 'Forwarded' },
    { id: 'candidateName', numeric: false, disablePadding: false, label: 'Candidate Name' },
    { id: 'mobile', numeric: false, disablePadding: false, label: 'Mobile' },
    { id: 'email', numeric: false, disablePadding: false, label: 'Email' },
    { id: 'qualification', numeric: false, disablePadding: false, label: 'Qualification' },
    { id: 'expetriance', numeric: false, disablePadding: false, label: 'Experience' },
    { id: 'vacancyno', numeric: false, disablePadding: false, label: 'Job Code' },
    { id: 'requisitionStatus', numeric: false, disablePadding: false, label: 'Status' },
    { id: 'applied_on', numeric: false, disablePadding: false, label: 'Applied On' },
    { id: 'action', numeric: false, disablePadding: false, label: 'Action' }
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
    numSelected: PropTypes.number.isRequired,
    onRequestSort: PropTypes.func.isRequired,
    onSelectAllClick: PropTypes.func.isRequired,
    order: PropTypes.oneOf(['asc', 'desc']).isRequired,
    orderBy: PropTypes.string.isRequired,
    rowCount: PropTypes.number.isRequired
}

function EnhancedTableToolbar(props) {
    const { numSelected, searchQuery, setSearchQuery, openingID, handelExportCandidate, hasForwardable, handleForward } = props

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
                                Candidates
                            </Typography>
                            <div className='flex justify-end mr-4'>
                                {hasForwardable && (
                                    <Button
                                        size='small'
                                        variant='contained'
                                        sx={{ padding: '8px 16px', marginLeft: '8px', marginBottom: '8px' }}
                                        onClick={handleForward}
                                    >
                                        Foroword
                                    </Button>
                                )}
                                <Button
                                    size='small'
                                    variant='contained'
                                    sx={{ padding: '8px 16px', marginLeft: '8px', marginBottom: '8px' }}
                                    onClick={handelExportCandidate}
                                >
                                    <i className='ri-file-download-line mr-2' />Export
                                </Button>
                                <DialogModal triggerLabel='Add Candidate' modalTitle=' ' saveButonText=' ' iconClassName='ri-add-circle-line me-2'>
                                    <AddCandicateForm openingID={openingID} />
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
                </>
            )}
        </Box>
    )
}

EnhancedTableToolbar.propTypes = {
    numSelected: PropTypes.number.isRequired,
    searchQuery: PropTypes.string.isRequired,
    setSearchQuery: PropTypes.func.isRequired,
    openingID: PropTypes.any,
    handelExportCandidate: PropTypes.func.isRequired,
    hasForwardable: PropTypes.bool.isRequired,
    handleForward: PropTypes.func.isRequired
}

export default function LtaReimbursementTable({ rows, openingID }) {
    const token = JSON.parse(localStorage.getItem('tokenData'));
    const [order, setOrder] = React.useState('asc')
    const [orderBy, setOrderBy] = React.useState('candidateName')
    const [selected, setSelected] = React.useState([])
    const [page, setPage] = React.useState(0)
    const [rowsPerPage, setRowsPerPage] = React.useState(5)
    const [searchQuery, setSearchQuery] = React.useState('')
    const [SuccessMessage, setSuccessMessage] = React.useState('')
    const [loading, setLoading] = useState(false)

    // New state for checkboxes in the forwarded column:
    const [forwardedIds, setForwardedIds] = React.useState([]);

    // "Foroword" button displays if any checkbox is checked
    const hasForwardable = forwardedIds.length > 0;

    // Define export function here
    const handelExportCandidate = async () => {

        try {
            setLoading(true);
            const response = await axios.post('/api/recruitment/openings/candidate/get-candidate-by-jobID', { id: openingID });

            if (response.status === 200 && response.data.length > 0) {
                generateExcel(response.data);
            } else {
                console.log("No candidate data found for export.");
                setLoading(false);
            }
        } catch (error) {
            console.log(error);
            setLoading(false);
        } finally {
            setLoading(false);
        }
    }

    const handleForward = async () => {

        try {
            setLoading(true);
            const response = await axios.post('/api/recruitment/openings/candidate/foroword-candidate', { candidateIDS: forwardedIds, employee_id: token.username });

            window.location.reload();


        } catch (error) {
            console.log(error);
            setLoading(false);
        } finally {
            setLoading(false);
        }

    }

    const generateExcel = (data) => {
        const columns = [
            { header: 'Job Title', key: 'job_title' },
            { header: 'Job ID', key: 'vacancyno' },
            { header: 'Title', key: 'prefix' },
            { header: 'First Name', key: 'firstname' },
            { header: 'Last Name', key: 'lastname' },
            { header: 'DOB', key: 'date_of_birth' },
            { header: 'Email', key: 'email' },
            { header: 'Mobile', key: 'mobile' },
            { header: 'PAN', key: 'pan' },
            { header: 'Aadhaar', key: 'aadhaar' },
            { header: 'Permanent Address', key: 'permanent_address' },
            { header: 'Present Address', key: 'present_address' },
            { header: 'Total Experience', key: 'total_experiance' },
            { header: 'Current CTC', key: 'current_ctc' },
            { header: 'Current Company Experience', key: 'current_company_experiance' },
            { header: 'Qualification', key: 'qualification' },
            { header: 'Source', key: 'source' },
            { header: 'Other Source Details', key: 'othersource' },
            { header: 'Resume', key: 'cv_file' },
            { header: 'Applied On', key: 'created_time' },
        ];

        const workbook = XLSX.utils.book_new();
        const worksheetData = [columns.map(col => col.header)];

        data.forEach(item => {
            worksheetData.push(
                columns.map(col => {
                    if (col.key === 'date_of_birth') {
                        return item.date_of_birth
                            ? dayjs(item.date_of_birth).isValid()
                                ? dayjs(item.date_of_birth).format('DD-MM-YYYY')
                                : ''
                            : '';
                    }

                    if (col.key === 'created_time') {
                        return item.created_time
                            ? dayjs(item.created_time).isValid()
                                ? dayjs(item.created_time).format('DD-MM-YYYY HH:mm:ss')
                                : ''
                            : '';
                    }


                    return item[col.key] || '';
                })
            );
        });
        const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

        XLSX.utils.book_append_sheet(workbook, worksheet, 'Candidate Data');
        XLSX.writeFile(workbook, 'Candidate Data.xlsx');
    };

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
            row.candidateName?.toString().toLowerCase().includes(searchValue) ||
            row.expetriance?.toString().toLowerCase().includes(searchValue) ||
            row.mobile?.toString().toLowerCase().includes(searchValue) ||
            row.email?.toLowerCase().includes(searchValue) ||
            row.place_name?.toLowerCase().includes(searchValue)
        )
    })

    const visibleRows = React.useMemo(
        () => [...filteredRows].sort(getComparator(order, orderBy)).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
        [order, orderBy, page, rowsPerPage, filteredRows]
    )

    if (loading) {
        return <Loader />
    }

    return (
        <Box sx={{ width: '100%' }}>
            <Typography className='block text-center font-semibold text-lg text-green-500 mb-4 mt-2'>
                {SuccessMessage}
            </Typography>
            <Paper sx={{ width: '100%', mb: 2, overflow: 'hidden' }}>
                <EnhancedTableToolbar
                    numSelected={selected.length}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    openingID={openingID}
                    handelExportCandidate={handelExportCandidate}
                    hasForwardable={hasForwardable}
                    handleForward={handleForward}
                />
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
                                        href={`user-details/${row.id}`}
                                    >
                                        <TableCell component='th' id={labelId} scope='row' padding='normal'>
                                            {index + 1}
                                        </TableCell>
                                        {/* Cell for Forwarded Checkbox / YES / NA */}
                                        <TableCell align='left'>
                                            {row.is_forrowrded == 0 && row.status == 7 ? (
                                                <input
                                                    type="checkbox"
                                                    checked={forwardedIds.includes(row.id)}
                                                    onChange={(e) => {
                                                        const checked = e.target.checked;

                                                        if (checked) {
                                                            setForwardedIds(prev => [...prev, row.id]);
                                                        } else {
                                                            setForwardedIds(prev => prev.filter(id => id !== row.id));
                                                        }
                                                    }}
                                                />
                                            ) : row.is_forrowrded == 1 ? (
                                                "YES"
                                            ) : (
                                                "NA"
                                            )}
                                        </TableCell>
                                        <TableCell align='left'>{row.candidateName}</TableCell>
                                        <TableCell align='left'>{row.mobile}</TableCell>
                                        <TableCell align='left'>{row.email}</TableCell>
                                        <TableCell align='left'>{row.qualification}</TableCell>
                                        <TableCell align='left'>{row.expetriance}</TableCell>
                                        <TableCell align='left'>{row.vacancyno}</TableCell>
                                        <TableCell align='left'>{row.requisitionStatus}</TableCell>
                                        <TableCell align='left'>{row.applied_on}</TableCell>
                                        <TableCell>
                                            <Box className='text-right'>
                                                <DialogModal
                                                    triggerLabel=''
                                                    modalTitle=''
                                                    saveButonText=' '
                                                    iconClassName='ri-eye-line text-lg'
                                                    tooltipLabel='View Details'
                                                    buttonVariant='text'
                                                >
                                                    <ViewCandicateForm candidateId={row.id} />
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
