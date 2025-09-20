import React, { useState } from 'react';

// import { Box, Typography, Link, Card, CardContent, Divider, Button } from '@mui/material';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';

import ApproveReqTable from '../RecruitmentOpeningsTable';  // Import the new RecruitmentOpeningsTable component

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

    { id: 1, requisitionCode: 'RC123', jobTitle: 'Software Engineer', requisitionStatus: 'Open', raisedBy: 'John Doe', noOfPositions: 5, filledPositions: 3 },
    { id: 2, requisitionCode: 'RC456', jobTitle: 'Product Manager', requisitionStatus: 'Closed', raisedBy: 'Jane Smith', noOfPositions: 2, filledPositions: 2 },
    { id: 3, requisitionCode: 'RC789', jobTitle: 'Data Analyst', requisitionStatus: 'Open', raisedBy: 'Mike Johnson', noOfPositions: 3, filledPositions: 1 },
    { id: 4, requisitionCode: 'RC101', jobTitle: 'UX Designer', requisitionStatus: 'Open', raisedBy: 'Emily Davis', noOfPositions: 4, filledPositions: 2 },
    { id: 5, requisitionCode: 'RC102', jobTitle: 'DevOps Engineer', requisitionStatus: 'Closed', raisedBy: 'Michael Brown', noOfPositions: 3, filledPositions: 3 },
    { id: 6, requisitionCode: 'RC103', jobTitle: 'Marketing Specialist', requisitionStatus: 'Pending', raisedBy: 'Sarah Lee', noOfPositions: 2, filledPositions: 0 },
    { id: 7, requisitionCode: 'RC104', jobTitle: 'HR Manager', requisitionStatus: 'Open', raisedBy: 'David Miller', noOfPositions: 1, filledPositions: 0 },
    { id: 8, requisitionCode: 'RC105', jobTitle: 'Full Stack Developer', requisitionStatus: 'Open', raisedBy: 'Anna Wilson', noOfPositions: 6, filledPositions: 4 },
    { id: 9, requisitionCode: 'RC106', jobTitle: 'Project Coordinator', requisitionStatus: 'Closed', raisedBy: 'Chris Evans', noOfPositions: 3, filledPositions: 3 },
    { id: 10, requisitionCode: 'RC107', jobTitle: 'QA Engineer', requisitionStatus: 'Pending', raisedBy: 'Sophia Garcia', noOfPositions: 4, filledPositions: 1 },
    { id: 11, requisitionCode: 'RC108', jobTitle: 'Content Writer', requisitionStatus: 'Open', raisedBy: 'Olivia Martinez', noOfPositions: 5, filledPositions: 2 },
    { id: 12, requisitionCode: 'RC109', jobTitle: 'IT Support Specialist', requisitionStatus: 'Closed', raisedBy: 'Benjamin Harris', noOfPositions: 3, filledPositions: 3 },
    { id: 13, requisitionCode: 'RC110', jobTitle: 'Graphic Designer', requisitionStatus: 'Open', raisedBy: 'Ava Clark', noOfPositions: 2, filledPositions: 1 },
    { id: 14, requisitionCode: 'RC111', jobTitle: 'Business Analyst', requisitionStatus: 'Open', raisedBy: 'Ethan Scott', noOfPositions: 4, filledPositions: 2 },
    { id: 15, requisitionCode: 'RC112', jobTitle: 'Customer Service Manager', requisitionStatus: 'Closed', raisedBy: 'Liam Turner', noOfPositions: 3, filledPositions: 3 }

];



export default function ApprovedReq() {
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


    const [reqstat, setReqstat] = React.useState('');

    const handleChange = (event) => {
        setReqstat(event.target.value);
    };

    const Approved = 'Approved';
    const Closed = 'Closed';
    const Completed = 'Completed';
    const InProcess = 'In Process';
    const OnHold = 'On Hold';

    return (
        <>
            <Box className=' flex justify-end mb-5'>
                <FormControl sx={{ minWidth: 320 }}>
                    <InputLabel id="demo-simple-select-label">Requisitions Status</InputLabel>
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={reqstat}
                        defaultValue='Approved'
                        label="Requisitions Status"
                        onChange={handleChange}
                    >
                        <MenuItem value={Approved}>Approved</MenuItem>
                        <MenuItem value={Closed}>Closed</MenuItem>
                        <MenuItem value={Completed}>Completed</MenuItem>
                        <MenuItem value={InProcess}>In Process</MenuItem>
                        <MenuItem value={OnHold}>On Hold</MenuItem>
                    </Select>
                </FormControl>
            </Box >
            <ApproveReqTable
                tableTitle={'Approved Requisitions'}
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
                actionButton={null}
            />
        </>

    );
}
