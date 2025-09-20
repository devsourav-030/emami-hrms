'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Sparsh from "@/views/hr/vehicle-requirement/index";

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

                const response = await axios.post('/api/hr/vehicle-requirement')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.vhrid,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        designantion: item.job_title,
                        department: item.department,
                        purpose: item.purpose,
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
