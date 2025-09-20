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
import { Button, TableContainer } from '@mui/material';

// Helper function to create data
function createData(id, department) {
    return { id, department };
}

// Updated rows with demo data
const rows = [
    createData(1, 'Human Resources'),
    createData(2, 'Finance'),
    createData(3, 'IT Support'),
    createData(4, 'Marketing'),
    createData(5, 'Sales'),
    createData(6, 'Research and Development'),
    createData(7, 'Customer Service'),
    createData(8, 'Administration'),
    createData(9, 'Quality Assurance'),
    createData(10, 'Legal'),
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
    { id: 'id', numeric: false, disablePadding: false, label: 'Sr. No' },
    { id: 'department', numeric: false, disablePadding: false, label: 'Department' },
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

function DepartmentTableToolbar(props) {
    const { searchQuery, setSearchQuery } = props;

    return (
        <Box sx={{ px: 10, pl: { sm: 2 }, pr: { xs: 1, sm: 1 }, bgcolor: '#f6f6f6' }}>
            <Box sx={{ width: '100%' }} className="lg:inline-flex md:block justify-between align-middle mt-5 mx-4 pb-5">
                <Typography variant="h5" id="utabTitle" component='div' className=' flex align-middle mb-0 pt-2 font-semibold'>
                    Department List
                </Typography>
                <div className='flex justify-end mr-4'>
                    <Button variant='contained' type='submit' sx={{ minWidth: 'fit-content' }} className='flex justify-between py-0 px-6 mr-4'>
                        <i className="ri-user-add-line mr-4" /> Add Department
                    </Button>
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

DepartmentTableToolbar.propTypes = {
    searchQuery: PropTypes.string.isRequired,
    setSearchQuery: PropTypes.func.isRequired,
};

export default function DepartmentTable() {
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
        return row.department.toLowerCase().includes(searchQuery.toLowerCase());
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
                <DepartmentTableToolbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                <TableContainer>
                    <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
                        <User
                            order={order}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                        />
                        <TableBody>
                            {visibleRows.map((row, index) => (
                                <TableRow
                                    hover
                                    key={row.id}
                                    sx={{ cursor: 'pointer' }}
                                    href={`user-details/${row.id}`} // Open tab on the same page
                                >
                                    <TableCell component="th" scope="row" padding="normal">
                                        {row.id}
                                    </TableCell>
                                    <TableCell align="left">{row.department}</TableCell>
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
