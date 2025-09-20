import { useState, useEffect } from 'react';

import axios from 'axios';

import Loader from '@components/loder'
import NoticeBoard from "@/views/hr/notice-board/addnotice";

const NoticeBoardPage = () => {
    const [loading, setLoading] = useState(true)
    const [categories, setcategories] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/hr/notice-board/categories/get-all-categories');

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.nid,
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
        <NoticeBoard categories={categories} />
    )
}

export default NoticeBoardPage;
