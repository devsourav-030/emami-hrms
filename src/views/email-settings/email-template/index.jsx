// React Imports
import React from 'react'

// Next.js Imports
import Link from 'next/link'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

// Component Imports
import Form from '@components/Form'

// Style Imports
import tableStyles from '@core/styles/table.module.css'

// Vars
const tableData = [
  {
    app: true,
    email: true,
    browser: true,
    type: 'New for you',
  },
  {
    type: 'Account activity',
  },
  {
    type: 'A new browser used to sign in',
  },
  {
    type: 'A new device is linked',
  },
]

const Emailtemplate = () => {
  return (
    <Card>
      <CardContent>
        <Grid container spacing={0} className='p-0 m-0'>
          <Grid item xs={12}>
            <Box className='flex justify-between align-middle'>
              {/* <CardHeader title='Templates' /> */}
              <Typography variant='h5' sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                Email Templates
              </Typography>
              <Box>
                <Button component='label' size='small' variant='contained'>
                  <Link href='/addemailtemplate'>
                    Add New Template
                  </Link>
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </CardContent>

      <Form>
        <div className='overflow-x-auto'>
          <table className={tableStyles.table}>
            <thead>
              <tr>
                <th className='font-bold'>Templates</th>
                <th className='font-bold text-center'>Actions</th>
              </tr>
            </thead>
            <tbody className='border-be'>
              {tableData.map((data, index) => (
                <tr key={index}>
                  <td>
                    <Typography color='text.primary'>{data.type}</Typography>
                  </td>
                  <td>
                    <Box className='text-center'>
                      <Button
                        component='label'
                        size='small'
                        variant='contained'
                        className='mr-2'
                      >
                        View
                      </Button>
                      <Button
                        color='error'
                        component='label'
                        size='small'
                        variant='contained'
                      >
                        Delete
                      </Button>
                    </Box>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Form>
    </Card>
  )
}

export default Emailtemplate
