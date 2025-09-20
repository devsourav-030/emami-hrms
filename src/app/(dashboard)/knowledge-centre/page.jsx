'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import KnoledgeCenter from "@/views/knowledge-centre/index";

const KnoledgeCenterPage = () => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchKnowledgeCentreCat = async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/knowledge-centre/categories/public-categories')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.knid,
                        title: item.title,
                        category_image: item.category_image,
                        site_url: item.site_url,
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

        fetchKnowledgeCentreCat()
    }, [])

    if (loading) {
        return <Loader />
    }

    return (
        <KnoledgeCenter knoledgeItems={rows} pageTitle='Knowledge Center' />
    )
}

export default KnoledgeCenterPage;
