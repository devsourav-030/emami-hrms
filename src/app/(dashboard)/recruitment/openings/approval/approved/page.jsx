'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/openings/approval/index'
import Loader from '@components/loder'


const Positions = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchOpenings = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData')
                const parsedData = JSON.parse(tokenData);
                const username = parsedData.username;
                const response = await axios.post('/api/recruitment/openings/approved', { userId: username });

                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.module_item_id,
                    requisitionCode: item.vacancyno,
                    jobTitle: item.job_title,
                    raisedBy: `${item.prefix} ${item.firstname} ${item.lastname}`,
                    branch_name: item.business_unit,
                    department_name: item.department,
                    section_name: item.section,
                    applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                    requisitionStatus: item.status_name,
                    approval_id: item.approval_id,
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


    return <Openings rows={rows} PageTitle="Approved Job Openings" />
}

export default Positions
