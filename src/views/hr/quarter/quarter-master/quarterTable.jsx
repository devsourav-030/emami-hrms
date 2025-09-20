import React, { useState, useEffect } from 'react';

import axios from 'axios'
import {
    Box,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    TableContainer,
    Typography,
    Button, ButtonGroup, IconButton, Tooltip
} from '@mui/material';

import Loader from '@components/loder';
import DialogModal from '@components/dialog/dialog';
import QuaterHistory from '@components/controller/hr/quarter-master/quarterHistory'

const MuiTable = ({ BuildingId, colonyID }) => {
    const [QuarterData, setQuarterData] = React.useState([]);
    const [loading, setLoading] = React.useState(false);

    const getQuaterList = async (BuildingId, colonyID) => {
        try {
            setLoading(true);
            const response = await axios.post('/api/hr/quarter-master/get-quarter-list-by-building', { BuildingId, colonyID });

            const mappedData = Array.isArray(response.data)
                ? response.data.map(item => ({
                    id: item.quater_id,
                    quater_name: item.quater_name,
                    floor_name: item.floor_name,
                    employee_id: item.employee_id,
                    is_vacent: item.is_vacent,
                    employee_name: item.employee_name,
                    job_title: item.job_title,
                    is_active: item.is_active,
                }))
                : []


            setQuarterData(mappedData)


        } catch (error) {
            console.error('Error fetching openings:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getQuaterList(BuildingId, colonyID);
    }, [BuildingId, colonyID]);


    const handleActiveStatus = (id, newStatus) => async () => {
        try {
            setLoading(true);
            const response = await axios.post('/api/hr/quarter-master/update-quarter-status', { id: id, is_active: newStatus });
            console.log(response.data);
            if (response.data.success) {
                getQuaterList(BuildingId, colonyID); // updateQuaterList was not defined, use getQuaterList
            } else {
                console.error('Failed to update status:', response.data.message);
            }
        } catch (error) {
            console.error('Error updating status:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className='p-4'>
            <Typography variant="h5" align="left" gutterBottom className='text-lg font-medium text-primary'>
                Quarter Details
            </Typography>
            {loading ? (
                <Loader />
            ) : (
                <TableContainer component={Paper} sx={{ margin: 'auto', mt: 4 }}>
                    <Table>
                        <TableHead className='bg-primary text-white'>
                            <TableRow>
                                <TableCell className='text-white'>Q No</TableCell>
                                <TableCell className='text-white'>Floor No</TableCell>
                                <TableCell className='text-white'>Name</TableCell>
                                <TableCell className='text-white'>Designation</TableCell>
                                <TableCell className='text-white'>SAP ID</TableCell>
                                <TableCell className='text-white'>Vacant</TableCell>
                                {/* <TableCell className='text-white'>Status</TableCell> */}
                                <TableCell align='right' className='text-white'>Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {QuarterData?.map((row, index) => (
                                <TableRow key={index} className={row.is_active == '0' ? 'bg-red-100' : 'bg-white'}>
                                    <TableCell>{row.quater_name}</TableCell>
                                    <TableCell>{row.floor_name}</TableCell>
                                    <TableCell>{row.employee_name || 'N/A'}</TableCell>
                                    <TableCell>{row.job_title || 'N/A'}</TableCell>
                                    <TableCell>{row.employee_id || 0}</TableCell>
                                    <TableCell align='center'>{row.is_vacent === 'N' ? (<i style={{ fontSize: '20px' }} className='ri-home-4-fill text-center' />) : (<i style={{ fontSize: '20px' }} className='ri-home-2-line text-center' />)}</TableCell>
                                    {/* <TableCell>{row.is_active == '1' ? (<i style={{ fontSize: '20px' }} className='ri-checkbox-circle-fill text-green-500 text-center' />) : (<i style={{ fontSize: '20px' }} className='ri-close-circle-fill text-red-600 text-center' />)}</TableCell> */}
                                    <TableCell className='flex flex-wrap justify-end'>
                                        <ButtonGroup
                                            disableElevation
                                            variant="contained"
                                            aria-label="Disabled button group"
                                            className='bg-white'
                                        >
                                            <Tooltip title={row.is_active == '0' ? 'In Active' : 'Active'} placement="top">
                                                <IconButton>
                                                    <i
                                                        style={{ fontSize: '20px' }}
                                                        onClick={handleActiveStatus(row.id, row.is_active == '0' ? '1' : '0')}
                                                        className={row.is_active == '0' ? 'ri-close-circle-fill text-red-600 text-center' : 'ri-checkbox-circle-fill text-green-500 text-center'}
                                                    />
                                                </IconButton>
                                            </Tooltip>
                                            {row.is_vacent == 'Y' || row.is_vacent == '' ? (
                                                <Tooltip title="Add Allotment" placement="top">
                                                    <IconButton aria-label="Add Allotment" className='text-primary hover:text-purple-600'><i className='ri-user-add-line' /></IconButton>
                                                </Tooltip>
                                            ) : ''}
                                            <Tooltip title="View History" placement="top">
                                                <IconButton aria-label="History" className='text-purple-800 hover:text-purple-600'>
                                                    <i className='ri-history-line' />
                                                    <DialogModal triggerLabel='' modalTitle=' ' saveButonText=' ' iconClassName='ri-history-line me-2'>
                                                        <QuaterHistory quaterId={row.id} />
                                                    </DialogModal>
                                                </IconButton>
                                            </Tooltip>
                                            {row.is_vacent == 'N' ? (
                                                <Tooltip title="Release Allotment" placement="top">
                                                    <IconButton ria-label="Release" className="text-red-700 hover:text-red-900 ">
                                                        <i className='ri-door-open-line' /></IconButton>
                                                </Tooltip>
                                            ) : ''}
                                        </ButtonGroup>
                                    </TableCell>
                                </TableRow>
                            ))}

                        </TableBody>
                    </Table>
                </TableContainer >
            )}
        </Box>
    );
};

export default MuiTable;
