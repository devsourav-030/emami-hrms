'use client'
import { useSearchParams } from 'next/navigation';

import ApprisalList from '@components/controller/appraisal/detailsController.jsx'
import { decode } from '@configs/encryption'

const ApprisalListPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('appid');
    const appid = decode(encryptedAppId)

    return <ApprisalList appid={appid} />
}

export default ApprisalListPage
