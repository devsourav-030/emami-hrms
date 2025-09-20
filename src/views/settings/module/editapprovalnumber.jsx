'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'

import { Card, Divider, Typography, Grid, Button, TextField, FormLabel, Box, MenuItem, Table, TableContainer, TableRow, TableHead, TableBody, TableCell, Paper } from '@mui/material'

// Utility Imports
import axios from 'axios'

// Internal Component Imports
import Loader from '@/components/loder'

const EditApprovalForm = ({ approverNumbersData, moduleID, ModuleData }) => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formErrormessage, setFormErrorMessage] = useState('')
  const [formSuccessmessage, setFormSuccessMessage] = useState('')

  // Initialize formData with default values
  const [formData, setFormData] = useState(() => {
    return approverNumbersData.reduce((acc, item) => {
      // acc[item.bid] = item.approval_levels > 0 ? item.approval_levels : 1
      acc[item.bid] = item.approval_levels

      return acc
    }, {})
  })

  const [oldFormData, setOldFormData] = useState(() => {
    return approverNumbersData.reduce((acc, item) => {
      // acc[item.bid] = item.approval_levels > 0 ? item.approval_levels : 1
      acc[item.bid] = item.approval_levels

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
      approval_levels: formData[bid] || 0 // Default to 1 if not selected
    }))

    const oldformattedData = approverNumbersData.map(({ bid }) => ({
      bid,
      approval_levels: oldFormData[bid] || 0 // Default to 1 if not selected
    }))

    try {
      setFormErrorMessage('');
      setFormSuccessMessage('');
      const response = await axios.post('/api/settings/module/update-approval-numbers', { formData: formattedData, oldformData: oldformattedData, moduleID });

      if (response.status === 200) {
        setFormSuccessMessage(response.data.message)

        window.location.reload()

        // window.close()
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

    <Box className='mx-6'>

      {ModuleData && ModuleData.length > 0 && ModuleData[0].module_name && (
        <Divider className='font-medium'><Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1568B6', textAlign: "center" }}>
          Approval Numbers For {ModuleData[0].module_name}

        </Typography></Divider>

      )}



      {formErrormessage && (
        <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>{formErrormessage}</Typography>
      )}
      {formSuccessmessage && (
        <Typography sx={{ color: 'green', textAlign: 'center', mt: 3, fontWeight: 600 }}>
          {formSuccessmessage}
        </Typography>
      )}

      <form onSubmit={handleSubmit}>

        <TableContainer component={Paper} className='mt-5'>
          <Table sx={{ width: "100%", maxWidth: "900px" }}>
            <TableHead>
              <TableRow className='bg-primary'>
                <TableCell sx={{ fontSize: '1.1rem', fontWeight: 600, color: 'white' }}>Business Unit</TableCell>
                <TableCell sx={{ fontSize: '1.1rem', fontWeight: 600, color: 'white', textAlign: "right" }}>Select Approval Person</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {approverNumbersData.map(({ bid, bunit_name, approval_levels }) => (
                <TableRow key={bid}>
                  {/* Business Unit Name */}
                  <TableCell>
                    <Typography className="font-semibold text-slate-900 ">{bunit_name}</Typography>
                  </TableCell>

                  {/* Approval Levels Dropdown */}
                  <TableCell>
                    <TextField
                      select
                      fullWidth
                      variant="outlined"
                      value={formData[bid]} // Ensure correct default value
                      onChange={(e) => handleFormChange(bid, e.target.value)}
                    >
                      {[...Array(11).keys()].map((num) => (
                        <MenuItem key={num} value={num}>
                          {num}
                        </MenuItem>
                      ))}
                    </TextField>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Submit Button */}
        <Box className="flex justify-end mt-4">
          <Button
            type="submit"
            variant="contained"
            sx={{ backgroundColor: '#1568B6' }}
          >
            Save
          </Button>
        </Box>
      </form>

    </Box>

  )
}

export default EditApprovalForm
