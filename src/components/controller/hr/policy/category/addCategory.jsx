'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import Policy from "@/views/hr/policy/addCategory";

const PolicyPage = () => {
    const [categories, setcategories] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        ;

        (async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/policy/categories/get-Parrent-Category')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.polid,
                        label: item.title,


                    }))
                    : []

                setcategories(mappedData)
            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setLoading(false)
            }
        })();


    }, [])


    if (loading) {
        return <Loader />
    }

    return (
        <Policy categories={categories} />
    )
}

export default PolicyPage;
