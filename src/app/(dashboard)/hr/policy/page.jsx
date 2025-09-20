'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import KnoledgeCenter from "@/views/hr/policy/index";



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
                const response = await axios.post('/api/hr/policy')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.polid,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        title: item.title,
                        category: item.category,
                      
                        applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),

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
