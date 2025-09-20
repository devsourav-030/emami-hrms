import { useState, useEffect } from 'react';

import axios from 'axios';

import Loader from '@components/loder'
import Policy from "@/views/hr/policy/addPolicy";

const PolicyPage = () => {
    const [loading, setLoading] = useState(true)
    const [categories, setcategories] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/hr/policy/categories/get-all-categories');

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.polid,
                        label: item.title
                    }))
                    : []

                setcategories(mappedData);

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
        <Policy categories={categories} />
    )
}

export default PolicyPage;
