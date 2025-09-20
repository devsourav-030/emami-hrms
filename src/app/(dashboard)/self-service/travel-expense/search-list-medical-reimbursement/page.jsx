'use client'

import { useEffect, useState } from "react";
import { useSearchParams } from 'next/navigation';
import axios from 'axios';
import SearchListMedicalReimbursement from "@/views/self-service/medical-reimbursement/search-medical-reimbursement/list-medical-reimbursement";
import Loader from '@/components/loder';
import { decode } from '@configs/encryption';
import SuspenseWrapper from '@/components/SuspenseWrapper';

const SearchListMedicalReimbursementPage = ({ params }) => {
  const [data, setdata] = useState([])
  const [loading, setLoading] = useState(true);

  return (
    <SuspenseWrapper>
      <SearchListMedicalReimbursementContent />
    </SuspenseWrapper>
  )
}

const SearchListMedicalReimbursementContent = () => {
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
        const response = await axios.post('/api/self-service/medical-reimbursement/search-medical-reimbursement', {
          formData,
          username
        });

        setdata(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return <SearchListMedicalReimbursement mode={data} />;
}

export default SearchListMedicalReimbursementPage;
