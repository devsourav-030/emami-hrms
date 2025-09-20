'use client'

import Searchlistltareimbursement from "@/views/self-service/lta-reimbursement/search-lta-reimbursement/list-search-lta-reimbursement";

import axios from 'axios';
import { useParams } from 'next/navigation';
import { useEffect, useState } from "react";
import Loader from '@/components/loder';
const SearchLtaReimbursement = () => {


  const [data, setdata] = useState([])
  const [loading, setLoading] = useState(true);
  const { url } = useParams();
  const formData = {
    fromDate: url[0],
    toDate: url[1]
  }
  // const username = url[2]
  // console.log(window.atob(url[2]))
  const decodedUrlComponent = decodeURIComponent(url[2]);
  const username = atob(decodedUrlComponent); // Then decode the Base64 string

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post('/api/self-service/lta-reimbursement/search-lta-reimbursement', {
          formData,
          username
        });
        setdata(response.data);
        setLoading(false);
        // Check the structure of response data

        // Ensure rows is set to an array
      } catch (error) {
        console.error('Error fetching openings:', error);
      }
    }
    fetchData()

  }, [])
  if (loading) {
    return <Loader />;  // Display a spinner instead of "Loading..."
  }
  return (
    <Searchlistltareimbursement mode={data} />
  )
}

export default SearchLtaReimbursement;
