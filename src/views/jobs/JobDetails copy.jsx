'use client'

// MUI Imports
import Link from 'next/link'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

import DialogModal from '@components/dialog/dialog'
import { encode } from '@configs/encryption';
import AddCandicateForm from '@components/controller/job-openings/candidate/AddCandidate'

const Job = ({ mode }) => {

  return (
    <div className='flex flex-col justify-center items-center min-bs-[100dvh] relative p-6'>
      <Card className='flex flex-col w-4/5'>
        <CardContent className='p-6 sm:!p-12'>
          <div className='flex flex-col gap-5'>
            <div>
              <Typography variant='h2' className='font-semibold text-xl text-sky-700'>Join Us</Typography>
              <Typography variant='h3' className='mbs-1 capitalize font-semibold text-2xl	'>
                {mode.job_title}
              </Typography>
              <div className="py-6 bg-white">
                <h2 className="text-2xl font-semibold mb-4 text-sky-700">{mode.category}</h2>
                <div dangerouslySetInnerHTML={{ __html: mode.job_description }} />
              </div>
              <div className='m-auto' style={{ width: '20%' }}>
                <DialogModal triggerLabel='Apply NOW' modalTitle=' ' saveButonText=' ' iconClassName='ri-add-circle-line me-2'>
                  <AddCandicateForm openingID={mode.id} />
                </DialogModal>

              </div>

            </div>

          </div>
        </CardContent>
      </Card>
    </div >
  )
}

export default Job
