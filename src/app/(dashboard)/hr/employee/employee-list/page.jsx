'use client'

// Next Imports
import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
// Component Imports
import EmployeeList from '@views/hr/employee/employee-list';


import Loader from '../../../../../components/loder';



const EmployeeListPage = () => {
  const [datapost, setDataPost] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetch('/api/hr/employee/employee-list');
        const response = await data.json();

        console.log("Pranab");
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
  return <EmployeeList mode={datapost} />
}

export default EmployeeListPage
