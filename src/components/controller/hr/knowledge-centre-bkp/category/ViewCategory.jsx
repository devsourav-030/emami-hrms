'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import Knowledgecentre from "@/views/hr/knowledge-centre/ViewCategory";

import Loader from '@components/loder'


const KnowledgecentreViewPage = ({ knid }) => {
    const appid = knid;
    const [itemDeteils, setItemDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [itemFiles, setitemFiles] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/hr/knowledge-centre/categories/view-details', { id: appid });

                if (response.status === 200) {
                    setItemDetails(response.data.itemDetails[0]);
                    setitemFiles(response.data.itemFiles);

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

    if (loading) {
        return <Loader />
    }


    return <Knowledgecentre itemDeteils={itemDeteils} itemFiles={itemFiles} />
}

export default KnowledgecentreViewPage;
