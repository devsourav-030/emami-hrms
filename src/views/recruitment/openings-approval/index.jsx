'use client'
import React, { useState, useEffect } from 'react';

import { Box, Typography, Link, Card, CardContent, Divider, Button } from '@mui/material';
import axios from 'axios';

// import OpeningTable from '../../recruitment/RecruitmentOpeningsTable';  // Import the new RecruitmentOpeningsTable component
import OpeningTable from '@views/recruitment/openings-approval/RecruitmentOpeningsTable';  // Import the new RecruitmentOpeningsTable component

import Loader from '@components/loder'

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


export default function EnhancedTable() {
    const [order, setOrder] = useState('asc');
    const [orderBy, setOrderBy] = useState('requisitionCode');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchQuery, setSearchQuery] = useState('');
    const [rows, setRows] = useState([]);
    const [totalOpeningCounter, settotalOpeningCounter] = useState([]);
    const [totalApprovedOpening, setTotalApprovedOpening] = useState([]);
    const [totalRejectedOpening, setTotalRejectedOpening] = useState([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchOpenings = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData')
                const parsedData = JSON.parse(tokenData);
                const username = parsedData.username;
                const response = await axios.post('/api/recruitment/openings-approval/approval-opening-list', { username });

                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.id,
                    requisitionCode: item.vacancyno,
                    jobTitle: item.job_title,
                    requisitionStatus: mapRequisitionStatus(item.status),
                    raisedBy: item.firstname + ' ' + item.lastname,
                    bunit_name: item.bunit_name,
                    department_name: item.department_name,
                    section_name: item.section_name,
                    hr_approved_user: item.hr_approved_user,
                    requisitionStatusCode: item.status,
                })) : [];

                setRows(mappedData);


            } catch (error) {
                console.error('Error fetching openings:', error);
            } finally {
                setLoading(false)
            }
        };

        const fetchOpeningCounter = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData')
                const parsedData = JSON.parse(tokenData);
                const username = parsedData.username;
                const response = await axios.post('/api/recruitment/opening-counter', { username }); // Adjust the API URL as needed
                const CounterValue = response.data[0];

                settotalOpeningCounter(CounterValue.total_openings);
                setTotalApprovedOpening(CounterValue.approved_openings);
                setTotalRejectedOpening(CounterValue.rejected_openings);
            } catch (error) {
                console.error('Error fetching Department list:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchOpenings();
        fetchOpeningCounter();
    }, []);


    const mapRequisitionStatus = (status) => {
        switch (status) {
            case 0:
                return 'New Request';
            case 1:
                return 'Approved';
            case 2:
                return 'Closed';
            case 3:
                return 'Rejected';
            case 4:
                return 'Processing';
            default:
                return 'Unknown';
        }
    };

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


    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    return (
        <>
            {/*   <Box sx={{ width: '100%' }} className="inline-flex justify-center align-middle mt-5 mb-10" >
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
                actionButton=""

            />
        </>

    );
}
