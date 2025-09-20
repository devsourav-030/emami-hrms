'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/candidates/index'
import Loader from '@components/loder'


const Positions = ({ openingID, type }) => {


    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchOpenings = async () => {
            setLoading(true)

            try {

                const response = await axios.post('/api/recruitment/openings/candidate/list', {
                    id: openingID,
                    type: type
                });

                const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
                    id: item.candidate_id,
                    candidateName: `${item.prefix} ${item.firstname} ${item.lastname}`,
                    mobile: item.mobile,
                    email: item.email,
                    qualification: item.qualification,
                    expetriance: item.total_experiance,
                    resume: item.cv_file,
                    vacancyno: item.vacancyno,
                    applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                    requisitionStatus: item.status_name,
                    jobId: item.opening_id,
                    status: item.status,
                    is_forrowrded: item.is_forrowrded,

                })) : [];

                setRows(mappedData);


            } catch (error) {
                console.error('Error fetching openings:', error);
            } finally {
                setLoading(false)
            }
        };



        fetchOpenings();

    }, [openingID]);

    if (loading) {
        return <Loader /> // You can customize this loading indicator
    }


    return <Openings rows={rows} openingID={openingID} />
}

export default Positions
