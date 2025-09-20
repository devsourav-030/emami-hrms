'use client'

// React Imports
import { useState, useEffect, useContext } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'
import { Typography, Grid, Button, TextField, FormLabel, Box } from '@mui/material'

// External Imports
import axios from 'axios'

import Loader from '@/components/loder' // Fixed import

const EditPriceForm = ({ priceData }) => {
  console.log(priceData);
  const router = useRouter(); // Fix: Initialize useRouter



  const initialData = {
    vehicle_type_name: priceData[0].journy_type_name,
    fuel_price: priceData[0].ta_per_km,
    jour_id: priceData[0].jour_type_id,
  }

  const [formData, setFormData] = useState(initialData)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [formErrorMessage, setFormErrorMessage] = useState('')
  const [formSuccessMessage, setFormSuccessMessage] = useState('')
  const [userID, setUserID] = useState("")

  // Update formData if priceData changes
  useEffect(() => {
    if (priceData) {
      setFormData({
        vehicle_type_name: priceData[0].journy_type_name || '',
        fuel_price: priceData[0].ta_per_km || '',
        jour_id: priceData[0].jour_type_id || '',
      })
    } else {
      setFormData(initialData)
    }
  }, [priceData])

  // Set userID from local storage
  useEffect(() => {
    const tokenData = window.localStorage.getItem('tokenData')
    if (tokenData) {
      try {
        const token = JSON.parse(tokenData)
        setUserID(token.userID)
      } catch (error) {
        console.error("Error parsing tokenData:", error)
      }
    }
  }, [])

  // Form change handler
  const handleFormChange = (field, value) => {
    setFormData(prevState => ({
      ...prevState,
      [field]: value,
    }))
    setErrors(prevErrors => ({
      ...prevErrors,
      [field]: '',
    }))
  }

  // Form submission handler
  const handleSubmit = async e => {
    e.preventDefault()
    setFormErrorMessage('')
    setFormSuccessMessage('')

    if (!userID) {
      setFormErrorMessage('User ID is missing. Please log in again.');
      return;
    }

    // Prepare the payload
    const payload = {
      ...formData,
      userID,
    }

    setLoading(true)
    try {
      let response
      if (formData.jour_id > 0) { // Fix: Check for valid ID before update

        response = await axios.post('/api/settings/general/oil-pricing/oil-price-details/update', payload)
      }

      if (response.status === 200) {


        setFormSuccessMessage(response.data?.message || "Saved successfully!")
        setTimeout(() => {
          handleClose(true)
        }, 2000)
        //router.push(`/settings/general/oil-pricing`)
        setTimeout(() => {

          window.location.reload();


        }, 2000)


        if (!priceData) {
          setFormData(initialData)
          setErrors({})
        }
      } else {
        setFormErrorMessage(response.data?.error || "An error occurred.")
      }
    } catch (error) {
      console.error('Error saving form data:', error)
      setFormErrorMessage('Unable to save data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Loader />

  return (
    <Box className='px-5'>
      <Typography variant='h4' sx={{ fontWeight: 'bold', color: '#1568B6', marginBottom: '1rem' }}>
        {priceData ? "Edit Price Details" : "Add Price Details"}
      </Typography>

      {/* Error & Success Messages */}
      {formErrorMessage && (
        <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>
          {formErrorMessage}
        </Typography>
      )}
      {formSuccessMessage && (
        <Typography sx={{ color: 'green', textAlign: 'center', mt: 3, fontWeight: 600 }}>
          {formSuccessMessage}
        </Typography>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Grid container spacing={5} sx={{ width: '28vw', minWidth: '450px' }}>
          {/* Vehicle Type (read-only) */}
          <Grid item xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
              Vehicle Type
            </FormLabel>
            <TextField
              sx={{ marginTop: 3 }}
              placeholder='Vehicle Type'
              name='vehicle_type_name'
              type='text'
              fullWidth
              value={formData.vehicle_type_name}
              onChange={e => handleFormChange('vehicle_type_name', e.target.value)}
              error={!!errors.vehicle_type_name}
              helperText={errors.vehicle_type_name}
              InputProps={{ readOnly: true }}
            />
          </Grid>

          {/* Fuel Price */}
          <Grid item xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
              Fuel Price
            </FormLabel>
            <TextField
              sx={{ marginTop: 3 }}
              placeholder='Fuel Price'
              name='fuel_price'
              type='number' // Fix: Ensure numeric input
              fullWidth
              value={formData.fuel_price}
              onChange={e => handleFormChange('fuel_price', e.target.value)}
              error={!!errors.fuel_price}
              helperText={errors.fuel_price}
              required
            />
          </Grid>

          {/* Submit Button */}
          <Grid item xs={12} className='flex justify-end align-middle'>
            <Button type='submit' variant='contained' sx={{ backgroundColor: '#1568B6', mt: 2 }}>
              {priceData ? "Update" : "Save"}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  )
}

export default EditPriceForm
