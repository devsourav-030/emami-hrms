'use client'

import { useSearchParams } from 'next/navigation';


// Component Imports
import ViewOpenings from '@views/recruitment/openings-approval/ViewOpenings'


const ViewForm = () => {
    const searchParams = useSearchParams();
    const appid = searchParams.get('appId');

    return <ViewOpenings openingID={appid} />
}

export default ViewForm
