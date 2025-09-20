'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import KnoledgeCenter from "@/views/hr/knowledge-centre/index";

const getStatusValue = (status) => {
    switch (status) {
        case 0:
            return "Inactive"; // Status 0: Pending
        case 1:
            return "Active"; // Status 1: Approved
        default:
            return "Inactive"; // Default case for other statuses
    }
};

const KnoledgeCenterPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/knowledge-centre')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.knid,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        title: item.title,
                        category: item.category,
                        applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                        status: getStatusValue(item.is_active),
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
        <KnoledgeCenter rows={rows} />
    )
}

export default KnoledgeCenterPage;
