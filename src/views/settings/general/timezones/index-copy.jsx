import * as React from 'react';
import PropTypes from 'prop-types';
import { alpha } from '@mui/material/styles';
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
import { IconButton, TableContainer } from '@mui/material';
import Button from '@mui/material/Button';  // Fix import

import AddTimeZonesButton from '@/components/swipe-drawer-button';
import AddTimeZoneForm from '@views/settings/general/timezones/AddTimezonesForm';

// Helper function to create data
function createData(id, TimeZones, Description) {
    return { id, TimeZones, Description };
}

// Updated rows with demo data
const rows = [
    createData(1, 'Asia/Kolkata [IST]', 'Indian Standard Time'),
    createData(2, 'America/New_York [EST]', 'Eastern Standard Time'),
    createData(3, 'Europe/London [GMT]', 'Greenwich Mean Time'),
];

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
    { id: 'id', numeric: false, disablePadding: false, label: 'Sr. no' },
    { id: 'TimeZones', numeric: false, disablePadding: false, label: 'Time Zone' },
    { id: 'Description', numeric: false, disablePadding: false, label: 'Description' },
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
    order: PropTypes.oneOf(['asc', 'desc']).isRequired,
    orderBy: PropTypes.string.isRequired,
    onRequestSort: PropTypes.func.isRequired,
};

function TimeZonesTableToolbar(props) {
    const { searchQuery, setSearchQuery } = props;

    return (
        <Box sx={{ px: 10, pl: { sm: 2 }, pr: { xs: 1, sm: 1 }, bgcolor: '#f6f6f6' }}>
            <Box sx={{ width: '100%' }} className="lg:inline-flex md:block justify-between align-middle mt-5 mx-4 pb-5">
                <Typography variant="h5" id="utabTitle" component='div' className=' flex align-middle mb-0 pt-2 font-semibold'>
                    TimeZones List
                </Typography>
                <div className='flex justify-end mr-4'>
                    <AddTimeZonesButton
                        buttonLabel="Add TimeZones"
                        drawerTitle="TimeZones Form"
                        anchorPosition="right"
                        drawerWidth={600}
                        className="ri-user-add-line text-2xl"
                        formComponent={<AddTimeZoneForm />}
                    />
                    <TextField
                        label="Search"
                        variant="outlined"
                        size="small"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        sx={{ minWidth: '70%', background: '#ffffff', borderRadius: 2, maxWidth: 300 }}
                        className='mr-4 ml-4'
                    />
                </div>
            </Box>
        </Box>
    );
}

TimeZonesTableToolbar.propTypes = {
    searchQuery: PropTypes.string.isRequired,
    setSearchQuery: PropTypes.func.isRequired,
};

export default function TimeZonesTable() {
    const [order, setOrder] = React.useState('asc');
    const [orderBy, setOrderBy] = React.useState('id');
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const [searchQuery, setSearchQuery] = React.useState('');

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

    const filteredRows = rows.filter((row) => {
        return row.TimeZones.toLowerCase().includes(searchQuery.toLowerCase());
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
                <TimeZonesTableToolbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                <TableContainer>
                    <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
                        <User
                            order={order}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                        />
                        <TableBody>
                            {visibleRows.map((row, index) => (
                                <TableRow hover key={row.id} sx={{ cursor: 'pointer' }}>
                                    <TableCell component="th" scope="row" padding="normal">{row.id}</TableCell>
                                    <TableCell align="left">{row.TimeZones}</TableCell>
                                    <TableCell align="left">{row.Description}</TableCell>
                                    <TableCell component="th" scope="row" padding="normal">
                                        <Button
                                            component='label'
                                            size='small'
                                            variant='contained'
                                            className='mr-2'
                                        >
                                            View
                                        </Button>
                                        {/* <Button
                                            color='error'
                                            component='label'
                                            size='small'
                                            variant='contained'
                                        >
                                            Delete
                                        </Button> */}
                                    </TableCell>
                                </TableRow>
                            ))}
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
