import { useState, useEffect } from 'react';

import axios from 'axios';

import Loader from '@components/loder'
import NoticeBoard from "@/views/hr/notice-board/addnotice";

const NoticeBoardPage = () => {
    const [loading, setLoading] = useState(true)
    const [categories, setcategories] = useState([]);
    const [branches, setBranches] = useState([]);

    useEffect(() => {
        const fetchParentCategory = async () => {
            try {
                const response = await axios.post('/api/hr/notice-board/categories/get-Parrent-Category');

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
        const fetchBranches = async () => {
            setLoading(true)
      
            try {
              const response = await axios.get('/api/branch-list') // Adjust the API URL as needed
              const branches = response.data
      
              // Map the response to the format expected by Autocomplete (label: 'Branch Name')
              const formattedBranches = branches.map(branch => ({
                label: branch.bunit_name,
                id: branch.bid
              }))
      
              setBranches(formattedBranches) // Set the response to the `vacant` state
            } catch (error) {
              console.error('Error fetching branch list:', error)
            } finally {
              setLoading(false)
            }
          }
      
        fetchBranches();
        fetchParentCategory();

    }, []);

    if (loading) {
        return <Loader />
    }

    return (
        <NoticeBoard categories={categories} branches={branches} />
    )
}

export default NoticeBoardPage;
