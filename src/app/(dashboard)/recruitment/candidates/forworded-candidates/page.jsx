'use client'

import { useSearchParams } from 'next/navigation';

import { decode } from '@configs/encryption'
import Candidates from '@components/controller/job-openings/candidate/DH/listCandidate'

const CandidatesPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('jobID');
    const jobID = decode(encryptedAppId)

    return <Candidates openingID={jobID} />
}

export default CandidatesPage
