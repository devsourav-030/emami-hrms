'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import NoticeBoard from "@/views/hr/notice-board/categoryindex";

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

                const response = await axios.post('/api/hr/notice-board/categories')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.nid,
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
    

    if (loading || rows.length < 1) {
        return <Loader />
    }

    return (
        <NoticeBoard rows={rows} />
    )
}

export default NoticeBoardPage;
