'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Policy from "@/views/hr/policy/categoryindex";

const PolicyPage = () => {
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

                const response = await axios.post('/api/hr/policy/categories')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.polid,
                        category_name: item.category_name,
                        parrent_name: item.parrent_name

                    }))
                    : []

                setRows(mappedData)
            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setLoading(false)
            }
        })();


    }, [])


    if (loading || rows.length < 0) {
        return <Loader />
    }

    return (
        <Policy rows={rows} />
    )
}

export default PolicyPage;
