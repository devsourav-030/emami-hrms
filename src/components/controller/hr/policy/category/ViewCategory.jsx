'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import Policy from "@/views/hr/policy/ViewCategory";

import Loader from '@components/loder'


const PolicyViewPage = ({ polid }) => {
    const appid = polid;
    const [itemDeteils, setItemDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [categories, setcategories] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/hr/policy/categories/view-details', { id: appid });

                if (response.status === 200) {
                    setItemDetails(response.data.itemDetails);

                    const mappedData = Array.isArray(response.data.categories)
                        ? response.data.categories.map(item => ({
                            id: item.polid,
                            label: item.title,
                        }))
                        : []

                    setcategories(mappedData)


                } else {
                    setNodata(true);
                }

                //setApplicantDetails(response.data[0]);

            } catch (error) {
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [appid]);

    if (loading || itemDeteils.length < 1 || categories.length < 1) {
        return <Loader />
    }


    return <Policy itemDeteils={itemDeteils} categories={categories} />
}

export default PolicyViewPage;
