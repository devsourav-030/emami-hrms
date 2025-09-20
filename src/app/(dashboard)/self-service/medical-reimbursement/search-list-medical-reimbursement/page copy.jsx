'use client';
import { useState, useEffect } from 'react';

import axios from 'axios';
import dayjs from 'dayjs';

import Loader from '@components/loder';

import MedicalReimbursement from '@/views/hr/medical-reimbursement/index';

const MedicalReimbursementPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);
    const [startDate, setStartDate] = useState(dayjs().startOf('month').format('YYYY-MM-DD')); // Default to start of current month
    const [endDate, setEndDate] = useState(dayjs().endOf('month').format('YYYY-MM-DD')); // Default to end of current month

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'));
        const user = token.username;
        const session = localStorage.getItem('successmsg');

        const fetchUserList = async () => {
            try {
                setLoading(true);

                // API request with date range
                const response = await axios.post('/api/hr/medical-reimbursement/search', {
                    startDate, 
                    endDate,   
                });
                
                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                          id: item.mid,
                          name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                          designantion: item.job_title,
                          department: item.department,
                          amount: item.total_bill_amount,
                          applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                          status: item.status_name,
                          approva_year: item.approva_year,
                      }))
                    : [];
                   
                setRows(mappedData);
                console.log(mappedData);
                return;
                
            } catch (error) {
                console.error('Error fetching medical reimbursement data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserList();
    }, [startDate, endDate]); 
    if (loading) {
        return <Loader />;
    }

    return (
        <MedicalReimbursement
            rows={rows}
            // onDateChange={(start, end) => {
            //     setStartDate(start);
            //     setEndDate(end);
            // }}
        />
    );
};

export default MedicalReimbursementPage;
