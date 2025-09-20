'use client'
import React from 'react'

import { useSearchParams } from 'next/navigation';

import HrAppraisals from "@/components/controller/appraisal/approval/hrAppraisals";

const HR = () => {
  const searchParams = useSearchParams();
  const bid = searchParams.get('bid');
  const DEPT = searchParams.get('DEPT');
  const FY = searchParams.get('FY');



  return (
    <HrAppraisals business_unit={bid} department={DEPT} financial_year={FY}/>
  );
}

export default HR;
