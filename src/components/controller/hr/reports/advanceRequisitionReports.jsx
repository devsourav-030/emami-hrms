import React, { createContext, useState } from 'react';
import writeXlsxFile from 'write-excel-file';
import dayjs from 'dayjs';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

export const AdvanceRequisitionReportContext = createContext();

export const AdvanceRequisitionReportProvider = ({ children }) => {

  const [alertMsg, setAlertMsg] = useState(null);

  const generateExcel = (data) => {
    if (!data || data.length === 0) {
      console.error("No data available to generate Excel");
      return;
    }

    const dynamicKeys = Object.keys(data[0]);

    const headerMapping = [
      { header: 'Employee ID', key: 'employee_id' },
      { header: 'Employee Name', key: 'full_name' },
      { header: 'Department', key: 'department' },
      { header: 'Job Title', key: 'job_title' },
      { header: 'Total Bill Amount', key: 'total_bill_amount' },
      { header: 'Purpose', key: 'purpose' },
      { header: 'Status', key: 'status' },
      { header: 'Created By', key: 'createdby' },
      { header: 'Created Time', key: 'created_time' },

    ];

    const headers = dynamicKeys.map(key => ({
      value: headerMapping[key] || key,
      type: String
    }));

    const worksheetData = [
      columns.map(col => ({ value: col.header, type: String })), // Headers
      ...data.map((item) =>
        columns.map(col => ({
          value: item[col.key] ?? "",
          type: typeof item[col.key] === 'number' ? Number : String
        }))
      )
    ];

    // Generate and download the Excel file
    writeXlsxFile(worksheetData, {
      fileName: 'Advance_Requsition_Report.xlsx'
    });
  };

  const handleSubmit = async (formData, e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', formData);

    const formattedData = {
      fromDate: dayjs(formData.fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      toDate: dayjs(formData.toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      branchId: formData.branch,
      branchId: formData.branch,
    };

    try {
      const response = await axios.post('/api/hr/reports/advance-requisition', formattedData);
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
    <AdvanceRequisitionReportContext.Provider value={{ generateExcel, handleSubmit, alertMsg }}>
      {children}
    </AdvanceRequisitionReportContext.Provider>
  );
};
