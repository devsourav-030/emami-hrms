'use client'
import React, { useContext } from 'react';

import { VehicleRequirementReportProvider, VehicleRequirementReportContext } from '@/components/controller/hr/search/vehicleRequirementReports.jsx';

import Form from '@views/self-service/vehicle-requirement/approval/searchForm.jsx';
import PendingVehicleRequirementTable from '@components/controller/self-service/vehicle-requirement/approval/pending/PendingList';

const VehicleRequirementSearchReportContent = () => {
  const { handleSubmit, alertMsg } = useContext(VehicleRequirementReportContext);


  return <Form FromTitle='Search Vehicle Requirement' alert={alertMsg} handleSubmit={handleSubmit} />;
};

const VehicleRequirementSearchReport = () => {
  return (
    <>
      <VehicleRequirementReportProvider>
        <VehicleRequirementSearchReportContent />
      </VehicleRequirementReportProvider>
    </>

  );
};

export default VehicleRequirementSearchReport;
