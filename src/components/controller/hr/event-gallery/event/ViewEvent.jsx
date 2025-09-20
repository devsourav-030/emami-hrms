'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import EventGallery from "@/views/hr/event-gallery/ViewEvent";

import Loader from '@components/loder'


const EventGalleryViewPage = ({ egid }) => {
    const appid = egid;
    const [itemDeteils, setItemDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [EventImages, setEventImages] = useState([]);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/hr/event-gallery/view-details', { id: appid });

                if (response.status === 200) {
                    setItemDetails(response.data.itemDetails);
                    setEventImages(response.data.itemFiles);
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

    if (loading || itemDeteils.length < 1) {
        return <Loader />
    }


    return <EventGallery itemDeteils={itemDeteils} itemFiles={EventImages} />
}

export default EventGalleryViewPage;
