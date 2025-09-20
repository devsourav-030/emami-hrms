'use client'

// Next Imports
import { useState, useEffect } from 'react';

import dynamic from 'next/dynamic';

import axios from 'axios'

import Loader from '@components/loder'


import Jobs from '@views/jobs'

const JobPage = () => {

    const [datapost, setDataPost] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)

            try {
                const response = await axios.post('/api/jobs');

                setDataPost(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }

        }

        fetchData();
    }, []);

    if (loading) {
        return <div className="spinner"></div>;  // Display a spinner instead of "Loading..."
    }

    return <Jobs mode={datapost} />;
}

export default JobPage
