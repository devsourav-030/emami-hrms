'use client'

// Next Imports
import { useState, useEffect } from 'react';

import dynamic from 'next/dynamic';
import { useParams } from 'next/navigation';


// Component Imports
import JobDetails from '@/views/recruitment/openings/internalOpenings/job/JobDetails'

import Loader from '@/components/loder';



const Job = ({ params }) => {
  const { jobid } = useParams();
  const [datapost, setDataPost] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetch(`/api/jobs/${jobid}`);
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
    return <Loader />;  // Display a spinner instead of "Loading..."
  }


  //  return datapost.title;;
  //return response.title;
  // return params.jobid;
  return <JobDetails mode={datapost} />
}

export default Job
