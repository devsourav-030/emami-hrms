'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Sparsh from "@/views/hr/travel-expense/index";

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

                const response = await axios.post('/api/hr/travel-expense')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.travell_exp_id,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        designantion: item.job_title,
                        department: item.department,
                        amount: item.total_amount,
                        from_date: dayjs(item.from_date).format('DD/MM/YYYY'),
                        to_date: dayjs(item.to_date).format('DD/MM/YYYY'),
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
