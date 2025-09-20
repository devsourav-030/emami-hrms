'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import Loader from '@components/loder';

import QuarterAddForm from "@/views/self-service/quarter-request/QuarterAddForm";

const QuarterAllotmentForm = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");


        const checkQualterAloted = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/usesr-quarter-aloatment', {
                    userId: user,
                })

                /*  if (response.data.length > 0) {
                     alert("Quarter already alloted to you.");
                     window.location.reload();
 
                     return;
                 } */

            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        checkQualterAloted()
    }, [])

    if (loading) {
        return <Loader />
    }


    return <QuarterAddForm />
}

export default QuarterAllotmentForm;
