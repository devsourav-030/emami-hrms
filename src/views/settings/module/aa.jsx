'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'

import {
    Tab,
    Tabs,
    Typography,
    Grid,
    Button,
    TextField,
    FormLabel,
    Box,
    Autocomplete,
    Select,
    MenuItem,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails
} from '@mui/material'
import axios from 'axios'

// Internal Component Imports
import Loader from '@/components/loder'




const AddApprovalForm = ({ moduleID, approverNumbersData, EmpTypes, ModuleData }) => {
    const router = useRouter()

    const employeeTypeOptions = [
        { id: '0', label: 'Select One' },  // Adding default option
        ...EmpTypes.map(emp => ({
            id: emp.employee_type,
            label: emp.employee_type_name
        }))
    ];

    const [selectedEmployeeType, setSelectedEmployeeType] = useState('')
    const [employeeOptions, setEmployeeOptions] = useState([]) // Empty initially
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [formErrorMessage, setFormErrorMessage] = useState('')
    const [formSuccessMessage, setFormSuccessMessage] = useState('')
    const [selectedTab, setSelectedTab] = useState({})



    // Set default tab selection when approverNumbersData changes
    useEffect(() => {
        const defaultTabs = {}

        approverNumbersData.forEach(level => {
            if (level.approval_levels > 0 && selectedTab[level.aid] === undefined) {
                defaultTabs[level.aid] = 0 // Select first tab by default
            }
        })

        if (Object.keys(defaultTabs).length > 0) {
            setSelectedTab(prev => ({ ...prev, ...defaultTabs }))
        }
    }, [approverNumbersData])

    // Set employees list to empty initially
    useEffect(() => {
        setEmployeeOptions([]) // Ensure employees is empty initially
    }, [])

    // Fetch Employees based on selected employee type
    useEffect(() => {
        if (selectedEmployeeType) {
            // You can fetch employees based on the selected employee type, but here it's just an empty list
            console.log();

            setEmployeeOptions([]) // Set this to empty or populate based on the employee type
        } else {
            setEmployeeOptions([]) // Reset if no employee type is selected
        }
    }, [selectedEmployeeType])

    // Handle Tab Change
    const handleTabChange = businessUnitId => (event, newValue) => {
        setSelectedTab(prev => ({
            ...prev,
            [businessUnitId]: newValue
        }))
    }

    // Handle Employee Type Change
    const handleEmployeeTypeChange = e => {
        setSelectedEmployeeType(e.target.value)
    }

    const handleSubmit = async e => {
        e.preventDefault()


        // Create an array to hold the form data
        const formData = approverNumbersData
            .filter(level => level.approval_levels > 0)  // Only include levels with approval_levels > 0
            .map(level => {
                return level.approvalAccess.map((approver, tabIndex) => {
                    return {
                        bid: level.business_unit_id,  // business_unit_id
                        module_levels: approver.module_levels,  // approval level
                        emp_sap_id: approver.emp_sap_id,  // selected employee ID
                        employee_type: approver.employee_type || selectedEmployeeType // selected employee type
                    }
                })
            })
            .flat()  // Flatten the array because each level can have multiple approvers

        // Log the form data
        console.log('Form Data:', formData)
    }

    if (loading) return <Loader />

    return (
        <Grid container sx={{ height: '60vh', width: '80vw', maxWidth: '1080px' }} className='p-4'>
            <Grid item xs={12}>
                <Box>
                    <Divider>
                        <Typography variant='h5' sx={{ fontWeight: 'bold', color: '#1568B6' }}>
                            Approval Persons
                        </Typography>
                    </Divider>
                    <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>{formErrorMessage}</Typography>
                    <Typography sx={{ color: 'green', textAlign: 'center', mt: 3, fontWeight: 600 }}>
                        {formSuccessMessage}
                    </Typography>
                </Box>
                <form onSubmit={handleSubmit}>
                    <Box>
                        {approverNumbersData
                            .filter(level => level.approval_levels > 0)
                            .map(level => {
                                const sortedApprovers =
                                    level.approvalAccess.length > 0
                                        ? [...level.approvalAccess].sort((a, b) => a.module_levels - b.module_levels)
                                        : Array.from({ length: level.approval_levels }, (_, i) => ({
                                            module_levels: i + 1,
                                            label_text: 'Forwarding',
                                            button_text: 'Submit',
                                            employee_type: EmpTypes.length > 0 ? EmpTypes[0].employee_type : '',
                                            emp_sap_id: null // Default to null
                                        }))

                                return (
                                    <Accordion key={level.aid} className='my-2'>
                                        <AccordionSummary>
                                            <Typography variant='h5' className='font-semibold text-sm'>
                                                {level.bunit_name}
                                            </Typography>
                                        </AccordionSummary>
                                        <AccordionDetails className='bg-slate-50 p-3'>
                                            <Box>
                                                {/* Tabs Section */}
                                                <Tabs
                                                    value={selectedTab[level.aid] || 0}
                                                    onChange={handleTabChange(level.aid)}
                                                    variant='scrollable'
                                                    scrollButtons='auto'
                                                    sx={{ borderBottom: 1, borderColor: 'divider' }}
                                                >
                                                    {sortedApprovers.map((approver, tabIndex) => (
                                                        <Tab key={tabIndex} label={`Approver ${approver.module_levels}`} />
                                                    ))}
                                                </Tabs>

                                                {/* Tab Panels */}
                                                <Box sx={{ mt: 3 }}>
                                                    {sortedApprovers.map((approver, tabIndex) => (
                                                        <Box
                                                            key={tabIndex}
                                                            role='tabpanel'
                                                            hidden={selectedTab[level.aid] !== tabIndex}
                                                            sx={{ mt: 3 }}
                                                        >
                                                            {selectedTab[level.aid] === tabIndex && (
                                                                <Grid container spacing={5}>
                                                                    <Grid item md={12} sm={12} xs={12}>
                                                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Label Text</FormLabel>
                                                                        <TextField
                                                                            fullWidth
                                                                            value={approver.label_text}
                                                                            className='mt-3'
                                                                            required
                                                                            autoComplete='off'
                                                                        />
                                                                    </Grid>
                                                                    <Grid item md={6} sm={12} xs={12}>
                                                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Type</FormLabel>
                                                                        <Select
                                                                            fullWidth
                                                                            className='mt-2'
                                                                            value={approver.employee_type || selectedEmployeeType || '0'} // Set default to '0' if no employee type
                                                                            onChange={handleEmployeeTypeChange}
                                                                        >
                                                                            {employeeTypeOptions.map(etype => (
                                                                                <MenuItem key={etype.id} value={etype.id}>
                                                                                    {etype.label}
                                                                                </MenuItem>
                                                                            ))}
                                                                        </Select>
                                                                    </Grid>

                                                                    {/* Employee Dropdown */}
                                                                    {selectedEmployeeType != '0' && (
                                                                        <Grid item md={6} sm={12} xs={12}>
                                                                            {/* Dynamically setting the label based on employee type */}
                                                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                                                                                {selectedEmployeeType === 'Employee' ? 'Employee' : employeeTypeOptions.find(etype => etype.id === selectedEmployeeType)?.label || 'Employee'}
                                                                            </FormLabel>
                                                                            <Autocomplete
                                                                                disablePortal
                                                                                options={employeeOptions}
                                                                                renderInput={params => <TextField {...params} label='Select Employee' required />}
                                                                                fullWidth
                                                                                className='mt-3'
                                                                                clearOnEscape
                                                                                value={employeeOptions.find(emp => emp.id === approver.emp_sap_id) || null}
                                                                            />
                                                                        </Grid>
                                                                    )}

                                                                    {/* Label for Employee Type */}
                                                                    {selectedEmployeeType !== 'Employee' && selectedEmployeeType && (
                                                                        <Grid item md={6} sm={12} xs={12}>
                                                                            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>
                                                                                {employeeTypeOptions.find(etype => etype.id === selectedEmployeeType)?.label || 'Other Employee'}
                                                                            </FormLabel>
                                                                        </Grid>
                                                                    )}

                                                                    <Grid item md={12} sm={12} xs={12}>
                                                                        <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Button Text</FormLabel>
                                                                        <TextField
                                                                            fullWidth

                                                                            value={approver.button_text}
                                                                            className='mt-3'
                                                                            required
                                                                            autoComplete='off'
                                                                        />
                                                                    </Grid>
                                                                </Grid>
                                                            )}
                                                        </Box>
                                                    ))}
                                                </Box>
                                            </Box>
                                        </AccordionDetails>
                                    </Accordion>
                                )
                            })}
                        {/* Submit Button */}
                        <Box className='flex justify-end mt-0'>
                            <Button type='submit' variant='contained' sx={{ backgroundColor: '#1568B6', mt: 2 }}>
                                Save
                            </Button>
                        </Box>
                    </Box>
                </form>
            </Grid>
        </Grid>
    )
}

export default AddApprovalForm
