'use client'

// Next Imports
import { useSearchParams } from 'next/navigation';

import { decode } from '@configs/encryption'

// Component Imports
import JOBDetails from '@components/controller/jobs/ExternalJobDetails'


const JOBDetailsPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('jobID');
    const jobID = decode(encryptedAppId)

    return <JOBDetails jobID={jobID} />
}

export default JOBDetailsPage
