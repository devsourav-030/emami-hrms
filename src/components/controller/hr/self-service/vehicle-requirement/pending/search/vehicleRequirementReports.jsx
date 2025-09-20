import React, { createContext, useState, useEffect } from 'react';

import writeXlsxFile from 'write-excel-file'
import dayjs from 'dayjs';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';

import Loader from '@components/loder';
import VehicleRequirement from "@/views/hr/search/vehicle-requirement/index";

export const VehicleRequirementReportContext = createContext();

export const VehicleRequirementReportProvider = ({ children, vhrid, approval_id }) => {

  const appid = vhrid;
  const [alertMsg, setAlertMsg] = useState(null);
  const [rows, setRows] = useState([]);
  const [applicationDeteils, setApplicantDetails] = useState([]);
  const [loading, setLoading] = useState(false);


  const [approvalHistory, setApprovalHistory] = useState([]);
  const [nodata, setNodata] = useState(false);

  const handleSubmit = async (formData, e) => {
    setRows([]);
    e.preventDefault();
    console.log('Form Data Submitted:', formData);

    const formattedData = {
      fromDate: dayjs(formData.fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      toDate: dayjs(formData.toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      branchId: formData.branch,
      moduleid: '18',
    };

    try {

      const response = await axios.post('/api/self-service/vehicle-requirement/approval/search', formattedData);

      console.log(response.data);

      if (response.status === 200 && response.data.length > 0) {
        //generateExcel(response.data);
        const mappedData = Array.isArray(response.data)
          ? response.data.map(item => ({
            id: item.vhrid,
            request_id: item.request_id,
            name: `${item.prefix} ${item.firstname} ${item.lastname}`,
            sapid: item.employee_id,
            designantion: item.job_title,
            department: item.department,
            purpose: item.purpose,
            applied_on: dayjs(item.created_time).format('DD/MM/YYYY'),
            status: item.status_name,

          }))
          : []

        setRows(mappedData)
        setAlertMsg(<Alert severity="success" color="primary" className='font-semibold text-sm text-center bg-slate-100'> <AlertTitle>Generating List.....</AlertTitle></Alert>);
        setTimeout(() => {
          setAlertMsg(null)
        }, 1000)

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

  //   useEffect(() => {
  //     const fetchApplicants = async () => {
  //         try {

  //             const response = await axios.post('/api/self-service/vehicle-requirement/view-details', { id: appid });

  //             if (response.data.success) {
  //                 setApplicantDetails(response.data.reimbursementDetails);

  //                 setApprovalHistory(response.data.approvalHistory);
  //             } else {
  //                 setNodata(true);
  //             }

  //             //setApplicantDetails(response.data[0]);

  //         } catch (error) {
  //             console.error('Error fetching Application:', error);
  //         } finally {
  //             setLoading(false)
  //         }
  //     };

  //     fetchApplicants();

  // }, [appid]);

  return (
    <VehicleRequirementReportContext.Provider value={{ handleSubmit, alertMsg }} >
      {children}
      {rows.length > 0 && <VehicleRequirement rows={rows} applicationDeteils={applicationDeteils} approvalHistory={approvalHistory} approval_id={approval_id} />}
    </VehicleRequirementReportContext.Provider>
  );
};
