'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import EventGallery from "@/views/event-gallery/index";

const EventGalleryPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchUserList = async () => {
            try {
                setLoading(true);
                const response = await axios.post('/api/hr/event-gallery/gallery')

                console.log(response.data);

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.egid,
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
        <EventGallery events={rows} />

    )
}

export default EventGalleryPage;
