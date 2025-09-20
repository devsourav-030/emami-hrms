'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import NoticeBoard from "@/views/notice-board/index";

const NoticeBoardPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/notice-board/categories/get-Parrent-Category')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.nid,
                        title: item.title,
                        category_image: item.category_image,
                        created_on: dayjs(item.created_time).format('DD/MM/YYYY'),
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
        <NoticeBoard knoledgeItems={rows} />
    )
}

export default NoticeBoardPage;
