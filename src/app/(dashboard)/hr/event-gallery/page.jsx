'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import HrEventIndex from "@/views/hr/event-gallery/eventindex";



const NoticeBoardPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        ;

        (async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/event-gallery/gallery')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.egid,
                        event_title: item.title,
                    }))
                    : []

                setRows(mappedData)
                console.log(rows)
            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setLoading(false)
            }
        })();


    }, [])


    if (loading || rows.length < 1) {
        return <Loader />
    }

    return (
        <HrEventIndex rows={rows} />
    )
}

export default NoticeBoardPage;
