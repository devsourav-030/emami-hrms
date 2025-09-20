'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import ApprisalList from "@/views/appraisal/index";

const ApprisalListPage = () => {
    const [rows, setRows] = useState([]);
    const [previousData, setPreviousData] = useState([]);
    const [appraisalLetters, setappraisalLetters] = useState([]);

    const [loading, setLoading] = useState(false);


    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchCurrentAppraiserDetails = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/appraisal/list', {
                    userId: user,
                })

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.apid,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        designation: item.job_title,
                        department: item.department,
                        applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                        status: item.status_name,
                        financialyear: item.financial_year,
                    }))
                    : []

                setRows(mappedData)
                console.log('fetchCurrentAppraiserDetails', mappedData)
            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        const fetchPreviousData = async () => {

            try {
                const response = await axios.post('/api/appraisal/user-previous-years-ratings', {
                    userId: user,
                })

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.apid,
                        year: item.financial_year,
                        ratings: item.rating,
                    }))
                    : []

                // Update the state with the mapped previous data
                setPreviousData(mappedData);

            } catch (error) {
                console.error('Error fetching previous data:', error)
            }
        }

        fetchPreviousData()
        fetchCurrentAppraiserDetails()
    }, [])

    if (loading) {
        return <Loader />
    }

    return (
        <ApprisalList rows={rows} previousData={previousData} appraisalLetters={appraisalLetters} />
    )
}

export default ApprisalListPage;
