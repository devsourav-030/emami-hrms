import React from 'react';

import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel,
    Paper, TablePagination, Button, Box, TextField, Typography, Link,
    IconButton,
    Tooltip
} from '@mui/material';

import { visuallyHidden } from '@mui/utils';

import { encode } from '@configs/encryption';


import DialogModal from '@components/dialog/dialog';
import ViewOpeningsPage from '@components/controller/hr/job-openings/opening-form/ViewOpening';
import CandidatePopup from '@components/controller/job-openings/candidate/PopUpCandidate';


//import makeStyles from '@mui/styles/makeStyles';

// Define the head cells (columns)
const headCells = [
    { id: 'id', numeric: true, disablePadding: false, label: 'Sr No.' },
    { id: 'requisitionCode', numeric: false, disablePadding: false, label: 'Requisition Code' },
    { id: 'jobTitle', numeric: false, disablePadding: false, label: 'Job Title' },
    { id: 'raisedBy', numeric: false, disablePadding: false, label: 'Raised By' },
    { id: 'branch_name', numeric: false, disablePadding: false, label: 'Branch' },
    { id: 'department_name', numeric: false, disablePadding: false, label: 'Department' },

    { id: 'requisitionStatus', numeric: false, disablePadding: false, label: 'Status' },
    { id: 'no_of_vacancy', numeric: false, disablePadding: false, label: 'Vacency' },
    { id: 'candidate_count', numeric: false, disablePadding: false, label: 'Candidate' },
    { id: 'applied_on', numeric: false, disablePadding: false, label: 'Apply On' },
    { id: 'action', numeric: false, disablePadding: false, label: 'Action' },
];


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
    tableTitle, order, orderBy, handleRequestSort, rows, page, rowsPerPage, handleChangePage, handleChangeRowsPerPage,
    searchQuery, handleSearchChange, actionButton, count, deleteButton
}) {
    return (
        <>
            <Paper sx={{ width: '100%', mb: 2 }}>
                {/* Search and Add New Button */}
                <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle pt-4  bg-slate-100">
                    <Typography variant="h5" id="utabTitle" className='flex align-middle mb-0 pt-2 font-semibold ms-4'>
                        {tableTitle}
                    </Typography>

                    <Box>
                        {actionButton}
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
                    <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle" >
                        <EnhancedTableHead
                            order={order}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                        />
                        <TableBody>
                            {rows.length > 0 ? (
                                rows.map((row, index) => (

                                    < TableRow hover key={row.id} >
                                        <TableCell className="pl-2" align="center"> {index + 1}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.requisitionCode}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.jobTitle}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.raisedBy}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.branch_name}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.department_name}</TableCell>

                                        <TableCell className="pl-2" align="center">{row.requisitionStatus}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.no_of_vacancy}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.candidate_count}</TableCell>
                                        <TableCell className="pl-2" align="center">{row.applied_on}</TableCell>
                                        <TableCell className="" align="right">
                                            <Box className='flex justify-center item-center'>

                                                <DialogModal triggerLabel='' modalTitle='' saveButonText=' ' iconClassName='ri-eye-line text-lg' tooltipLabel='View Details'
                                                    buttonVariant='text'
                                                >
                                                    <ViewOpeningsPage openingID={row.id} />
                                                </DialogModal>
                                                {row.status == '2' && (
                                                    <>
                                                        <DialogModal triggerLabel='' modalTitle='' saveButonText=' ' iconClassName='ri-group-line text-lg' tooltipLabel='Candidate'
                                                            buttonVariant='text'
                                                        >
                                                            <CandidatePopup openingID={row.id} />
                                                        </DialogModal>


                                                        <Tooltip title="Copy Job Link">
                                                            <IconButton
                                                                onClick={() => navigator.clipboard.writeText(`${process.env.NEXT_PUBLIC_URL_PATH}/jobs/job-details?jobID=${encode(row.id)}`)}
                                                            >
                                                                <i className="ri-file-copy-line" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    </>
                                                )}


                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={8} align="center">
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
                    component="div"
                    count={count}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper >
        </>
    );
}


