import * as React from 'react';
import PropTypes from 'prop-types';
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
function createData(id, Gender_Code, Gender, Description) {
    return { id, Gender_Code, Gender, Description };
}

const handleEdit = (index) => {
    console.log(`Editing row ${index}`);
};

// Updated rows with demo data
const rows = [
    createData(1, 'M', 'Male',),
    createData(2, 'F', 'Female',),
    createData(3, 'O', 'Others',),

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
    { id: 'Gender_Code', numeric: false, disablePadding: false, label: 'Gender Code' },
    { id: 'Gender', numeric: false, disablePadding: false, label: 'Gender' },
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

                        padding={headCell.disablePadding ? 'none' : 'normal'}
                        sortDirection={orderBy === headCell.id ? order : false}
                        className={`text-white text-center
                            `}
                    >
                        <TableSortLabel
                            active={orderBy === headCell.id}
                            direction={orderBy === headCell.id ? order : 'asc'}
                            onClick={createSortHandler(headCell.id)}
                            className='text-white text-center'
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

function GenderTableToolbar(props) {
    const { searchQuery, setSearchQuery } = props;

    return (
        <Box sx={{ px: 10, pl: { sm: 2 }, pr: { xs: 1, sm: 1 }, bgcolor: '#f6f6f6' }}>
            <Box sx={{ width: '100%' }} className="lg:inline-flex md:block justify-between align-middle mt-5 mx-4 pb-5">
                <Typography variant="h5" id="utabTitle" component='div' className=' flex align-middle mb-0 pt-2 font-semibold'>
                    Gender List
                </Typography>
                <div className='flex justify-end mr-4'>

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

GenderTableToolbar.propTypes = {
    searchQuery: PropTypes.string.isRequired,
    setSearchQuery: PropTypes.func.isRequired,
};

export default function GenderTable() {


    return (
        <Box sx={{ width: '100%' }}>
            
        </Box >
    );
}
