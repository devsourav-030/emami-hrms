// 'use client'

// // Next Imports
// import dynamic from 'next/dynamic'

// // Component Imports
// import ApplicationJobForm from '@views/jobs/JobApply'

// const JobApplyForm = ({ params }) => {
//   return (<ApplicationJobForm mode={params} />)
// }

// export default JobApplyForm
'use client'

import InternalJobApplyForm from '@views/jobs/InternalJobs';

const InternalJobApplication = ({ params }) => {
  return <InternalJobApplyForm mode={params} />
}

export default InternalJobApplication;
