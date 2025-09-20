import React, { useState, useEffect } from 'react';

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
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField'; // Add TextField for search
import { visuallyHidden } from '@mui/utils';
import { Button, TableContainer } from '@mui/material';

import UserRequest from './UserRequest';
import axios from 'axios';
// Helper function to create data
function mapRequisitionStatus(status) {
    switch (status) {
        case 0:
            return 'In-active';
        case 1:
            return 'Active';

        default:
            return 'Unknown';
    }
}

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
    { id: 'fullName', numeric: false, disablePadding: false, label: 'User Name' },
    //{ id: 'employeeId', numeric: false, disablePadding: false, label: 'Employee ID' },
    { id: 'userID', numeric: false, disablePadding: false, label: 'User ID' },
    { id: 'role', numeric: false, disablePadding: false, label: 'User Role' },
    { id: 'branch', numeric: false, disablePadding: false, label: 'Branch' },
    //  { id: 'department', numeric: false, disablePadding: false, label: 'Department' },
    //{ id: 'email', numeric: false, disablePadding: false, label: 'Email' },
    { id: 'designantion', numeric: false, disablePadding: false, label: 'Designantion' },
    { id: 'status', numeric: false, disablePadding: false, label: 'Status' },
    { id: 'action', numeric: false, disablePadding: false, label: 'Action' },
];

function User(props) {
    const { onSelectAllClick, order, orderBy, numSelected, rowCount, onRequestSort } = props;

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
                                    headCell.id === 'role' ? 'left' :
                                        headCell.id === 'email' ? 'left' :
                                            headCell.id === 'status' ? 'left' :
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
                        <Box sx={{ width: '100%' }} className="inline-flex justify-between align-middle mt-5 mx-4 ">
                            <Typography variant="h5" id="utabTitle" component='div' className=' flex align-middle mb-0 pt-2 font-semibold'>
                                Users List
                            </Typography>
                            <div sx={{ width: '80%' }} className='flex justify-end mr-4'>
                                {/* <Button variant='contained' type='submit' sx={{ minWidth: 'fit-content' }} onClick={''} className='flex justify-between py-0 px-6 mr-4'>
                                    < i className="ri-user-add-line mr-4" /> Add User
                                </Button> */}
                                <Box sx={{ minWidth: 'fit-content' }}><UserRequest /></Box>
                                <TextField
                                    label="Search"
                                    variant="outlined"
                                    size="small"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    sx={{ minWidth: '70%', background: '#ffffff', borderRadius: 2 }}
                                    className='mr-4 ml-4'
                                />
                            </div>


                        </Box>
                        {/* <Box className='flex justify-end'>
                            <TextField
                                label="Search"
                                variant="outlined"
                                size="small"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                sx={{ marginLeft: 2, width: '30%', background: '#ffffff', borderRadius: 2 }}
                                className='my-4 mx-4'
                            />

                        </Box> */}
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

export default function UserTable() {
    const [order, setOrder] = React.useState('asc');
    const [orderBy, setOrderBy] = React.useState('name'); // Changed default to 'name'
    const [selected, setSelected] = React.useState([]);
    const [page, setPage] = React.useState(0);
    const [rows, setRows] = useState([]);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const [searchQuery, setSearchQuery] = React.useState(''); // Added state for search

    useEffect(() => {
        const fetchUserList = async () => {
            try {
                const response = await axios.get('/api/hr/employee/employee-list');
                // console.log(response.data);  // Check the structure of response data
                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.id,
                    fullName: item.prefix + ' ' + item.firstname + ' ' + item.lastname,
                    employeeId: item.employee_Id,
                    userID: item.emp_sap_id,
                    role: item.role_type,
                    branch: item.business_unit,
                    department: item.department,
                    email: item.email,
                    designantion: item.job_title,
                    status: mapRequisitionStatus(item.is_active),
                })) : [];

                setRows(mappedData);  // Ensure rows is set to an array
            } catch (error) {
                console.error('Error fetching openings:', error);
            }
        };


        fetchUserList();

    }, []);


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
        return (
            row.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.userID.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.designantion.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.status.toLowerCase().includes(searchQuery.toLowerCase())
        );
    });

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
                            {visibleRows.map((row, index) => {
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
                                            {row.id}
                                        </TableCell>
                                        <TableCell align="left">{row.fullName}</TableCell>

                                        <TableCell align="left">{row.userID}</TableCell>
                                        <TableCell align="left">{row.role}</TableCell>
                                        <TableCell align="left">{row.branch}</TableCell>


                                        <TableCell align="left">{row.designantion}</TableCell>
                                        <TableCell align="left">{row.status}</TableCell>

                                        <TableCell>
                                            <Box className='text-right'>
                                                <Button
                                                    component='label'
                                                    size='small'
                                                    variant='contained'
                                                    className='mr-2'
                                                >
                                                    View
                                                </Button>
                                                <Button
                                                    color='error'
                                                    component='label'
                                                    size='small'
                                                    variant='outlined'
                                                    className='font-bold'
                                                >
                                                    Delete
                                                </Button>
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
            </Paper>
        </Box>
    );
}
