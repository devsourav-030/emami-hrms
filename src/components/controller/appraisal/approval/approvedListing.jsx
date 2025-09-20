'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import ApprisalList from "@/views/appraisal/approval/listIndex";

const ApprisalListPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/appraisal/approved', {
                    userId: user,
                })

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.apprisal_id,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        designantion: item.job_title,
                        department: item.department,
                        applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                        status: item.status_name,
                        approval_id: item.approval_id,
                        approval_role: item.approval_role,
                        financial_year: item.financial_year,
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
        <ApprisalList rows={rows} pageTitle="Approved Appraisal" />
    )
}

export default ApprisalListPage;
