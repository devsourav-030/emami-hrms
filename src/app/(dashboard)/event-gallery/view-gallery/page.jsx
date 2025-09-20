'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';
import { decode } from '@configs/encryption'

import EventImages from "@/views/event-gallery/mansonry";



const GalleryImagesPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('ev');
    
    const evid = decode(encryptedAppId);
   
    const [rows, setRows] = useState([]);
    const [categoryName, setcategoryName] = useState('');
    const [loading, setLoading] = useState(false);
    const [issubcat, setissubcat] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const user = token.username
        const session = localStorage.getItem("successmsg");

       
        const fetchImages = async () => {
            try {
                setLoading(true);
                
                const response = await axios.post('/api/hr/event-gallery/gallery/get-images', { id: evid })
                // console.log(response);
                // return;
                
                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.egiid,
                        egid: item.egid,
                        image_title: item.image_name,
                        event_title: item.title,
                    }))
                    : []
                    setRows(mappedData)
                    

            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchImages()
    }, [])

    if (loading || rows.length === 0) {
        return <Loader />
    }

    // return;
    
        return (
           
            <EventImages eventimages={rows} />
           
        )
    }




export default GalleryImagesPage;
