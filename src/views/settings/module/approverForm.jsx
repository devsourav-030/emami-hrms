'use client';
import { useState, useEffect } from 'react';

import {
  Box,
  Grid,
  FormLabel,
  TextField,
  Select,
  MenuItem,
  FormControl,
  Autocomplete,
} from '@mui/material';
import axios from 'axios';

import Loader from '@/components/loder';
import SparshForm from './sparshForm';

const ApproverForm = ({
  moduleID,
  employeeTypeOptions,
  businessUnitId,
  SparshCatData,
  data = {},
  onDataChange,
}) => {
  // Initialize with dedicated fields:
  const initialData = {
    moduleID,
    business_unit_id: businessUnitId,
    module_levels: data.module_levels,
    employee_type: data.employee_type !== undefined ? data.employee_type : 0,
    employee: data.employee || [],
    sparsh: data.sparsh || [], // new field for Sparsh selections
    label_text: data.label_text || '',
    button_text: data.button_text || '',
    sap_employee_ids: data.employee ? data.employee.map((item) => item.id) : [],
    ...data,
  };

  const [formData, setFormData] = useState(initialData);
  const [employeeOptions, setEmployeeOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const isMultiple = Number(formData.employee_type) === 4;
  const showEmployeeField = Number(formData.employee_type) === 1 || Number(formData.employee_type) === 4 || Number(formData.employee_type) === 6;
  const showSparshField = Number(formData.employee_type) === 5;

  // Update formData when data prop changes
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      ...data,
      employee: data.employee || [],
      sparsh: data.sparsh || [],
      sap_employee_ids: data.employee ? data.employee.map((item) => item.id) : [],
    }));
  }, [data]);

  // Fetch normal employee options if needed
  useEffect(() => {
    if (formData.employee_type === 1 || formData.employee_type === 4 || formData.employee_type === 6) {
      fetchEmployees(businessUnitId, moduleID, formData.employee_type);
    } else {
      setEmployeeOptions([]);
    }
  }, [formData.employee_type]);

  /*   const fetchEmployees = async (busUnitId, moduleID, empType) => {
     setLoading(true);
 
     try {
       const response = await axios.post('/api/settings/module/empmodulewise', {
         businessId: busUnitId,
         moduletId: moduleID,
         employeeType: empType,
       });
 
       const options = response.data.map((emp) => ({
         label: `${emp.prefix} ${emp.firstname} ${emp.lastname} (${emp.emp_sap_id})`,
         id: emp.emp_sap_id,
       }));
 
       setEmployeeOptions(options);
 
       if (formData.sap_employee_ids && formData.sap_employee_ids.length > 0) {
         const preselected = options.filter((opt) =>
           formData.sap_employee_ids.includes(opt.id)
         );
 
         handleFormChange('employee', preselected);
       } else if (formData.employee && formData.employee.length > 0) {
         if (isMultiple) {
           const validSelections = formData.employee.filter((sel) =>
             options.some((opt) => opt.id === sel.id)
           );
 
           handleFormChange('employee', validSelections);
         } else {
           const existing = options.find((opt) => opt.id === formData.employee[0]?.id);
 
           handleFormChange('employee', existing ? [existing] : []);
         }
       }
     } catch (error) {
       console.error('Error fetching employee list:', error);
     } finally {
       setLoading(false);
     }
   };
  */

  const fetchEmployees = async (busUnitId, moduleID, empType) => {
    setLoading(true);

    try {
      const response = await axios.post('/api/settings/module/empmodulewise', {
        businessId: busUnitId,
        moduletId: moduleID,
        employeeType: empType,
      });

      // Build the fetched options from the API response.
      const fetchedOptions = response.data.map((emp) => ({
        label: `${emp.prefix} ${emp.firstname} ${emp.lastname} (${emp.emp_sap_id})`,
        id: emp.emp_sap_id,
      }));

      // Merge in any already-selected employee(s) that might not be in the fetchedOptions.
      const mergedOptions = [...fetchedOptions];

      if (formData.employee && formData.employee.length > 0) {
        formData.employee.forEach((selectedEmp) => {
          if (!mergedOptions.find((opt) => opt.id === selectedEmp.id)) {
            mergedOptions.push(selectedEmp);
          }
        });
      }

      setEmployeeOptions(mergedOptions);

      // Update the selection based on the merged options.
      if (formData.sap_employee_ids && formData.sap_employee_ids.length > 0) {
        const preselected = mergedOptions.filter((opt) =>
          formData.sap_employee_ids.includes(opt.id)
        );

        handleFormChange('employee', preselected);
      } else if (formData.employee && formData.employee.length > 0) {
        if (isMultiple) {
          const validSelections = formData.employee.filter((sel) =>
            mergedOptions.some((opt) => opt.id === sel.id)
          );

          handleFormChange('employee', validSelections);
        } else {
          const existing = mergedOptions.find(
            (opt) => opt.id === formData.employee[0]?.id
          );


          // If the selected value isn’t in the options, preserve the current selection.
          handleFormChange('employee', existing ? [existing] : formData.employee);
        }
      }
    } catch (error) {
      console.error('Error fetching employee list:', error);
    } finally {
      setLoading(false);
    }
  };


  const handleFormChange = (field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };


      // Update computed sap_employee_ids if normal employees change
      if (field === 'employee') {
        updated.sap_employee_ids = value.map((item) => item.id);
      }

      if (onDataChange) onDataChange(updated);

      return updated;
    });
  };

  const handleEmployeeTypeChange = (e) => {
    const val = Number(e.target.value);

    setEmployeeOptions([]);

    if (val !== 1 && val !== 4) {
      // Clear normal employee selections if not type 1 or 4
      handleFormChange('employee', []);
      handleFormChange('sap_employee_ids', []);
    }

    handleFormChange('employee_type', val);
  };

  if (loading) return <Loader />;

  return (
    <Box sx={{ mt: 3 }} className="px-3">
      <Box sx={{ mt: 3 }}>
        <Grid container spacing={5}>
          <Grid item md={12} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Label Text</FormLabel>
            <TextField
              fullWidth
              name="label_text"
              required
              autoComplete="off"
              placeholder="Enter label text"
              value={formData.label_text}
              onChange={(e) => handleFormChange('label_text', e.target.value)}
              sx={{ mt: 3 }}
            />
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee Type</FormLabel>
            <FormControl fullWidth sx={{ mt: 2 }}>
              <Select
                fullWidth
                name="employee_type"
                value={formData.employee_type}
                onChange={handleEmployeeTypeChange}
                displayEmpty
              >
                {employeeTypeOptions.map((etype) => (
                  <MenuItem key={etype.id} value={etype.id}>
                    {etype.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          {showEmployeeField && !showSparshField && (
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Employee</FormLabel>
              <Autocomplete
                name="Employee"
                multiple={isMultiple}
                disableCloseOnSelect
                id="employee-autocomplete"
                options={employeeOptions}
                getOptionLabel={(option) => option.label}
                value={isMultiple ? formData.employee : formData.employee[0] || null}
                onChange={(event, newValue) => {
                  if (isMultiple) {
                    handleFormChange('employee', newValue);
                  } else {
                    handleFormChange('employee', newValue ? [newValue] : []);
                  }
                }}
                renderInput={(params) => <TextField {...params} label="Employee" />}
                isOptionEqualToValue={(option, value) => Number(option.id) === Number(value.id)}
                sx={{ mt: 2 }}
                required={showEmployeeField}
              />
            </Grid>
          )}
          {showSparshField && (
            <Grid item md={6} sm={12} xs={12}>
              <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Sparsh Category</FormLabel>
              <SparshForm
                SparshCatData={SparshCatData}
                businessUnitId={businessUnitId}
                moduleID={moduleID}
                initialSparsh={formData.sparsh}
                onSparshChange={(newSparsh) => handleFormChange('sparsh', newSparsh)}
              />
            </Grid>
          )}
          <Grid item md={12} sm={12} xs={12}>
            <FormLabel sx={{ fontWeight: 600, color: 'black' }}>Button Text</FormLabel>
            <TextField
              fullWidth
              name="button_text"
              required
              autoComplete="off"
              placeholder="Enter button text"
              value={formData.button_text}
              onChange={(e) => handleFormChange('button_text', e.target.value)}
              sx={{ mt: 3 }}
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default ApproverForm;
