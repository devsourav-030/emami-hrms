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
import { Button, TableContainer, Card, CardContent, Divider } from '@mui/material';

import { encode } from '@configs/encryption'
import DialogModal from '@components/dialog/dialog';
import ResignFormDetails from "@/views/self-service/resignation/approval-pending/FormDetails";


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
    { id: 'fullName', numeric: false, disablePadding: false, label: 'Employee Name' },
    { id: 'employeeCode', numeric: false, disablePadding: false, label: 'Employee ID' },
    { id: 'department', numeric: false, disablePadding: false, label: 'Department' },
    { id: 'designation', numeric: false, disablePadding: false, label: 'Designation' },
    { id: 'request_release_date', numeric: false, disablePadding: false, label: 'Request Release Date' },
    { id: 'created_time', numeric: false, disablePadding: false, label: 'Applied On' },
    { id: 'status', numeric: false, disablePadding: false, label: 'Status' },
    { id: 'action', numeric: false, disablePadding: false, label: 'Action' },
];

function User(props) {
    const { order, orderBy, onRequestSort } = props;

    const createSortHandler = (property) => (event) => {
        onRequestSort(event, property);
    };

    return (
        <>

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
                                            headCell.id === 'concern_cat' ? 'left' :
                                                headCell.id === 'concern_rel' ? 'left' :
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
        </>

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
                            <Typography variant="h5" id="utabTitle" component='div' className=' flex align-middle mb-0 pt-2 font-semibold'>
                                Resignation List
                            </Typography>
                            <div className='flex justify-end mr-4'>

                                <TextField
                                    label="Search"
                                    variant="outlined"
                                    size="small"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    sx={{ minWidth: '20%', background: '#ffffff', borderRadius: 2 }}
                                    className='mr-4 ml-4'
                                />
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

export default function SparshListingTable({ rows }) {
    const [order, setOrder] = React.useState('asc');
    const [orderBy, setOrderBy] = React.useState('name'); // Changed default to 'name'
    const [selected, setSelected] = React.useState([]);
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const [searchQuery, setSearchQuery] = React.useState(''); // Added state for search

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
            row.employeeCode.toString().toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.request_release_date.toLowerCase().includes(searchQuery.toLowerCase()) ||
            row.created_time.toLowerCase().includes(searchQuery.toLowerCase()) ||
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
            {/*   <Box sx={{ width: '100%' }} className="inline-flex justify-center align-middle mt-5 mb-10" >
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'primary'}>
                            Total
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div" >
                            {counterList.total_applications || 0}
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'seconadary'}>
                            Pending
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div">
                            {counterList.pending_applications || 0}
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'seconadary'}>
                            Approved
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div">
                            {counterList.approved_applications || 0}
                        </Typography>
                    </CardContent>
                </Card>

                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'error'}>
                            Rejected
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div">
                            {counterList.rejected_applications || 0}
                        </Typography>
                    </CardContent>
                </Card>

            </Box> */}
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
                                        <TableCell align="left">{row.employeeCode}</TableCell>
                                        <TableCell align="left">{row.department}</TableCell>
                                        <TableCell align="left">{row.designation}</TableCell>
                                        <TableCell align="left">{row.request_release_date}</TableCell>
                                        <TableCell align="left">{row.created_time}</TableCell>
                                        <TableCell align="left">{row.status}</TableCell>
                                        <TableCell>
                                            <Box className='text-right'>

                                                {/* <Link href={`/self-service/resignation/view-details?appid=${btoa(row.id)}`}> */}
                                                {/* <Link href={`/self-service/resignation-approval/view-details?appid=${encode(row.reg_id)}`}>

                                                    <Button
                                                        component='label'
                                                        size='small'
                                                        variant='contained'
                                                        className='mr-2'
                                                    >
                                                        View 
                                                    </Button>
                                                </Link> */}

                                                <DialogModal triggerLabel='View' modalTitle=' ' saveButonText=' ' >
                                                    <ResignFormDetails appID={row.reg_id} />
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
            </Paper>
        </Box>
    );
}
