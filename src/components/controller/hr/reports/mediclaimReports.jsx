import React, { createContext, useState } from 'react';
import writeXlsxFile from 'write-excel-file';
import dayjs from 'dayjs';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

export const MediclaimReportContext = createContext();

export const MediclaimReportProvider = ({ children }) => {
  const [alertMsg, setAlertMsg] = useState(null);

  const generateExcel = (data) => {
    if (!data || data.length === 0) {
      console.error("No data available to generate Excel");
      return;
    }
  
    const dynamicKeys = Object.keys(data[0]);
  
    const headerMapping = {
      employee_id: 'Employee ID',
      full_name: 'Employee Name',
      department: 'Department',
      job_title: 'Job Title',
      approva_year: 'Approval Year',
      family_name: 'Patient Name',
      relation_name: 'Patient Relation',
      total_bill_amount: 'Total Bill Amount',
      status_name: 'Status',
      created_time: 'Created Time'
    };
  
    // Build the header structure
    const headers = dynamicKeys.map(key => ({
      value: headerMapping[key] || key,
      type: String
    }));
    // const worksheetData = [
    //   headers,
    //   ...data.map((item) =>
    //     dynamicKeys.map(key => ({
    //       value: item[key] ?? '',
    //       type: typeof item[key] === 'number' ? Number : String
          
    //     }))
    //   )
    // ];
    //Format data for write-excel-file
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
      fileName: 'Mediclaim_Report.xlsx'
    });
  };

  const handleSubmit = async (formData, e) => {
    e.preventDefault();
    
    //console.log('Form Data Submitted:', formData);

    // Format dates using dayjs
    const formattedData = {
      fromDate: dayjs(formData.fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      toDate: dayjs(formData.toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      branchId: formData.branch,
      moduleid: '15',
    };

    try {
      
      
      const response = await axios.post('/api/hr/reports/mediclaim', formattedData);
      console.log(response.data);
      if (response.status === 200 && response.data.length > 0) {
        generateExcel(response.data);
        setAlertMsg(
          <Alert severity="success" color="primary" className="font-semibold text-sm text-center bg-slate-100">
            <AlertTitle>Generating Report.....</AlertTitle>
          </Alert>
        );
        setTimeout(() => {
          setAlertMsg(null);
        }, 2500);
      } else {
        setAlertMsg(
          <Alert severity="error" color="primary" className="font-semibold text-sm text-center bg-slate-100">
            <AlertTitle>No data found for the selected date range.</AlertTitle>
          </Alert>
        );
        setTimeout(() => {
          setAlertMsg(null);
        }, 5000);
      }
    } catch (error) {
      console.log(error);
      // Handle error appropriately
    }
  };

  return (
    <MediclaimReportContext.Provider value={{ generateExcel, handleSubmit, alertMsg }}>
      {children}
    </MediclaimReportContext.Provider>
  );
};
