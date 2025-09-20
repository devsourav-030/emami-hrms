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

const AddApprovalForm = ({ moduleID, businessUnits }) => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formErrorMessage, setFormErrorMessage] = useState('')
  const [formSuccessMessage, setFormSuccessMessage] = useState('')

  // Initialize form data with default approval level = "1"
  const [formData, setFormData] = useState(() => {
    return businessUnits.reduce((acc, { id }) => {
      acc[`person_${id}`] = "1" // Default approval level is 1

      return acc
    }, {})
  })

  // Handle form field change
  const handleFormChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value
    }))
  }

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)

    // Format data for submission
    const formattedData = businessUnits.map(({ id }) => ({
      bid: id,
      approval_levels: formData[`person_${id}`] || "1", // Default to 1 if not selected
      module_id: moduleID
    }))

    setFormErrorMessage('');
    setFormSuccessMessage('');


    try {
      const response = await axios.post('/api/settings/module/save-approval-numbers', formattedData)

      if (response.status === 200) {
        setFormSuccessMessage(response.data.message)
        window.location.reload();
      } else {
        setFormErrorMessage(response.data.error || "Something went wrong")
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
            Add Approval Numbers
          </Typography>
        </Box>

        {formErrorMessage && (
          <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>{formErrorMessage}</Typography>
        )}
        {formSuccessMessage && (
          <Typography sx={{ color: 'green', textAlign: 'center', mt: 3, fontWeight: 600 }}>
            {formSuccessMessage}
          </Typography>
        )}

        <form className="flex justify-center" onSubmit={handleSubmit}>
          <Grid container spacing={5}>
            {businessUnits.map(({ id, label }) => (
              <Grid container item spacing={3} key={id} md={12} xs={12}>
                {/* Business Unit Name */}
                <Grid item md={6} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: "black" }}>Business Unit</FormLabel>
                  <TextField
                    fullWidth
                    variant="outlined"
                    value={label || ''}
                    InputProps={{ readOnly: true }} // Fix for readonly text field
                    className="mt-3 border-none"
                  />
                </Grid>

                {/* Approval Person Dropdown */}
                <Grid item md={6} xs={12}>
                  <FormLabel sx={{ fontWeight: 600, color: "black" }}>Select Approval Person</FormLabel>
                  <TextField
                    select
                    fullWidth
                    variant="outlined"
                    value={formData[`person_${id}`] || "1"} // Fix for default selection
                    onChange={(e) => handleFormChange(`person_${id}`, e.target.value)}
                    className="mt-3"
                  >
                    {[...Array(10).keys()].map((num) => (
                      <MenuItem key={num + 1} value={`${num + 1}`}>
                        {num + 1}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              </Grid>
            ))}

            <Grid item xs={12} className="flex justify-end">
              <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", mt: 2 }}>
                Save
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default AddApprovalForm
