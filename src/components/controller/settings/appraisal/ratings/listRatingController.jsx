'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import AppraisalRattings from "@/views/settings/appraisal/ratings/index";

const AppraisalRattingsPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/settings/appraisal/ratings')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.rating_id,
                        rating_name: item.rating_name

                    }))
                    : []

                setRows(mappedData)
            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchUserList()
    }, [])

    if (loading) {
        return <Loader />
    }

    return (
        <AppraisalRattings rows={rows} />
    )
}

export default AppraisalRattingsPage;
