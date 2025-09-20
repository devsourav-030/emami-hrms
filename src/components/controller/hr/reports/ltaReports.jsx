import React, { createContext, useState } from 'react';
import writeXlsxFile from 'write-excel-file';
import dayjs from 'dayjs';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

export const LtaReportContext = createContext();

export const LtaReportProvider = ({ children }) => {
  const [alertMsg, setAlertMsg] = useState(null);


  // const generateExcel = (data) => {
  //   // Define the columns for the Excel file
  //   const columns = [

  //     { header: 'Employee ID', key: 'employee_id' },
  //     { header: 'Employee Name', key: 'full_name' },
  //     { header: 'Department', key: 'department' },
  //     { header: 'Job Title', key: 'job_title' },
  //     { header: 'Visitor Number', key: 'visitor_number' },
  //     { header: 'To Date', key: 'to_date' },
  //     { header: 'From Date', key: 'from_date' },
  //     { header: 'Journey Date', key: 'journy_date' },
  //     { header: 'Place Name', key: 'place_name' },
  //     { header: 'Train Fare', key: 'train_fare' },
  //     { header: 'Amount', key: 'amount' },   
  //     { header: 'Created By', key: 'createdby' },
  //     { header: 'Status', key: 'status' },
  //     { header: 'Financial Year', key: 'financial_year' },
  //     { header: 'Created Time', key: 'created_time' },

  //   ];

  //   // Create an array starting with the header row
  //   const worksheetData = [columns.map(col => col.header)];

  //   // Loop through the data and create rows
  //   data.forEach((item) => {
  //     const row = columns.map(col => item[col.key] ?? ""); // Use a default empty string if key doesn't exist
  //     worksheetData.push(row);
  //   });

  //   // Create a new workbook and convert the data to a worksheet
  //   const workbook = XLSX.utils.book_new();
  //   const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  //   XLSX.utils.book_append_sheet(workbook, worksheet, 'Lta Report');

  //   // Generate Excel file and trigger download
  //   XLSX.writeFile(workbook, 'Lta_Report.xlsx');
  // };

  const generateExcel = (data) => {
    if (!data || data.length === 0) {
      console.error("No data available to generate Excel");
      return;
    }

    const dynamicKeys = Object.keys(data[0]);

    // Define the columns for the Excel file
    const headerMapping = [
      { header: 'Employee ID', key: 'employee_id' },
      { header: 'Employee Name', key: 'full_name' },
      { header: 'Department', key: 'department' },
      { header: 'Job Title', key: 'job_title' },
      { header: 'Visitor Number', key: 'visitor_number' },
      { header: 'To Date', key: 'to_date' },
      { header: 'From Date', key: 'from_date' },
      { header: 'Journey Date', key: 'journy_date' },
      { header: 'Place Name', key: 'place_name' },
      { header: 'Train Fare', key: 'train_fare' },
      { header: 'Amount', key: 'amount' },
      { header: 'Created By', key: 'createdby' },
      { header: 'Status', key: 'status' },
      { header: 'Financial Year', key: 'financial_year' },
      { header: 'Created Time', key: 'created_time' }
    ];

    const headers = dynamicKeys.map(key => ({
      value: headerMapping[key] || key,
      type: String
    }));

    // Format data for write-excel-file
    const worksheetData = [
      headers,
      ...data.map((item) =>
        dynamicKeys.map(key => ({
          value: key === 'created_time' && item[key] && dayjs(item[key]).isValid()
            ? dayjs(item[key]).format('DD-MM-YYYY HH:mm')
            : item[key] ?? '',
          type: typeof item[key] === 'number' ? Number : String
        }))
      )
    ];

    // Generate and download the Excel file
    writeXlsxFile(worksheetData, {
      fileName: 'Lta_Report.xlsx'
    });
  };

  const handleSubmit = async (formData, e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', formData);

    // Format dates using dayjs
    const formattedData = {
      fromDate: dayjs(formData.fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      toDate: dayjs(formData.toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      branchId: formData.branch,
    };

    try {
      const response = await axios.post('/api/hr/reports/lta', formattedData);
      console.log(response.data);
      if (response.status === 200 && response.data.length > 0) {
        generateExcel(response.data);
        setAlertMsg(<Alert severity="success" color="primary" className='font-semibold text-sm text-center bg-slate-100'> <AlertTitle>Generating Report.....</AlertTitle></Alert>);
        setTimeout(() => {
          setAlertMsg(null);
        }, 2500)
      } else {
        // Handle no data found
        setAlertMsg(<Alert severity="error" color="primary" className='font-semibold text-sm text-center bg-slate-100'><AlertTitle>No data found for the selected date range.</AlertTitle></Alert>);
        setTimeout(() => {
          setAlertMsg(null);
        }, 5000)
      }
    } catch (error) {
      console.log(error);
      // Handle error
    }
  };


  return (
    <LtaReportContext.Provider value={{ generateExcel, handleSubmit, alertMsg }}>
      {children}
    </LtaReportContext.Provider>
  );
};
