'use client'


// Next Imports
import dynamic from 'next/dynamic'
import { useSearchParams } from 'next/navigation';

import { decode } from '@configs/encryption'

// Component Imports
import Interviews from '@components/controller/job-openings/interviews/PendingInterviewListController'


const InterviewsPage = () => {



  return <Interviews />
}

export default InterviewsPage
