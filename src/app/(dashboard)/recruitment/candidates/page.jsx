'use client'

// Next Imports
import { useSearchParams } from 'next/navigation';

import { decode } from '@configs/encryption'

// Component Imports
import Candidates from '@components/controller/job-openings/candidate/listCandidate'


const CandidatesPage = () => {
  const searchParams = useSearchParams();
  const encryptedAppId = searchParams.get('jobID');
  const type = searchParams.get('type');
  const jobID = decode(encryptedAppId)


  return <Candidates openingID={jobID} type={type} />
}

export default CandidatesPage
