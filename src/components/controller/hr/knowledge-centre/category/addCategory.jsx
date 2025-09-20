'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import Loader from '@components/loder';

import Knowledgecentre from "@/views/hr/knowledge-centre/addCategory";

const KnowledgecentrePage = () => {
    const [categories, setcategories] = useState([]);
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        ;

        (async () => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/knowledge-centre/categories/get-parrent-categories')

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.knid,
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

    if (loading || categories.length < 1) {
        return <Loader />
    }

    return (
        <Knowledgecentre categories={categories} />
    )
}

export default KnowledgecentrePage;
