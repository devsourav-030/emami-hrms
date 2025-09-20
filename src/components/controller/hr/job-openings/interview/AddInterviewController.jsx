'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/interviews/HR/addInterview'
import Loader from '@components/loder'


const Positions = ({ jobID, candidateId }) => {


    const [jobLists, setjobLists] = useState([]);
    const [interViewers, setinterViewers] = useState([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchOpenings = async () => {
            setLoading(true);

            try {

                const response = await axios.post('/api/recruitment/openings/interview/HR/get-openings-for-interview');

                if (response.data.success) {


                    const jobMapp = Array.isArray(response.data.jobData)
                        ? response.data.jobData.map(item => ({
                            id: item.id,
                            label: `${item.vacancyno} (${item.job_title})`
                        }))
                        : []

                    setjobLists(jobMapp);

                    const mappedData = Array.isArray(response.data.employeeLists)
                        ? response.data.employeeLists.map(item => ({
                            id: item.emp_sap_id,
                            label: `${item.prefix} ${item.firstname} ${item.lastname} (${item.emp_sap_id})`
                        }))
                        : []

                    setinterViewers(mappedData);

                } else {

                }

            } catch (error) {
                console.error('Error fetching openings:', error);
            } finally {
                setLoading(false)
            }
        };



        fetchOpenings();

    }, []);

    if (loading || jobLists.length < 0 || interViewers.length < 0) {
        return <Loader />
    }


    return <Openings jobLists={jobLists} interViewers={interViewers} />
}

export default Positions
