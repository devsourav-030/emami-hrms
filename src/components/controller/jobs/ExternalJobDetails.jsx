'use client'

// Next Imports
import { useState, useEffect } from 'react';

import dynamic from 'next/dynamic';
import { useParams } from 'next/navigation';

import axios from 'axios'

// Component Imports
import JobDetails from '@/views/jobs/JobDetails'

import Loader from '@/components/loder';

const Job = ({ jobID }) => {
    const [loading, setLoading] = useState(false)
    const [datapost, setDataPost] = useState([])

    useEffect(() => {
        setLoading(true);

        const fetchData = async () => {
            try {
                const response = await axios.post(`/api/jobs/job-details`, { jobID: jobID });

                setDataPost(response.data[0]);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }

        }

        fetchData();
    }, [jobID]);

    if (loading || datapost.length < 1) {
        return <Loader />;  // Display a spinner instead of "Loading..."
    }

    return <JobDetails mode={datapost} />
}

export default Job
