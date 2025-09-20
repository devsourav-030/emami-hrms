'use client'

// React Imports
import { useState, useEffect, useContext } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'
import { Card, CardContent, Typography, Grid, Button, TextField, FormLabel, Box, Autocomplete, InputAdornment } from '@mui/material'

// External Imports
import axios from 'axios'
import dayjs from 'dayjs'

// Internal Component Imports
import DynamicDatePicker from '@/components/date-picker/datePicker'
import { DrawerContext } from '@/components/drawer/drawer'
import { FamilyContext } from '@components/controller/profile/family/familyTab.jsx'

import Loader from '@/components/loder'

const AddFamilyForm = ({userID}) => {
    const router = useRouter()

    const initialData = {
        family_name: '',
        family_dob: '',
        family_id: '',
    }

    const [formData, setFormData] = useState(initialData)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [formErrorMessage, setFormErrorMessage] = useState('')
    const [formSuccessMessage, setFormSuccessMessage] = useState('')
    const [relationOptions, setRelationOptions] = useState([])
    const [userId, setUserId] = useState("")


    // Use Drawer Context
    const { toggleDrawer } = useContext(DrawerContext)

    // Use Context API
    const { fetchFamilyList } = useContext(FamilyContext)

    useEffect(() => {
        const tokenData = window.localStorage.getItem('tokenData')
        if (tokenData) {
            try {
                const token = JSON.parse(tokenData)
                if (token?.userReportingSAPEmpId) {
                    setUserId(token.username)
                }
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
            }))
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

    // Form submission handler
    const handleSubmit = async e => {
        e.preventDefault()
        setFormErrorMessage('')
        setFormSuccessMessage('')

        try {
            formData.family_dob = dayjs(formData.family_dob, "DD/MM/YYYY").format('YYYY-MM-DD')
            formData.employee_id = userID

            setLoading(true)
            const response = await axios.post('/api/hr/employee/family/save', formData)
            if (response.status === 200) {
                setFormSuccessMessage(response.data?.message || "Saved successfully!")
                setFormData(initialData)
                setErrors({})
                // Close the drawer after submission
                toggleDrawer('right', false)
                fetchFamilyList(userId);
                 window.location.reload()
                // router.push('/my-profile')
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
                Add Family Member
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
                            onChange={(event, newValue) => handleFormChange('family_id', newValue ? newValue.id : '')}
                            renderInput={params => <TextField {...params} label='Relation' />}
                            fullWidth
                            className='mt-3'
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
                            //value={formData.family_name}
                            onChange={e => handleFormChange('family_name', e.target.value)}
                            error={!!errors.family_name}
                            helperText={errors.family_name}
                            autoComplete='off'
                            required
                        />
                    </Grid>

                    {/* Date of Birth */}
                    <Grid item md={12} sm={12} xs={12}>
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }} className='text-lg'>
                            Select Date of Birth
                        </FormLabel>
                        <Box className='mt-3'>
                            <DynamicDatePicker
                                name='dob'
                                label="Date of Birth"
                                minDays={36500}      
                                maxDays={0}
                                //value={formData.family_dob}
                                onChange={e => handleFormChange('family_dob', e.target.value)}
                                required
                            />
                        </Box>
                    </Grid>

                    {/* Submit Button */}
                    <Grid item xs={12} className='flex justify-end align-middle'>
                        <Button type='submit' variant='contained' sx={{ backgroundColor: '#1568B6', mt: 2 }}>
                            Save
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </Box>
    )
}

export default AddFamilyForm
