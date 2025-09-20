'use client'
import { useState, useEffect } from 'react';
import axios from 'axios';


import Loader from '@components/loder';
import OilPriceForm from '@/views/settings/general/oilPricing/oilPriceForm'


const editOilPrice = ({ jourtypeid }) => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true); // Default loading to true

    useEffect(() => {
        const fetchPriceList = async (jourtypeid) => {
            try {

                const response = await axios.post(`/api/settings/general/oil-pricing/oil-price-details`, { id: jourtypeid });

                if (response.data.success) {
                    setRows(response.data.listItems[0]);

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


        fetchPriceList(jourtypeid);

    }, [jourtypeid]);

    if (loading) {
        return <Loader />;
    }

    //return 
    return (<>

        <OilPriceForm priceData={rows} />
    </>)
};

export default editOilPrice;
