'use client'

import { useEffect, useState } from "react";

import { useParams } from 'next/navigation';

import axios from 'axios';

import SearchListsparsh from "@/views/self-service/sparsh/search-sparsh/list-search-sparsh";

import Loader from '@/components/loder';

const SearchListVehiclerequirement = ({ params }) => {

  const [data, setdata] = useState([])
  const [loading, setLoading] = useState(true);
  const { url } = useParams();

  const formData = {
    fromDate: url[0],
    toDate: url[1]
  }

  const decodedUrlComponent = decodeURIComponent(url[2]);
  const username = atob(decodedUrlComponent); // Then decode the Base64 string

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post('/api/self-service/sparsh/search-sparsh', {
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

      <SearchListsparsh mode={data} />
    </>
  )
}

export default SearchListVehiclerequirement;
