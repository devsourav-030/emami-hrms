'use client'
import { useState, useEffect } from 'react';
import axios from 'axios';
import dayjs from 'dayjs';

import Loader from '@components/loder';
import MyFamily from "@/views/profile/family/familyInfo";

const MyFamilyPage = ({ userid }) => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true); // Default loading to true

    useEffect(() => {
        const fetchFamilyList = async () => {
            try {
                const response = await axios.post(`/api/hr/employee/family/get-family?user_id=${userid}`);
                setRows(response.data || []);
            } catch (error) {
                console.error('Error fetching family data:', error);
                if (axios.isAxiosError(error)) {
                    console.error("Axios Error Details:", error.response?.data);
                }
            } finally {
                setLoading(false);
            }
        };

        if (userid) {
            fetchFamilyList(userid);
        }
    }, [userid]);

    if (loading) {
        return <Loader />;
    }

    return <MyFamily familyData={rows} />;
};

export default MyFamilyPage;
