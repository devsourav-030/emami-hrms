'use client'

import Searchlistltareimbursement from "@/views/self-service/lta-reimbursement/search-lta-reimbursement/list-search-lta-reimbursement";

import axios from 'axios';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from "react";
import Loader from '@/components/loder';
import { decode } from '@configs/encryption';
const SearchLtaReimbursement = () => {


  const [data, setdata] = useState([])
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const encryptedAppId = searchParams.get('appid');
  const formdate = searchParams.get('formdate');
  const todate = searchParams.get('todate');
  const appid = decode(encryptedAppId)
  const username = appid

  const formData = {
    fromDate: formdate,
    toDate: todate
  }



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
