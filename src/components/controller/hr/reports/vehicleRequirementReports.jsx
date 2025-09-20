import React, { createContext, useState } from 'react';
import writeXlsxFile from 'write-excel-file';
import dayjs from 'dayjs';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

export const VehicleRequirementReportContext = createContext();

export const VehicleRequirementReportProvider = ({ children }) => {

  const [alertMsg, setAlertMsg] = useState(null);

  const generateExcel = (data) => {
    if (!data || data.length === 0) {
      console.error("No data available to generate Excel");
      return;
    }

    const dynamicKeys = Object.keys(data[0]);

    const columns = [
      { header: 'Employee ID', key: 'employee_id' },
      { header: 'Employee Name', key: 'full_name' },
      { header: 'Department', key: 'department' },
      { header: 'Job Title', key: 'job_title' },
      { header: 'Requester Name', key: 'requester_name' },
      { header: 'Requester Designation', key: 'requester_designation' },
      { header: 'Purpose', key: 'purpose' },
      { header: 'Visitor Number', key: 'visitor_number' },
      { header: 'Journey Date', key: 'journy_date' },
      { header: 'Return Date', key: 'return_date' },
      { header: 'Reason', key: 'reason' },
      { header: 'Starting From', key: 'starting_from' },
      { header: 'Destination To', key: 'destination_to' },
      { header: 'Distance', key: 'distance' },
      { header: 'Created Date', key: 'createddate' },

    ];

    const headers = dynamicKeys.map(key => ({
      value: columns[key] || key,
      type: String
    }));

    const worksheetData = [
      headers,
      ...data.map((item) =>
        dynamicKeys.map(key => ({
          value: key === 'createddate' && item[key] && dayjs(item[key]).isValid()
            ? dayjs(item[key]).format('DD-MM-YYYY HH:mm')
            : item[key] ?? '',
          type: typeof item[key] === 'number' ? Number : String
        }))
      )
    ];

    // Generate and download the Excel file
    writeXlsxFile(worksheetData, {
      fileName: 'Vehicle_Requirement_Report.xlsx'
    });
  };

  const handleSubmit = async (formData, e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', formData);

    const formattedData = {
      fromDate: dayjs(formData.fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      toDate: dayjs(formData.toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      branchId: formData.branch,
    };

    try {
      const response = await axios.post('/api/hr/reports/vehicle-requirement', formattedData);
      console.log(response.data);
      if (response.status === 200 && response.data.length > 0) {
        generateExcel(response.data);
        setAlertMsg(<Alert severity="success" color="primary" className='font-semibold text-sm text-center bg-slate-100'> <AlertTitle>Generating Report.....</AlertTitle></Alert>);
        setTimeout(() => {
          setAlertMsg(null);
        }, 2500)
      } else {

        setAlertMsg(<Alert severity="error" color="primary" className='font-semibold text-sm text-center bg-slate-100'><AlertTitle>No data found for the selected date range.</AlertTitle></Alert>);
        setTimeout(() => {
          setAlertMsg(null);
        }, 5000)


      }
    } catch (error) {
      console.log(error);
      // Set alert message on error
      setAlertMsg('An error occurred while fetching data.');
    }
  };

  return (
    <VehicleRequirementReportContext.Provider value={{ generateExcel, handleSubmit, alertMsg }}>
      {children}
    </VehicleRequirementReportContext.Provider>
  );
};
