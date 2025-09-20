'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import QuarterAddForm from "@/views/self-service/change-quarter-request/QuarterAlterForm";
import Loader from '@components/loder';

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

                // if (response.data.length < 1) {
                //     alert("You have not Alloted any Quarter");
                //     window.history.back();

                //     return;
                // } else {
                //     setRows(response.data[0])
                // }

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

    return <QuarterAddForm ExistingQualter={rows} />
}

export default QuarterAllotmentForm;
