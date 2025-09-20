import { useState, useEffect } from 'react';

import axios from 'axios';

import SparshForm from "@/views/self-service/sparsh/SparshForm";

import Loader from '@components/loder'

const SparshFormPage = () => {
  const [loading, setLoading] = useState(true)
  const [sparshCategories, setsparshCateGory] = useState([]);

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await axios.get('/api/get-sparsh-categories');

        const mappedData = Array.isArray(response.data)
          ? response.data.map(item => ({
            id: item.scatid,
            label: item.cat_name
          }))
          : []

        setsparshCateGory(mappedData);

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

  return <SparshForm sparshCategories={sparshCategories} />
}

export default SparshFormPage;
