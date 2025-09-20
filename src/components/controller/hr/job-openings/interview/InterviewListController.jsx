'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/interviews/HR/index'
import Loader from '@components/loder'


const Positions = () => {


    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchOpenings = async () => {
            try {

                const response = await axios.get('/api/recruitment/openings/interview/HR/list');

                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.interview_id,
                    vacancyno: item.vacancyno,
                    job_title: item.job_title,
                    interview_name: item.interview_name,
                    round: item.round,
                    interview_date_time: dayjs(item.interview_date_time).format('DD/MM/YYYY HH:mm:ss'),
                    status: item.status_name,
                    jobId: item.job_req_id

                })) : [];

                setRows(mappedData);

            } catch (error) {
                console.error('Error fetching openings:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchOpenings();

    }, []);

    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }

    return <Openings rows={rows} />
}

export default Positions
