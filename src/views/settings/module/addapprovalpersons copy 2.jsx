'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'

import { Card, CardContent, Typography, Grid, Button, TextField, FormLabel, Box, Autocomplete, MenuItem, Select } from '@mui/material'

// External Imports
import axios from 'axios'

// Internal Component Imports
import Loader from '@/components/loder'

const AddApprovalForm = ({ moduleID, businessUnits, approverNumbersData, Employees }) => {


  const router = useRouter();

  const employeeOptions = Employees.map((emp) => ({
    id: emp.emp_sap_id,
    label: `${emp.prefix} ${emp.firstname} ${emp.lastname} [${emp.emp_sap_id}]`
  }));

  const [approvers, setApprovers] = useState([]); // Store selected approvers
  const [approverTypes, setApproverTypes] = useState({}); // Store approver types (1 = Employee, 2 = Department Head)
  const [selectedEmployees, setSelectedEmployees] = useState({}); // Store selected employee per approver

  const [formErrorMessage, setFormErrorMessage] = useState('');
  const [formSuccessMessage, setFormSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);




  // Handle Approver Type Change (Employee or Department Head)
  const handleApproverTypeChange = (bid, moduleLevel, type) => {
    setApproverTypes(prev => ({ ...prev, [`${bid}-${moduleLevel}`]: type }));

    // If switching to Department Head, reset the employee selection
    if (type === 2) {
      setSelectedEmployees(prev => ({ ...prev, [`${bid}-${moduleLevel}`]: null }));
      handleApproverChange(bid, moduleLevel, type, null);
    }
  };

  // Handle Approver Selection Change
  const handleApproverChange = (bid, moduleLevel, employeeType, emp_sap_id) => {
    setApprovers(prevApprovers => {
      const updatedApprovers = prevApprovers.filter(item => !(item.bid === bid && item.module_levels === moduleLevel));

      updatedApprovers.push({
        bid,
        module_levels: moduleLevel,
        employee_type: employeeType,
        emp_sap_id: employeeType === 1 ? emp_sap_id : 0 // If Department Head, set emp_sap_id to 0
      });

      return updatedApprovers;
    });

    if (employeeType === 1) {
      setSelectedEmployees(prev => ({ ...prev, [`${bid}-${moduleLevel}`]: emp_sap_id }));
    }
  };

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormErrorMessage('');
    setFormSuccessMessage('');

    setLoading(true);

    try {
      const response = await axios.post('/api/settings/module/save-approval-persons', { formData: approvers, moduleID: moduleID });

      if (response.status === 200) {
        setFormSuccessMessage(response.data.message);
        window.location.reload();
      } else {
        setFormErrorMessage(response.data.error || "Something went wrong");
      }
    } catch (error) {
      setFormErrorMessage('Unable to save data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <Card className="m-5 p-5">
      <CardContent>
        <Box className="flex justify-between">
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1568B6' }}>
            Approval Persons
          </Typography>
        </Box>

        <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>{formErrorMessage}</Typography>
        <Typography sx={{ color: 'green', textAlign: 'center', mt: 3, fontWeight: 600 }}>{formSuccessMessage}</Typography>
        {approverNumbersData.length === 0 && (
          <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>No Approval Level Set For This Module</Typography>
        )}
        <form className="flex justify-center" onSubmit={handleSubmit}>
          <Grid container spacing={5}>
            {businessUnits.map((unit) => {
              const matchingApprovers = approverNumbersData.find((approver) => approver.business_unit_id === unit.bid);

              return (
                <Grid item xs={12} key={unit.bid}>
                  {/* Business Unit Name */}
                  <Typography variant="h5" sx={{ fontWeight: 600, color: "black", mb: 2 }}>
                    {unit.bunit_name}
                  </Typography>

                  {/* Approvers Dropdowns */}
                  {matchingApprovers &&
                    Array.from({ length: matchingApprovers.approval_levels }).map((_, index) => {
                      const moduleLevel = index + 1;
                      const approverKey = `${unit.bid}-${moduleLevel}`;
                      const selectedType = approverTypes[approverKey] || 1; // Default: Employee
                      const selectedEmployee = selectedEmployees[approverKey] || '';

                      return (
                        <Grid item md={6} sm={6} xs={6} key={approverKey}>
                          {/* Approver Type Label */}
                          <FormLabel sx={{ fontWeight: 600, color: "black" }} className="text-lg">
                            {moduleLevel} {moduleLevel === 1 ? "st" : moduleLevel === 2 ? "nd" : moduleLevel === 3 ? "rd" : "th"} Approver Type
                          </FormLabel>

                          {/* Approver Type Dropdown (Employee / Department Head) */}
                          <Select
                            value={selectedType}
                            onChange={(event) => handleApproverTypeChange(unit.bid, moduleLevel, event.target.value)}
                            fullWidth
                            className="mt-2"
                          >
                            <MenuItem value={1}>Employee</MenuItem>
                            <MenuItem value={2}>Department Head</MenuItem>
                          </Select>

                          {/* Approver Level Label (NEWLY ADDED) */}


                          {/* Employee Selection Dropdown (Hidden if Department Head is chosen) */}
                          {selectedType === 1 && (
                            <>
                              <Typography variant="body1" sx={{ fontWeight: 500, color: "#333", mt: 2 }}>
                                Level {moduleLevel} Approver
                              </Typography>
                              <Autocomplete
                                disablePortal
                                options={employeeOptions}
                                getOptionLabel={(option) => option.label}
                                onChange={(event, newValue) =>
                                  handleApproverChange(unit.bid, moduleLevel, selectedType, newValue ? newValue.id : null)
                                }
                                value={employeeOptions.find(emp => emp.id === selectedEmployee) || null}
                                renderInput={(params) => (
                                  <TextField {...params} label="Select Employee" required />
                                )}
                                fullWidth
                                className="mt-3"
                              />
                            </>
                          )}
                        </Grid>
                      );
                    })}
                </Grid>
              );
            })}

            {/* Submit Button */}
            {approverNumbersData.length > 0 && (
              <Grid item xs={12} className="flex justify-end align-middle">
                <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", mt: 2 }}>
                  Save
                </Button>
              </Grid>
            )}
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddApprovalForm;
