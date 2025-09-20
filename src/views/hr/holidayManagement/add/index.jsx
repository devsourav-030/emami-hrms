'use client'

import { useState, useEffect } from 'react'
import * as React from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import FormLabel from '@mui/material/FormLabel'
import Box from '@mui/material/Box'
import { FormControl, MenuItem, Select } from '@mui/material'
import axios from 'axios'
import dayjs from 'dayjs'
import Loader from '@/components/loder'
import Link from '@components/Link'
import DynamicDatePicker from '@/components/date-picker/datePicker'

const TinyMceEditor = dynamic(() => import('@components/TinyMce/TinyMce'), {
  ssr: false
})

const HolidayAddForm = ({ branches, holidayData }) => {
  const router = useRouter()




  // Initial form data values for a new holiday
  const defaultData = {
    holiday_name: '',
    holiday_date: '',
    business_unit_id: 0,
    holiday_dayname: '',
    holiday_id: '',
    holiday_year: '',
  }

  // If holidayData is provided, use it to prepopulate the form values.
  const [formData, setFormData] = useState(defaultData)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [formErrormessage, setFormErrorMessage] = useState('')
  const [formSuccessmessage, setFormSuccessMessage] = useState('')
  const [branch, setBranch] = useState(0)
  const [holidayDayName, setHolidayDayName] = useState('')
  const token = JSON.parse(localStorage.getItem('tokenData'))

  // Update formData and branch state if holidayData is available
  useEffect(() => {
    if (holidayData) {
      setFormData({
        holiday_name: holidayData.name,
        // Format the ISO date to DD-MM-YYYY format for the date picker
        holiday_date: dayjs(holidayData.date).format('DD-MM-YYYY'),
        business_unit_id: holidayData.business_unit_id,
        holiday_dayname: holidayData.day_name,
        holiday_id: holidayData.id,

      })
      setBranch(holidayData.business_unit_id)
    }
  }, [holidayData])

  // Generic form change handler
  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  // Validate the form before submission
  const validateForm = () => {
    let valid = true
    let newErrors = {}

    if (!formData.holiday_name.trim()) {
      newErrors.holiday_name = 'Holiday name is required.'
      valid = false
    }
    if (!formData.holiday_date.trim()) {
      newErrors.holiday_date = 'Holiday date is required.'
      valid = false
    }
    if (!formData.business_unit_id || formData.business_unit_id === 0) {
      newErrors.business_unit_id = 'Please select a branch.'
      valid = false
    }
    setErrors(newErrors)
    return valid
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!validateForm()) return

    // Clear any previous messages
    setFormErrorMessage('')
    setFormSuccessMessage('')

    try {
      setLoading(true)
      // Convert the holiday date into the desired formats before sending
      const updatedFormData = {
        ...formData,
        holiday_dayname: dayjs(formData.holiday_date, 'DD-MM-YYYY').format('dddd'),
        holiday_date: dayjs(formData.holiday_date, 'DD-MM-YYYY').format('YYYY-MM-DD')
      }
      const response = await axios.post('/api/hr/holiday/save', updatedFormData)

      if (response.status === 200) {
        setFormSuccessMessage(response.data.message)
        // Reset the form
        setFormData(defaultData)
        setErrors({})
        window.location.reload()
        // router.push('/hr/holiday-management/')
      } else {
        setFormErrorMessage(response.data.error)
      }
    } catch (error) {
      console.error(error)
      setFormErrorMessage('Unable to save data')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async e => {
    e.preventDefault()
    if (!validateForm()) return

    // Clear any previous messages
    setFormErrorMessage('')
    setFormSuccessMessage('')

    try {
      setLoading(true)
      // Convert the holiday date into the desired formats before sending
      const updatedFormData = {
        ...formData,
        holiday_dayname: dayjs(formData.holiday_date, 'DD-MM-YYYY').format('dddd'),
        holiday_date: dayjs(formData.holiday_date, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      }

      const response = await axios.post('/api/hr/holiday/update', updatedFormData)

      if (response.status === 200) {
        setFormSuccessMessage(response.data.message)
        // Reset the form
        setFormData(defaultData)
        setErrors({})
        window.location.reload()
        // router.push('/hr/holiday-management/')
      } else {
        setFormErrorMessage(response.data.error)
      }
    } catch (error) {
      console.error(error)
      setFormErrorMessage('Unable to save data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader />
  }

  // Update branch both in local state and in formData
  const handleBranchChange = event => {
    const newBranchID = event.target.value
    setBranch(newBranchID)
    handleFormChange('business_unit_id', newBranchID)
  }

  return (
    <Box width={'480px'} className='mx-5 px-5'>
      <Typography variant='h4' sx={{ fontWeight: 'bold', color: '#1568B6' }}>
        Holiday Addition Form
      </Typography>
      <Typography sx={{ color: 'red', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
        {formErrormessage}
      </Typography>
      <Typography sx={{ color: 'green', textAlign: 'center', marginTop: 3, fontWeight: 600 }}>
        {formSuccessmessage}
      </Typography>
      <form className='flex justify-center' onSubmit={holidayData === undefined ? handleSubmit : handleUpdate}>
        <Grid container spacing={5}>
          {/* Branch Selection */}
          <Grid item md={12} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
              Select Branch
            </FormLabel>
            <FormControl fullWidth sx={{ mt: 1 }}>
              <Select value={formData.business_unit_id} onChange={handleBranchChange} sx={{ width: '100%' }}>
                <MenuItem value={0}>Select One</MenuItem>
                {branches?.length > 0 &&
                  branches.map((branchItem, index) => (
                    <MenuItem key={index} value={branchItem.id}>
                      {branchItem.label}
                    </MenuItem>
                  ))}
              </Select>
              {errors.business_unit_id && (
                <Typography variant='caption' color='error'>
                  {errors.business_unit_id}
                </Typography>
              )}
            </FormControl>
          </Grid>

          {/* Holiday Name */}
          <Grid item md={12} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
              Name of the Holiday
            </FormLabel>
            <TextField
              fullWidth
              variant='outlined'
              value={formData.holiday_name}
              placeholder='Enter Name'
              onChange={e => handleFormChange('holiday_name', e.target.value)}
              className='mt-3'
              error={!!errors.holiday_name}
              helperText={errors.holiday_name}
              autoComplete='off'
            />
          </Grid>

          {/* Holiday Date */}
          <Grid item md={12} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
              Holiday Date
            </FormLabel>
            <Box className='mt-3'>
              <DynamicDatePicker
                //name='holiday_date'
                label="Holiday Date"
                defaultValue={formData.holiday_date}
                onChange={e => handleFormChange('holiday_date', e.target.value)}
                error={!!errors.holiday_date}
                helperText={errors.holiday_date}
                inputLabelProps={{ shrink: true }}

              />
            </Box>
          </Grid>

          {/* Submit Button */}
          <Grid item xs={12} className='flex justify-end align-middle'>
            <Button
              type='submit'
              variant='contained'
              sx={{ backgroundColor: '#1568B6', marginTop: 2 }}
            >
              {holidayData ? 'Update Holiday' : 'Save Holiday'}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  )
}

export default HolidayAddForm
