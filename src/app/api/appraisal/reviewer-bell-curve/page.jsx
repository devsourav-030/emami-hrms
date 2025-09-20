'use client'
import React from 'react';

import { useSearchParams } from 'next/navigation';

import BellCurvePage from '@components/controller/appraisal/bellcurve/ReviwerBellCurve'; // adjust path if needed

const AppraisalRatingPage = () => {
    const searchParams = useSearchParams();
    const bid = searchParams.get('bid');
    const DEPT = searchParams.get('DEPT');
    const FY = searchParams.get('FY');


    return (

        <BellCurvePage business_unit={bid} department={DEPT} financial_year={FY} />

    );
};

export default AppraisalRatingPage;
