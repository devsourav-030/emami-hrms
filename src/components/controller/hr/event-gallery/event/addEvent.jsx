'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import AddEventForm from "@/views/hr/event-gallery/addEvent";

const AddEventFormPage = () => {
    const [categories, setcategories] = useState([]);

    //const [loading, setLoading] = useState(false);

    // useEffect(() => {
    //     ;

    //     (async () => {
    //         try {
    //             setLoading(true);

    //             const response = await axios.post('/api/hr/notice-board/categories/get-Parrent-Category')

    //             const mappedData = Array.isArray(response.data)
    //                 ? response.data.map(item => ({
    //                     id: item.nid,
    //                     label: item.title,


    //                 }))
    //                 : []

    //             setcategories(mappedData)
    //         } catch (error) {
    //             console.error('Error fetching data:', error)
    //         } finally {
    //             setLoading(false)
    //         }
    //     })();


    // }, [])


    // if (loading || categories.length < 1) {
    //     return <Loader />
    // }

    return (
        <AddEventForm />
    )
}

export default AddEventFormPage;
