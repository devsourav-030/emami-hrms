import React from 'react';

import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel,
    Paper, TablePagination, Button, Box, TextField, Typography, Link
} from '@mui/material';
import { visuallyHidden } from '@mui/utils';

// Define the head cells (columns)
const headCells = [
    { id: 'id', numeric: true, disablePadding: false, label: 'Sr No.' },
    { id: 'requisitionCode', numeric: false, disablePadding: false, label: 'Requisition Code' },
    { id: 'jobTitle', numeric: false, disablePadding: false, label: 'Job Title' },
    { id: 'candidateName', numeric: false, disablePadding: false, label: 'Candidate Name' },
    { id: 'status', numeric: false, disablePadding: false, label: 'Status' },

    // { id: 'resume', numeric: true, disablePadding: false, label: 'Resume' },
    { id: 'mobile', numeric: true, disablePadding: true, label: 'Mobile' },
    { id: 'mobile', numeric: false, disablePadding: true, label: 'Email' },

    // { id: 'skillSet', numeric: true, disablePadding: false, label: 'Skill Set' },
    // { id: 'addedBy', numeric: true, disablePadding: false, label: 'Added By' },
    { id: 'action', numeric: false, disablePadding: false, label: 'Action' },
];

// Table Header component
function InterviewTableHead(props) {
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
                        align={headCell.numeric ? 'left' : 'center'}
                        sortDirection={orderBy === headCell.id ? order : false}
                        style={{ color: 'white' }}
                        className='text-center'
                    >
                        <TableSortLabel
                            active={orderBy === headCell.id}
                            direction={orderBy === headCell.id ? order : 'asc'}
                            onClick={createSortHandler(headCell.id)}
                            className='text-white'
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

export default function CandidateTable({
    tableTitle, order, orderBy, handleRequestSort, rows, page, rowsPerPage, handleChangePage, handleChangeRowsPerPage,
    searchQuery, handleSearchChange, actionButton
}) {
    return (
        <>
            <Paper sx={{ width: '100%', mb: 2 }}>
                {/* Search and Add New Button */}
                <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle pt-4  bg-slate-100" >
                    <Typography variant="h5" id="utabTitle" className='flex align-middle mb-0 pt-2 font-semibold ms-4'>
                        {tableTitle}
                    </Typography>

                    <Box>
                        {/* <Link href="/recruitment/add-openings">
                            <Button variant='contained'>
                                <i className="ri-user-add-line mr-2" /> Create New RecruitmentOpenings
                            </Button>
                        </Link> */}
                        {actionButton}
                        {/* Search Box */}
                        <TextField
                            label="Search"
                            variant="outlined"
                            size="small"
                            value={searchQuery}
                            onChange={handleSearchChange}
                            sx={{ minWidth: '30%', background: '#ffffff', borderRadius: 2 }}
                            className='mr-8 ml-4 mb-4'
                        />
                    </Box>
                </Box>

                {/* Table */}
                <TableContainer sx={{ maxHeight: 440 }}>
                    <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
                        <InterviewTableHead
                            order={order}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                        />
                        <TableBody>
                            {rows.map((row, index) => (
                                <TableRow hover key={row.id} >
                                    <TableCell align="left">{row.id}</TableCell>
                                    <TableCell align="center">{row.requisitionCode}</TableCell>
                                    <TableCell align="center">{row.jobTitle}</TableCell>
                                    <TableCell align="center">{row.candidateName}</TableCell>
                                    <TableCell align="center">{row.status}</TableCell>
                                    {/* <TableCell align="center">{row.resume}</TableCell> */}
                                    <TableCell align="center">{row.mobile}</TableCell>
                                    <TableCell align="center">{row.email}</TableCell>
                                    {/* <TableCell align="center">{row.skillSet}</TableCell>
                                    <TableCell align="center">{row.AddedBy}</TableCell> */}
                                    <TableCell align="center">
                                        <Box className='flex justify-center text-right '>
                                            <Button size='small' variant='contained' className='mr-2 mb-2 me-2'>View</Button>
                                            <Button size='small' color='secondary' variant='contained' className='mr-2 mb-2 me-2'>Edit</Button>
                                            <Button size='small' color='error' variant='outlined' className='font-bold mb-2'>Delete</Button>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Pagination */}
                <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={rows.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper>
        </>
    );
}
