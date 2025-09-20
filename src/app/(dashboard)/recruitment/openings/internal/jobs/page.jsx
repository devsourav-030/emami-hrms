'use client'

// Next Imports
import { useState, useEffect } from 'react';

import dynamic from 'next/dynamic';


// Component Imports
import Jobs from '@views/jobs'


const JobPage = () => {

  const [datapost, setDataPost] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetch('/api/jobs');
        const response = await data.json();

        // console.log("Pranab");
        setDataPost(response);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }

    }

    fetchData();
  }, []);

  if (loading) {
    return <div className="spinner"></div>;  // Display a spinner instead of "Loading..."
  }

  return <Jobs mode={datapost} />;
}

export default JobPage
