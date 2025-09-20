'use client'
import { useSearchParams } from 'next/navigation';

import ApprisalList from '@components/controller/appraisal/approval/viewFormDetails';
import { decode } from '@configs/encryption'

const ApprisalListPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('appid');
    const encryptedApproval = searchParams.get('Approval');
    const appid = decode(encryptedAppId)
    const Approval = decode(encryptedApproval)

    return <ApprisalList appid={appid} ApprovalID={Approval} />
}

export default ApprisalListPage
