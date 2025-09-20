'use client'

// React Imports
import { useState, useEffect, useContext } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'
import { Card, CardContent, Typography, Grid, Button, TextField, FormLabel, Box, Autocomplete, InputAdornment } from '@mui/material'

// External Imports
import axios from 'axios'

// Internal Component Imports
import DynamicDatePicker from '@/components/date-picker/datePicker'
import dayjs from 'dayjs'
import Loader from '@/components/loder'
import { FamilyContext } from '@components/controller/profile/family/familyTab.jsx'

const AddFamilyForm = ({ fid, mode }) => {
  const router = useRouter()

  // Define initial data for adding a new family member
  const initialData = {
    family_name: '',
    family_dob: '',
    family_id: '',
  }

  // Use fid if provided; otherwise use initialData
  const [formData, setFormData] = useState(fid ? {
    family_name: fid.family_name || '',
    // Format the date from ISO to DD/MM/YYYY
    family_dob: fid.family_dob ? dayjs(fid.family_dob).format("DD/MM/YYYY") : '',
    family_id: fid.family_id || '',
  } : initialData)

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [formErrorMessage, setFormErrorMessage] = useState('')
  const [formSuccessMessage, setFormSuccessMessage] = useState('')
  const [relationOptions, setRelationOptions] = useState([])
  const [userID, setUserID] = useState("")
  const { fetchFamilyList } = useContext(FamilyContext)

  // Update formData if fid changes.
  useEffect(() => {
    if (fid) {
      setFormData({
        family_name: fid.family_name || '',
        family_dob: fid.family_dob ? dayjs(fid.family_dob).format("DD/MM/YYYY") : '',
        family_id: fid.family_id || '',
      })
    } else {
      setFormData(initialData)
    }
  }, [fid])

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

  // Fetch relation list
  const fetchRelation = async () => {
    try {
      const response = await axios.get('/api/hr/employee/family')
      const formattedRelation = response?.data?.map(relation => ({
        label: relation.name,
        id: relation.id
      })) || []
      setRelationOptions(formattedRelation)
    } catch (error) {
      console.error('Error fetching relation list:', error)
    }
  }

  useEffect(() => {
    fetchRelation()
  }, [])

  // Form change handler
  const handleFormChange = (field, value) => {
    setFormData(prevState => ({
      ...prevState,
      [field]: value
    }))
    setErrors(prevErrors => ({
      ...prevErrors,
      [field]: ''
    }))
  }

  // Form submission handler (only used in add or edit mode)
  const handleSubmit = async e => {
    e.preventDefault()
    // In view mode, do nothing.
    if (mode === "view") return

    setFormErrorMessage('')
    setFormSuccessMessage('')

    // Format the date and include the employee_id
    const payload = {
      ...formData,
      family_dob: dayjs(formData.family_dob, "DD/MM/YYYY").format('YYYY-MM-DD'),
      employee_id: userID,
    }

    setLoading(true)
    try {
      let response
      if (fid && fid.fid) {
        // Update the existing record using fid.fid
        response = await axios.post('/api/hr/employee/family/update', { id: fid.fid, ...payload })
      } else {
        // Add a new family member
        response = await axios.post('/api/hr/employee/family/save', payload)
        console.log("Save Response:", response)
      }

      if (response.status === 200) {
        setFormSuccessMessage(response.data?.message || (fid ? "Updated successfully!" : "Saved successfully!"))
        setTimeout(() => {
          setFormSuccessMessage('');
          fetchFamilyList(userID);
        }, 2000);
        
        // Optionally, reset the form if adding new record.
        if (!fid) {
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
        {fid ? (mode === "view" ? "Family Member Details" : "Update Family Member") : "Add Family Member"}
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
          
          {/* Select Relation */}
          <Grid item md={12} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
              Select Relation
            </FormLabel>
            <Autocomplete
              disablePortal
              options={relationOptions}
              getOptionLabel={option => option.label}
              // Preselect value if available.
              value={relationOptions.find(option => option.id === formData.family_id) || null}
              onChange={(event, newValue) => handleFormChange('family_id', newValue ? newValue.id : '')}
              renderInput={params => <TextField {...params} label='Relation' />}
              fullWidth
              className='mt-3'
              disabled={mode === "view"}
            />
          </Grid>

          {/* Family Member Name */}
          <Grid item md={12} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
              Family Member Name
            </FormLabel>
            <TextField
              sx={{ marginTop: 3 }}
              placeholder='Family Member Name'
              name='family_name'
              type='text'
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='ri-user-line' />
                  </InputAdornment>
                )
              }}
              InputLabelProps={{ shrink: true }}
              fullWidth
              value={formData.family_name}
              onChange={e => handleFormChange('family_name', e.target.value)}
              error={!!errors.family_name}
              helperText={errors.family_name}
              required
              
              disabled={mode === "view"}
            />
          </Grid>

          {/* Date of Birth */}
          <Grid item md={12} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
              Select Date of Birth
            </FormLabel>
            <Box className='mt-3'>
              <DynamicDatePicker
                //name='dob'
                //label="Date of Birth"
                //defaultValue={formData.from_date}   
                defaultValue={formData.family_dob ? dayjs(formData.family_dob, "DD/MM/YYYY") : null}            
                //value={formData.family_dob}
                onChange={e => handleFormChange('family_dob', e.target.value)}
                maxDate="0" 
                required
                disabled={mode === "view"}
              />
              
            </Box>
          </Grid>

          {/* Submit Button */}
          {mode !== "view" && (
            <Grid item xs={12} className='flex justify-end align-middle'>
              <Button type='submit' variant='contained' sx={{ backgroundColor: '#1568B6', mt: 2 }}>
                {fid ? "Update" : "Save"}
              </Button>
            </Grid>
          )}
        </Grid>
      </form>
    </Box>
  )
}

export default AddFamilyForm
