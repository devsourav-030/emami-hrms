'use client'

// React Imports
import { useState, useEffect } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'

import { Card, CardContent, Typography, Grid, Button, TextField, FormLabel, Box, Autocomplete, Select, MenuItem } from '@mui/material'

// External Imports
import axios from 'axios'

// Internal Component Imports
import Loader from '@/components/loder'

const AddApprovalForm = ({ moduleID, businessUnits, approverNumbersData, Employees, AccesserData }) => {
    const router = useRouter()

    const employeeOptions = Employees.map((emp) => ({
        id: emp.emp_sap_id,
        label: `${emp.prefix} ${emp.firstname} ${emp.lastname} [${emp.emp_sap_id}]`
    }));

    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [formErrorMessage, setFormErrorMessage] = useState('')
    const [formSuccessMessage, setFormSuccessMessage] = useState('')
    const [approvers, setApprovers] = useState([])

    // Load default approvers from AccesserData
    useEffect(() => {
        const defaultApprovers = AccesserData.map(({ business_unit_id, module_levels, emp_sap_id, employee_type }) => ({
            bid: business_unit_id,
            module_levels,
            emp_sap_id,
            employee_type: employee_type || 1 // Default to Employee (1)
        }));

        setApprovers(defaultApprovers);
    }, [AccesserData]);

    // Handle changes in Approver Type
    const handleApproverTypeChange = (bid, moduleLevel, employeeType) => {
        setApprovers((prevApprovers) => {
            const updatedApprovers = prevApprovers.map((item) => {
                if (item.bid === bid && item.module_levels === moduleLevel) {
                    return { ...item, employee_type: employeeType, emp_sap_id: employeeType === 2 ? 0 : item.emp_sap_id };
                }


                return item;
            });

            return updatedApprovers;
        });
    };

    // Handle form change for Employee selection
    const handleFormChange = (bid, moduleLevel, emp_sap_id) => {
        setApprovers((prevApprovers) => {
            const updatedApprovers = prevApprovers.map((item) => {
                if (item.bid === bid && item.module_levels === moduleLevel) {
                    return { ...item, emp_sap_id };
                }


                return item;
            });

            return updatedApprovers;
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormErrorMessage('');
        setFormSuccessMessage('');
        setLoading(true);

        try {
            const response = await axios.post('/api/settings/module/edit-approval-persons', { formData: approvers, moduleID });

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
                            // Find matching approval levels for this business unit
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
                                        Array.from({ length: matchingApprovers.approval_levels }).map((_, index) => {
                                            const moduleLevel = index + 1;

                                            // Get default selected approver from approvers state
                                            const selectedApprover = approvers.find(
                                                (approver) => approver.bid === unit.bid && approver.module_levels === moduleLevel
                                            );

                                            const selectedEmployeeType = selectedApprover?.employee_type || 1;

                                            const selectedEmployee = employeeOptions.find(
                                                (emp) => emp.id === selectedApprover?.emp_sap_id
                                            );

                                            return (
                                                <Grid item md={6} sm={6} xs={6} key={`${unit.bid}-${index}`}>
                                                    {/* Approver Type Dropdown */}
                                                    <FormLabel sx={{ fontWeight: 600, color: "black" }} className="text-lg">
                                                        {moduleLevel} {moduleLevel === 1 ? "st" : moduleLevel === 2 ? "nd" : moduleLevel === 3 ? "rd" : "th"} Approver Type
                                                    </FormLabel>

                                                    <Select
                                                        value={selectedEmployeeType}
                                                        onChange={(event) =>
                                                            handleApproverTypeChange(unit.bid, moduleLevel, event.target.value)
                                                        }
                                                        fullWidth
                                                        className="mt-2"
                                                    >
                                                        <MenuItem value={1}>Employee</MenuItem>
                                                        <MenuItem value={2}>Department Head</MenuItem>
                                                    </Select>

                                                    {/* Approver Level Label */}


                                                    {/* Employee Selection Dropdown (Hidden if Department Head is chosen) */}
                                                    {selectedEmployeeType === 1 && (
                                                        <>
                                                            <Typography variant="body1" sx={{ fontWeight: 500, color: "#333", mt: 2 }}>
                                                                Level {moduleLevel} Approver
                                                            </Typography>
                                                            <Autocomplete
                                                                disablePortal
                                                                options={employeeOptions}
                                                                getOptionLabel={(option) => option.label}
                                                                value={selectedEmployee || null}
                                                                onChange={(event, newValue) =>
                                                                    handleFormChange(unit.bid, moduleLevel, newValue ? newValue.id : null)
                                                                }
                                                                renderInput={(params) => (
                                                                    <TextField {...params} label="Select Employee" required />
                                                                )}
                                                                fullWidth
                                                                className="mt-3"
                                                                clearOnEscape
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
                        <Grid item xs={12} className="flex justify-end align-middle">
                            <Button type="submit" variant="contained" sx={{ backgroundColor: "#1568B6", mt: 2 }}>
                                Save
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Card>
    );
};

export default AddApprovalForm;
