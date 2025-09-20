'use client';
import React, { useState, useEffect } from 'react';

import Link from 'next/link'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'

import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

import axios from 'axios';

import Form from '@components/Form'

import Loader from '@components/loder'

// Style Imports
import tableStyles from '@core/styles/table.module.css'

const Emailtemplate = () => {
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);

  const mapRequisitionStatus = (status) => {
    switch (status) {
      case 1:
        return 'Active';
      case 2:
        return 'Inactive';
      default:
        return 'Unknown';
    }
  };

  useEffect(() => {
    const fetchMailTemplates = async () => {
      try {
        const response = await axios.get('/api/settings/email/email-template-list');

        const mappedData = Array.isArray(response.data) ? response.data.map(item => ({
          id: item.id,
          template_name: item.template_name,
          template_type_name: item.template_type_name,
          template_status: mapRequisitionStatus(item.template_status),
        })) : [];

        setTableData(mappedData);  // Ensure rows is set to an array
      } catch (error) {
        console.error('Error fetching openings:', error);
      } finally {
        setLoading(false); // Set loading to false after data fetch
      }
    };

    fetchMailTemplates();
  }, []);


  if (loading) {
    return <Loader /> // You can customize this loading indicator
  }

  return (
    <Card>
      <CardContent>
        <Grid container spacing={0} className='p-0 m-0 '>
          <Grid item xs={12}>
            <Box className='flex justify-between align-middle'>
              {/* <CardHeader title='Templates' /> */}
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                Email Templates
              </Typography>
              <Box>
                <Button component='label' size='small' variant='contained' htmlFor='add-email-template'>
                  <Link href="/settings/mail/add-email-template">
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
                <th className='font-bold'>ID</th>
                <th className='font-bold'>Template Name</th>
                <th className='font-bold'>Template Type</th>
                <th className='font-bold text-center'>Actions</th>

              </tr>
            </thead>
            <tbody className='border-be'>
              {tableData.map((data, index) => (
                <tr key={index}>
                  <td><Typography color='text.primary'>{data.id}</Typography></td>
                  <td><Typography color='text.primary'>{data.template_name}</Typography></td>
                  <td><Typography color='text.primary'>{data.template_type_name}</Typography></td>
                  <td>
                    <Box className='text-center'>
                      <Button component='label' size='small' variant='contained' htmlFor='account-settings-upload-image' className='mr-2'>
                        <Link href={`/settings/mail/view-email-template/${data.id}`}>View</Link>
                      </Button>
                      <Button color="secondary" component='label' size='small' variant='contained' htmlFor='account-settings-upload-image' >
                        <Link href={`/settings/mail/edit-email-template/${data.id}`}>Edit</Link>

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
