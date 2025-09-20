'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import MedicalReimbursement from "@/views/hr/lta-reimbursement/index";

const MedicalReimbursementPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/lta-reimbursement')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.ltaid,
                        request_id: item.request_id,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        designantion: item.job_title,
                        department: item.department,
                        amount: item.amount,
                        place_name: item.place_name,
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
        <MedicalReimbursement rows={rows} />
    )
}

export default MedicalReimbursementPage;
