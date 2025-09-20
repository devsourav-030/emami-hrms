'use client';
import { useState, useEffect } from 'react';

import { Box, Grid, FormLabel, TextField, Autocomplete } from '@mui/material';
import axios from 'axios';

import Loader from '@/components/loder';

const SparshForm = ({ SparshCatData, businessUnitId, moduleID, initialSparsh = [], onSparshChange }) => {
    const [employeeOptions, setEmployeeOptions] = useState([]);
    const [selectedEmployees, setSelectedEmployees] = useState({}); // key: scatid
    const [loading, setLoading] = useState(false);

    // Initialize selectedEmployees from initialSparsh based on scatid
    useEffect(() => {
        if (initialSparsh && Array.isArray(initialSparsh) && initialSparsh.length > 0) {
            const initialSelected = {};

            initialSparsh.forEach((s) => {
                if (s && s.scatid !== undefined && s.scatid !== null) {
                    initialSelected[s.scatid] = s;
                }
            });
            setSelectedEmployees(initialSelected);
        }
    }, [initialSparsh]);



    useEffect(() => {
        fetchEmployees(businessUnitId, moduleID, 5);
    }, [SparshCatData]);

    const fetchEmployees = async (busUnitId, moduleID, empType) => {
        setLoading(true);

        try {
            const response = await axios.post('/api/settings/module/empmodulewise', {
                businessId: busUnitId,
                moduletId: moduleID,
                employeeType: empType,
            });

            // Build the options from the API response.
            let fetchedOptions = response.data.map((emp) => ({
                label: `${emp.prefix} ${emp.firstname} ${emp.lastname} (${emp.emp_sap_id})`,
                id: emp.emp_sap_id,
            }));

            // Merge any selected employee (per Sparsh category) into the options.
            Object.values(selectedEmployees).forEach((selectedEmp) => {
                if (selectedEmp && !fetchedOptions.some((opt) => opt.id === selectedEmp.id)) {
                    fetchedOptions.push(selectedEmp);
                }
            });

            setEmployeeOptions(fetchedOptions);
        } catch (error) {
            console.error('Error fetching employee list:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (scatid, newValue) => {
        setSelectedEmployees((prev) => {
            const updated = { ...prev, [scatid]: newValue };
            const sparshArray = Object.values(updated);

            if (onSparshChange) onSparshChange(sparshArray);

            return updated;
        });
    };

    return (
        <Box>
            {loading && <Loader />}
            {SparshCatData &&
                SparshCatData.map((cat) => (
                    <Grid key={cat.scatid} item md={12} sm={12} xs={12} className="my-2 mt-3">
                        <FormLabel sx={{ fontWeight: 600, color: 'black' }} className="ml-2">
                            {cat.cat_name}
                        </FormLabel>
                        <Autocomplete
                            fullWidth
                            name={`employee-${cat.scatid}`}
                            multiple={false}
                            disableCloseOnSelect
                            id={`employee-autocomplete-${cat.scatid}`}
                            options={employeeOptions}
                            getOptionLabel={(option) => option.label}
                            value={selectedEmployees[cat.scatid] || null}
                            onChange={(event, newValue) => {
                                // Attach the current category id to the selected employee object
                                const selectedWithCat = newValue ? { ...newValue, scatid: cat.scatid } : null;

                                handleCategoryChange(cat.scatid, selectedWithCat);
                            }}
                            renderInput={(params) => <TextField {...params} label="Employee" />}
                            isOptionEqualToValue={(option, value) =>
                                Number(option.id) === Number(value?.id)
                            }
                            sx={{ mt: 2 }}
                            required
                        />


                    </Grid>
                ))}
        </Box>
    );
};

export default SparshForm;
