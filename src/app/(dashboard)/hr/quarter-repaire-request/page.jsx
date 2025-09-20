'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Sparsh from "@/views/hr/quarter-repaire-request/index";

const SparshPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/quarter-repaire-request')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.qrid,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        designantion: item.job_title,
                        department: item.department,
                        repaire_name: item.repaire_name,
                        applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                        status: item.status_name,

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
        <Sparsh rows={rows} />
    )
}

export default SparshPage;
