'use client'

// MUI Imports
import Link from 'next/link'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

const Job = ({ mode }) => {


  return (
    <Card className='flex flex-col justify-center mt-8'>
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
              {mode.hiringMode == "Internal" ? (
                <Link href={`/recruitment/openings/internal/jobs/job-apply-internal/${mode.id}`} >

                  <Button fullWidth variant='contained' type='submit' className='mt-6 rounded-none p-4 bg-sky-700' >
                    Apply Now
                  </Button>
                </Link>
              ) : (
                <Link href={`/recruitment/openings/internal/jobs/job-apply/${mode.id}`} >
                  <Button variant="contained" color="primary" className='mt-3'>
                    View Details
                  </Button>
                </Link>
              )}
            </div>

          </div>

        </div>
      </CardContent>
    </Card>

  )
}

export default Job
