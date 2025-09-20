'use client';
import { useState, useEffect } from 'react';

import axios from 'axios';
import dayjs from 'dayjs';

import Loader from '@components/loder';

import MedicalReimbursement from '@/views/hr/medical-reimbursement/index';

const MedicalReimbursementPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    // Date states
    const [startDate, setStartDate] = useState(dayjs().startOf('month').format('YYYY-MM-DD')); // Default to start of current month
    const [endDate, setEndDate] = useState(dayjs().endOf('month').format('YYYY-MM-DD')); // Default to end of current month

    const fetchUserList = async () => {
        try {
            setLoading(true);

            // API request with date range
            const response = await axios.post('src\app\api\hr\medical-reimbursement\search\route.js', {
                start_date: startDate, 
                end_date: endDate,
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
                console.log(mappedData);
            setRows(mappedData);
        } catch (error) {
            console.error('Error fetching medical reimbursement data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Trigger API call on button click
    const handleSearch = () => {
        fetchUserList();
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <div>
            <MedicalReimbursement rows={rows} />
        </div>
    );
};

export default MedicalReimbursementPage;
