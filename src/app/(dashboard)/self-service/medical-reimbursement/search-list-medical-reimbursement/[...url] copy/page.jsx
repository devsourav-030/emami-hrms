'use client'

import axios from 'axios';
import SearchListMedicalReimbursement from "@/views/self-service/medical-reimbursement/search-medical-reimbursement/list-medical-reimbursement";
import { useParams } from 'next/navigation';
import { useEffect, useState } from "react";
import Loader from '@/components/loder';
const SearchListMedicalReimbursementPage = ({ params }) => {

  const [data, setdata] = useState([])
  const [loading, setLoading] = useState(true);
  const { url } = useParams();
  // console.log(url)
  const formData = {
    fromDate: url[0],
    toDate: url[1]
  }

  const decodedUrlComponent = decodeURIComponent(url[2]);
  const username = atob(decodedUrlComponent); // Then decode the Base64 string

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post('/api/self-service/medical-reimbursement/search-medical-reimbursement', {
          formData,
          username
        });
        setdata(response.data);
        setLoading(false);
        // Inspect the response data
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <Loader />;  // Display a spinner instead of "Loading..."
  }
  return (
    <>

      <SearchListMedicalReimbursement mode={data} />
    </>
  )
}

export default SearchListMedicalReimbursementPage;
