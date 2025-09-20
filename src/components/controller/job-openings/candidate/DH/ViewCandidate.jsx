'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@views/recruitment/candidates/DH/ViewDetails'
import Loader from '@components/loder'


const Positions = ({ candidateId }) => {


    const [candidateData, setcandidateData] = useState([]);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchOpenings = async () => {
            try {

                const response = await axios.post('/api/recruitment/openings/candidate/view-details', { id: candidateId });

                if (response.status === 200) {
                    setcandidateData(response.data[0]);

                } else {

                }


            } catch (error) {
                console.error('Error fetching openings:', error);
            } finally {
                setLoading(false)
            }
        };



        fetchOpenings();

    }, [candidateId]);

    if (loading || candidateData.length < 1) {
        return <Loader /> // You can customize this loading indicator
    }


    return <Openings candidateData={candidateData} />
}

export default Positions
