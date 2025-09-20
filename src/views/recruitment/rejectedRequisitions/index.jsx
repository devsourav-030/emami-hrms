import React, { useState } from 'react';
import RejectedTable from '../RecruitmentOpeningsTable';  // Fixed import statement
import { Box, Typography, Link, Card, CardContent, Divider, Button } from '@mui/material';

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
    // ... (remaining dummy data)
];

export default function RejectedReq() {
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
        <RejectedTable
            tableTitle={'Rejected Requisitions'}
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
    );
}
