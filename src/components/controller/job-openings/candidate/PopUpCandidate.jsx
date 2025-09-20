'use client'
import React, { useState, useEffect } from 'react';

import dynamic from 'next/dynamic'

import axios from 'axios'

import dayjs from 'dayjs'

// Component Imports
import Openings from '@/views/recruitment/candidates/popup'
import Loader from '@components/loder'


const Positions = ({ openingID }) => {


    const [All, setAll] = useState(0);
    const [SELECTED, setSELECTED] = useState(0);
    const [HOLD, setHOLD] = useState(0);
    const [REJECTED, setREJECTED] = useState(0);
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchOpenings = async () => {
            setLoading(true)

            try {

                const response = await axios.post('/api/recruitment/openings/candidate/count', { id: openingID });

                if (response.data.success) {
                    setAll(response.data.allCandidate[0].total);
                    setSELECTED(response.data.sortlisted[0].total);
                    setHOLD(response.data.hold[0].total);
                    setREJECTED(response.data.rejected[0].total);
                }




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


    return <Openings openingID={openingID} allCount={All} ApproveCount={SELECTED} holdCount={HOLD} rejectedCount={REJECTED} />
}

export default Positions
