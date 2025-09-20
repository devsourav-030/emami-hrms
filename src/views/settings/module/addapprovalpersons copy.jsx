'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'


import { Card, CardContent, Typography, Grid, Button, TextField, FormLabel, Box, Autocomplete } from '@mui/material'

// External Imports
import axios from 'axios'

// Internal Component Imports
import Loader from '@/components/loder'



const AddApprovalForm = ({ moduleID, businessUnits, approverNumbersData, Employees }) => {
  const router = useRouter()

  const employeeOptions = Employees.map((emp) => ({
    id: emp.emp_sap_id,
    label: `${emp.prefix} ${emp.firstname} ${emp.lastname} [${emp.emp_sap_id}]`
  }));

  const initialData = {
    moduleID: moduleID
  }

  const [formData, setFormData] = useState(initialData)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [formErrorMessage, setFormErrorMessage] = useState('')
  const [formSuccessMessage, setFormSuccessMessage] = useState('')

  const [approvers, setApprovers] = useState([]) // Store array of selected approvers

  // Handle form change for each approver
  const handleApproverChange = (bid, moduleLevel, emp_sap_id) => {
    setApprovers(prevApprovers => {
      // Remove existing entry for this bid and moduleLevel
      const updatedApprovers = prevApprovers.filter(item => !(item.bid === bid && item.module_levels === moduleLevel));

      // Add new selection if employee is chosen
      if (emp_sap_id) {
        updatedApprovers.push({ bid, module_levels: moduleLevel, emp_sap_id });
      }

      return updatedApprovers;
    });
  };

  // Form submission handler
  const handleSubmit = async e => {
    e.preventDefault()
    setFormErrorMessage('')
    setFormSuccessMessage('')
    setLoading(true);

    try {
      const response = await axios.post('/api/settings/module/save-approval-persons', { formData: approvers, moduleID: moduleID })

      if (response.status === 200) {
        setFormSuccessMessage(response.data.message)
        router.push('/settings/module/')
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
    <Card className='m-5 p-5'>
      <CardContent>
        <Box className='flex justify-between'>
          <Typography variant='h4' sx={{ fontWeight: 'bold', color: '#1568B6' }}>
            Approval Persons
          </Typography>
        </Box>

        <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>{formErrorMessage}</Typography>
        <Typography sx={{ color: 'green', textAlign: 'center', mt: 3, fontWeight: 600 }}>
          {formSuccessMessage}
        </Typography>

        <form className="flex justify-center" onSubmit={handleSubmit}>
          <Grid container spacing={5}>
            {businessUnits.map((unit) => {
              // Find the matching approval level entries for this business unit
              const matchingApprovers = approverNumbersData.find(
                (approver) => approver.business_unit_id === unit.bid
              );

              return (
                <Grid item xs={12} key={unit.bid}>
                  {/* Business Unit Name */}
                  <Typography variant="h5" sx={{ fontWeight: 600, color: "black", mb: 2 }}>
                    {unit.bunit_name}
                  </Typography>

                  {/* Approvers Dropdowns */}
                  {matchingApprovers &&
                    Array.from({ length: matchingApprovers.approval_levels }).map((_, index) => (
                      <Grid item md={6} sm={6} xs={6} key={`${unit.bid}-${index}`}>
                        <FormLabel sx={{ fontWeight: 600, color: "black" }} className="text-lg">
                          {index + 1} {index === 0 ? "st" : index === 1 ? "nd" : index === 2 ? "rd" : "th"} Approver
                        </FormLabel>
                        <Autocomplete
                          disablePortal
                          options={employeeOptions}
                          getOptionLabel={(option) => option.label}
                          onChange={(event, newValue) =>
                            handleApproverChange(unit.bid, index + 1, newValue ? newValue.id : null)
                          }
                          renderInput={(params) => (
                            <TextField {...params} label="Select Employee" required />
                          )}
                          fullWidth
                          className="mt-3"
                        />
                      </Grid>
                    ))}
                </Grid>
              );
            })}

            {/* Submit Button */}
            <Grid item xs={12} className="flex justify-end align-middle">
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
