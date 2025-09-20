'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import {
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    TableContainer
} from '@mui/material';


import Loader from '@components/loder'


const HRQuarterHistoryPage = ({ quaterId }) => {
    const appid = quaterId;
    const [quarterHistory, setQuarterHistory] = useState([]);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                setLoading(true);
                const response = await axios.post('/api/hr/quarter-master/get-quarter-history', { QuaterID: appid });

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        quater_name: item.quater_name,
                        type: item.type,
                        employee_id: item.employee_id,
                        created_by: item.created_by,
                        created_time: item.created_time,
                        modified_time: item.modified_time
                    }))
                    : [];

                setQuarterHistory(mappedData);

            } catch (error) {
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [appid]);

    if (loading) {
        return <Loader />
    }


    return <div>
        {loading ? (
            <Loader />
        ) : (
            <TableContainer component={Paper} sx={{ margin: 'auto', mt: 4 }}>
                <Table>
                    <TableHead className='bg-primary text-white'>
                        <TableRow>
                            <TableCell className='text-white'>Quater No.</TableCell>
                            <TableCell className='text-white'>Employee ID</TableCell>
                            <TableCell className='text-white'>Type</TableCell>
                            <TableCell className='text-white'>Issued By</TableCell>
                            <TableCell className='text-white'>Aloatment Date</TableCell>
                            <TableCell className='text-white'>Realesed Date</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {quarterHistory?.map((row, index) => (
                            <TableRow key={index}>
                                <TableCell>{row.quater_name}</TableCell>
                                <TableCell>{row.employee_id}</TableCell>
                                <TableCell>{row.type}</TableCell>
                                <TableCell>{row.created_by}</TableCell>
                                <TableCell>{row.created_time}</TableCell>
                                <TableCell>{row.modified_time}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        )}
    </div>
}

export default HRQuarterHistoryPage;
