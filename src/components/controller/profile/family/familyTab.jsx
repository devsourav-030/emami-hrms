'use client'

import React, { useState, useEffect, createContext, useContext } from 'react';

import axios from 'axios';
import Loader from '@components/loder';
import MyFamily from "@/views/profile/family/familyInfo";

export const FamilyContext = createContext();

const MyFamilyPage = ({userid}) => {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userID, setUserID] = useState(userid);

    // useEffect(() => {
    //     const tokenData = localStorage.getItem('tokenData');

    //     if (!tokenData) {
    //         console.error("No token found in localStorage");
    //         setLoading(false); // Ensure loading is false if no token
    //         return;
    //     }

    //     const token = JSON.parse(tokenData);
    //     if (token?.userID) {
    //         setUserID(userid);
    //     } else {
    //         setLoading(false);
    //     }
    // }, []);

    useEffect(() => {
        if (userID) {
            fetchFamilyList(userID);
            console.log(userID);
        }
    }, [userID]);

    const fetchFamilyList = async (userID) => {
        console.log("Fetching family data for user ID:", userID);
        let isMounted = true;
        setLoading(true);
        try {

            const response = await axios.post('api/hr/employee/family/get-family', { user_id: userID });

            const data = response.data;
            console.log("Response Data:", data);
            if (response.status === 200) {
                setRows(data);
                console.log("Fetched Data:", data);
            }
        } catch (error) {
            console.error('Error fetching family data:', error);
        } finally {
            if (isMounted) setLoading(false);
        }

        return () => {
            isMounted = false;
        };
    };

    if (loading) {
        return <Loader />;
    }

    return ( <FamilyContext.Provider value={{ fetchFamilyList }}> <MyFamily familyData={rows} userID={userid} /></FamilyContext.Provider>);
};

export default MyFamilyPage;
