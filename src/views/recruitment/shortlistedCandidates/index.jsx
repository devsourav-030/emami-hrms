import React, { useState } from 'react';
import CandidateTable from '../CandidateTable';  // Import the new RecruitmentOpeningsTable component
import {
    Box, Typography, Link, Card, CardContent, Divider
} from '@mui/material';

// Sorting utility functions
const descendingComparator = (a, b, orderBy) => {
    if (b[orderBy] < a[orderBy]) return -1;
    if (b[orderBy] > a[orderBy]) return 1;
    return 0;
};

const getComparator = (order, orderBy) => {
    return order === 'desc'
        ? (a, b) => descendingComparator(a, b, orderBy)
        : (a, b) => -descendingComparator(a, b, orderBy);
};

const stableSort = (array, comparator) => {
    const stabilizedThis = array.map((el, index) => [el, index]);
    stabilizedThis.sort((a, b) => {
        const order = comparator(a[0], b[0]);
        if (order !== 0) return order;
        return a[1] - b[1];
    });
    return stabilizedThis.map((el) => el[0]);
};

// Dummy data for the table
const rows = [
    {
        id: 1, requisitionCode: 'RC101', jobTitle: 'Software Engineer', candidateName: 'Alice Johnson', status: 'Interview Scheduled', resume: 1,
        mobile: '8765432109', skillSet: 'Product Management, Agile', AddedBy: 'Jane Smith'
    },
    {
        id: 2, requisitionCode: 'RC102', jobTitle: 'Product Manager', candidateName: 'Bob Williams', status: 'Application Submitted', resume: 0,
        mobile: '8765432109', skillSet: 'Product Management, Agile', AddedBy: 'Jane Smith'
    },
    {
        id: 3, requisitionCode: 'RC103', jobTitle: 'Data Analyst', candidateName: 'Charlie Brown', status: 'Offer Extended', resume: 1, mobile: '7654321098',
        skillSet: 'Python, SQL', AddedBy: 'Sarah Connor'
    },
    {
        id: 4, requisitionCode: 'RC104', jobTitle: 'HR Specialist', candidateName: 'Daisy Miller', status: 'Interview Scheduled', resume: 1, mobile: '6543210987',
        skillSet: 'Communication, Recruitment', AddedBy: 'Mike Ross'
    },
    {
        id: 5, requisitionCode: 'RC105', jobTitle: 'Frontend Developer', candidateName: 'Eve Davis', status: 'Hired', resume: 1, mobile: '5432109876',
        skillSet: 'HTML, CSS, JavaScript', AddedBy: 'Rachel Green'
    }

];

export default function EnhancedTable() {
    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('requisitionCode');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchQuery, setSearchQuery] = useState('');

    const handleRequestSort = (event, property) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleChangePage = (event, newPage) => setPage(newPage);

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleSearchChange = (event) => setSearchQuery(event.target.value);

    const filteredRows = rows.filter((row) => {
        return Object.values(row).some((value) =>
            String(value).toLowerCase().includes(searchQuery.toLowerCase())
        );
    });

    const visibleRows = stableSort(filteredRows, getComparator(order, orderBy))
        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <>
            <Box sx={{ width: '100%' }} className="inline-flex justify-center align-middle mt-5 mb-10" >

                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'primary'}>
                            All Candidates
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div">
                            16
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'seconadary'}>
                            Shortlisted Candidates
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div">
                            10
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold text-amber-500' >
                            Selected Candidates
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div">
                            4
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'error'}>
                            Rejected Candidates
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div" >
                            2
                        </Typography>
                    </CardContent>
                </Card>
            </Box>
            <CandidateTable
                tableTitle={'Shortlisted & Selected Candidates'}
                order={order}
                orderBy={orderBy}
                handleRequestSort={handleRequestSort}
                rows={visibleRows}
                page={page}
                rowsPerPage={rowsPerPage}
                handleChangePage={handleChangePage}
                handleChangeRowsPerPage={handleChangeRowsPerPage}
                searchQuery={searchQuery}
                handleSearchChange={handleSearchChange}
            />
        </>

    );
}
