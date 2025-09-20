import React, { createContext, useState, useEffect } from 'react';

import Loader from '@components/loder';

export const VehicleRequirementReportContext = createContext();

export const VehicleRequirementReportProvider = ({ children, vhrid }) => {

  const appid = vhrid;
  const [alertMsg, setAlertMsg] = useState(null);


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
    <VehicleRequirementReportContext.Provider value={{ alertMsg }} >
      {children}
    </VehicleRequirementReportContext.Provider>
  );
};
