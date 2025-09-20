'use client'
import React, { useState, useEffect } from 'react';

import { Box, Typography, Link, Card, CardContent, Divider, Button } from '@mui/material';

import DialogModal from '@components/dialog/dialog';

import OpeningTable from '@views/recruitment/RecruitmentOpeningsTable'
import AddOpeningPage from '@components/controller/job-openings/opening-form/addForm'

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


export default function EnhancedTable({ rows }) {
    const [order, setOrder] = useState('desc');
    const [orderBy, setOrderBy] = useState('applied_on');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchQuery, setSearchQuery] = useState('');

    const [totalOpeningCounter, settotalOpeningCounter] = useState([]);
    const [totalApprovedOpening, setTotalApprovedOpening] = useState([]);
    const [totalRejectedOpening, setTotalRejectedOpening] = useState([]);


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

    /*  const filteredRows = rows.filter((row) => {
         return Object.values(row).some((value) =>
             String(value).toLowerCase().includes(searchQuery.toLowerCase())
         );
     }); */
    const filteredRows = rows.filter((row) => {
        return Object.values(row).some((value) =>
            String(value).toLowerCase().includes(searchQuery.toLowerCase())
        );
    });

    const visibleRows = stableSort(filteredRows, getComparator(order, orderBy))
        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);




    return (
        <>
            {/*  <Box sx={{ width: '100%' }} className="inline-flex justify-center align-middle mt-5 mb-10" >
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'primary'}>
                            Openings / Positions
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div" >
                            {totalOpeningCounter}
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'seconadary'}>
                            Approved Requisition
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div">
                            {totalApprovedOpening}
                        </Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: '20%' }} className='me-5'>
                    <CardContent className='text-center'>
                        <Typography gutterBottom className='text-xl font-bold' color={'error'}>
                            Rejected Requisition
                        </Typography>
                        <Divider className='my-5' />
                        <Typography variant="h5" component="div">
                            {totalRejectedOpening}
                        </Typography>
                    </CardContent>
                </Card>
            </Box> */}
            <OpeningTable
                tableTitle={'Openings / Positions'}
                order={order}
                orderBy={orderBy}
                handleRequestSort={handleRequestSort}
                count={rows.length}
                rows={visibleRows}
                page={page}
                rowsPerPage={rowsPerPage}
                handleChangePage={handleChangePage}
                handleChangeRowsPerPage={handleChangeRowsPerPage}
                searchQuery={searchQuery}
                handleSearchChange={handleSearchChange}
                actionButton={(
                    <DialogModal triggerLabel='Add New Recruitment' modalTitle=' ' saveButonText=' ' iconClassName='ri-add-circle-line me-2'>
                        <AddOpeningPage />
                    </DialogModal>
                )}

            />
        </>

    );
}
