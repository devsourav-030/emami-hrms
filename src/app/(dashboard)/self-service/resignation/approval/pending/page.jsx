'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Resignation from "@/views/self-service/resignation/approval/index";

const ResignationApprovalPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/self-service/resignation/approval', {
                    userId: user,
                })

                console.log(response.data);

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.module_item_id,
                        fullName: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        employeeCode: item.employee_id,
                        designation: item.job_title,
                        department: item.department,
                        lastWorkingDay: dayjs(item.last_working_day).format("DD/MM/YYYY"),
                        request_release_date: dayjs(item.request_release_date).format("DD/MM/YYYY"),
                        status: item.status_name,
                        created_time: dayjs(item.created_time).format("DD/MM/YYYY"),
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
        <Resignation rows={rows} PageTitle="Pending Resignations" />
    )
}

export default ResignationApprovalPage;
