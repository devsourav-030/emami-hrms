'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import TravellReimbursement from "@/views/self-service/travel-expense/approval";

const TravellReimbursementApprovalPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/self-service/travelling-expenses/approval/', {
                    userId: user,
                })

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.module_item_id,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        designantion: item.job_title,
                        department: item.department,
                        amount: item.total_amount,
                        from_date: dayjs(item.from_date).format('DD/MM/YYYY'),
                        to_date: dayjs(item.to_date).format('DD/MM/YYYY'),
                        applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                        status: item.status_name,
                        approval_id: item.approval_id,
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
        <TravellReimbursement rows={rows} PageTitle="Pending Travelling Expense List" />
    )
}

export default TravellReimbursementApprovalPage;
