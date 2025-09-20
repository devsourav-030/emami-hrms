'use client'
import { useState, useEffect } from 'react';


// Next Imports
import dynamic from 'next/dynamic'


// Component Imports
import axios from 'axios';

import ModuleTable from '@views/settings/module'
import Loader from '@components/loder'



const ModulePage = () => {
    const [loading, setLoading] = useState(true)
    const [moduleData, setModuleData] = useState([]);

    useEffect(() => {
        const fetchModuleList = async () => {
            try {
                const data = await fetch('/api/settings/module');
                const response = await data.json();

                setModuleData(response);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching Data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchModuleList();
    }, []);

    if (loading) {
        return <Loader />
    }

    return <ModuleTable modellist={moduleData} />
}

export default ModulePage
