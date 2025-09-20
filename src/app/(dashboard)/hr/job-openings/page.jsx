'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Sparsh from "@/views/hr/advance-requisition/index";

// Component Imports
import Openings from '@/views/hr/job-openings'


const Positions = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchOpenings = async () => {
            try {
                const tokenData = localStorage.getItem('tokenData')
                const parsedData = JSON.parse(tokenData);
                const username = parsedData.username;
                const response = await axios.post('/api/hr/openings');

                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.id,
                    requisitionCode: item.vacancyno,
                    jobTitle: item.job_title,
                    raisedBy: `${item.prefix} ${item.firstname} ${item.lastname}`,
                    branch_name: item.bunit_name,
                    department_name: item.department_name,
                    section_name: item.section_name,
                    no_of_vacancy: item.no_of_vacancy,
                    candidate_count: item.candidate_count,
                    applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                    requisitionStatus: item.status_name,
                    status: item.status,
                })) : [];

                setRows(mappedData);


            } catch (error) {
                console.error('Error fetching openings:', error);
            } finally {
                setLoading(false)
            }
        };



        fetchOpenings();

        // fetchOpeningCounter();
    }, []);


    return <Openings rows={rows} />
}

export default Positions
