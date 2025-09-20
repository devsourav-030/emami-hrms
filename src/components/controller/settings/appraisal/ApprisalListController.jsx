'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Appraisal from "@/views/settings/appraisal/index";

const AppraisalPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/settings/appraisal/list')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.aprconid,
                        financial_year: item.financial_year,
                        period_name: item.period_name,
                        apprisal_mode_name: item.mode_name,
                        apprisal_status_name: item.apprisal_status_name,
                        apprisal_process_status_name: item.apprisal_process_status_name,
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
        <Appraisal rows={rows} />
    )
}

export default AppraisalPage;
