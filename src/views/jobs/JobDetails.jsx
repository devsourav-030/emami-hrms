'use client'

// MUI Imports
import Link from 'next/link'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { TextField, Grid, Box } from "@mui/material";

import AddCandicateForm from '@components/controller/jobs/ExternalJobApply'

import DialogModal from '@components/dialog/dialog'
import Logo from '@components/layout/shared/Logo'

const Job = ({ mode }) => {


  return (
    <Box className='flex flex-col justify-center items-center min-bs-[100dvh] relative p-6'>

      <Card className='flex flex-col w-3/5'>
        <CardContent className='p-6 sm:!p-12'>
          <Logo />
          <Box className='flex flex-col gap-5'>
            <Box>


              <Box className=" bg-white">

                {/* <Typography className="text-xl font-semibold mb-4 text-slate-800">About the Job</Typography> */}
                <Typography className="text-xl font-semibold mb-2 text-primary ">Job Title</Typography>
                <Typography variant='h5' className='capitalize font-semibold text-xl mb-4'>
                  {mode.job_title}
                </Typography>
                <Typography className="text-xl font-semibold mb-2 text-primary ">Job Category</Typography>
                <Typography className="text-lg font-semibold mb-4 text-slate-900 mt-2">{mode.category}</Typography>

                <Typography variant='h2' className='font-semibold text-xl text-primary mb-2'>Job Description</Typography>

                <Box dangerouslySetInnerHTML={{ __html: mode.job_description }} />
                <Box className="p-10 bg-gray-100 flex flex-col items-center">
                  <Grid container spacing={6}>
                    {/* Open Positions */}
                    <Grid item xs={6}>
                      <Typography variant="h5" fontWeight="bold" className='text-sm'>{mode.no_of_vacancy}</Typography>
                      <hr className="border-primary border-t-2 my-2" />
                      <Typography variant="body" className='text-sm'>Open Positions</Typography>
                    </Grid>

                    {/* Skills Required */}
                    <Grid item xs={6}>
                      <Typography variant="h5" fontWeight="bold" className='text-sm'>{mode.reqQualification}</Typography>
                      <hr className="border-primary border-t-2 my-2" />
                      <Typography variant="body" className='text-sm'>Qualification Required</Typography>
                    </Grid>

                    {/* Location */}
                    <Grid item xs={6}>
                      <Typography variant="h5" fontWeight="bold" className='text-sm'>{mode.bunit_name}</Typography>
                      <hr className="border-primary border-t-2 my-2" />
                      <Typography variant="body" className='text-sm'>Location</Typography>
                    </Grid>

                    {/* Years of Experience */}
                    <Grid item xs={6}>
                      <Typography variant="h5" fontWeight="bold" className='text-sm'>{mode.reqExp}</Typography>
                      <hr className="border-primary border-t-2 my-2" />
                      <Typography variant="body" className='text-sm'>Years of Exp</Typography>
                    </Grid>

                    {/* Job Code */}
                    <Grid item xs={6}>
                      <Typography variant="h5" fontWeight="bold" className='text-sm'>{mode.vacancyno}</Typography>
                      <hr className="border-primary border-t-2 my-2" />
                      <Typography variant="body" className='text-sm'>Job Code</Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Box>

              <Box className='m-auto flex justify-center mt-6' >
                <DialogModal triggerLabel='Apply Now' modalTitle=' ' saveButonText=' ' iconClassName='ri-briefcase-line mr-2'>
                  <AddCandicateForm openingID={mode.id} />
                </DialogModal>
              </Box>

            </Box>

          </Box>
        </CardContent>
      </Card>
    </Box >
  )
}

export default Job
