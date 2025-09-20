import { useState, useEffect } from 'react';

import axios from 'axios';

import Loader from '@components/loder'
import Knowledgecentre from "@/views/hr/knowledge-centre/addKC";

const KnowledgecentrePage = () => {
    const [loading, setLoading] = useState(true)
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/hr/knowledge-centre/categories');

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.knid,
                        label: item.title,
                    }))
                    : []

                setCategories(mappedData);
                console.log(mappedData);

            } catch (error) {
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, []);

    if (loading) {
        return <Loader />
    }

    return (
        <Knowledgecentre categories={categories} />
    )
}

export default KnowledgecentrePage;
