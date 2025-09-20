'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'

import { Card, CardContent, Typography, Grid, Button, TextField, FormLabel, Box, MenuItem } from '@mui/material'

// Utility Imports
import axios from 'axios'

// Internal Component Imports
import Loader from '@/components/loder'

const EditApprovalForm = ({ approverNumbersData, moduleID }) => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formErrormessage, setFormErrorMessage] = useState('')
  const [formSuccessmessage, setFormSuccessMessage] = useState('')

  // Initialize formData with default values
  const [formData, setFormData] = useState(() => {
    return approverNumbersData.reduce((acc, item) => {
      acc[item.bid] = item.approval_levels > 0 ? item.approval_levels : 1

      return acc
    }, {})
  })

  // Handle dropdown changes
  const handleFormChange = (bid, value) => {
    setFormData(prev => ({
      ...prev,
      [bid]: value
    }))
  }

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)

    const formattedData = approverNumbersData.map(({ bid }) => ({
      bid,
      approval_levels: formData[bid] || 1 // Default to 1 if not selected
    }))

    try {
      setFormErrorMessage('');
      setFormSuccessMessage('');
      const response = await axios.post('/api/settings/module/update-approval-numbers', { formData: formattedData, moduleID });

      if (response.status === 200) {
        setFormSuccessMessage(response.data.message)
        window.location.reload()
      } else {
        setFormErrorMessage(response.data.error)
      }
    } catch (error) {
      setFormErrorMessage('Unable to save data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Loader />

  return (
    <Card className="m-5 p-5">
      <CardContent>
        <Box className="flex justify-between">
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
            Edit Approval Numbers
          </Typography>
        </Box>

        {formErrormessage && (
          <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>{formErrormessage}</Typography>
        )}
        {formSuccessmessage && (
          <Typography sx={{ color: 'green', textAlign: 'center', mt: 3, fontWeight: 600 }}>
            {formSuccessmessage}
          </Typography>
        )}

        <form className="flex justify-center" onSubmit={handleSubmit}>
          <Grid container spacing={5}>
            {approverNumbersData.map(({ bid, bunit_name, approval_levels }) => (
              <Grid container item spacing={3} key={bid} md={12} xs={12}>
                {/* Business Unit Name */}
                <Grid item md={6} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Business Unit</FormLabel>
                  <TextField fullWidth variant="outlined" value={bunit_name} InputProps={{ readOnly: true }} className="mt-3 border-none" />
                </Grid>

                {/* Approval Levels Dropdown */}
                <Grid item md={6} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Select Approval Person</FormLabel>
                  <TextField
                    select
                    fullWidth
                    variant="outlined"
                    value={formData[bid]} // Ensure correct default value
                    onChange={(e) => handleFormChange(bid, e.target.value)}
                    className="mt-3"
                  >
                    {[...Array(10).keys()].map((num) => (
                      <MenuItem key={num + 1} value={num + 1}>
                        {num + 1}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              </Grid>
            ))}

            <Grid item xs={12} className="flex justify-end">
              <Button type="submit" variant="contained" sx={{ backgroundColor: '#1568B6', mt: 2 }}>
                Save
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default EditApprovalForm
