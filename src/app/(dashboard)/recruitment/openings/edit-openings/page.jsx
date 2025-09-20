'use client'


import { useSearchParams } from 'next/navigation';

import { decode } from '@configs/encryption'

// Component Imports
import EditOpenings from '@/views/recruitment/openings/EditOpeningForm'


const EditForm = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('appid');
    const appid = decode(encryptedAppId)


    return (<EditOpenings openingID={appid} />)
}

export default EditForm
