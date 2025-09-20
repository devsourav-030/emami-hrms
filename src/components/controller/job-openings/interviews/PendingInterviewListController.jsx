'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/interviews/pendingindex'
import Loader from '@components/loder'


const Positions = () => {


    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username

        const fetchOpenings = async () => {
            try {

                const response = await axios.post('/api/recruitment/openings/interview/pending-list', {
                    userId: user,
                });

                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.interview_shedule_id,
                    vacancyno: item.vacancyno,
                    job_title: item.job_title,
                    interview_name: item.interview_name,
                    round: item.round,
                    interview_date_time: dayjs(item.interview_date_time).format('DD/MM/YYYY HH:mm:ss'),
                    status: item.status_name,
                    candidate_id: item.candidate_id,
                    interview_id: item.interview_id,
                    jobID: item.jobID,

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
