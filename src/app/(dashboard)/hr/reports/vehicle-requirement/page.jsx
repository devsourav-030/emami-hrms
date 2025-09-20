'use client'
import React, { useContext } from 'react';
import { VehicleRequirementReportProvider, VehicleRequirementReportContext } from '@/components/controller/hr/reports/vehicleRequirementReports';
import Form from '@/views/hr/reports/serviceReport';

const VehicleRequirementReportContent = () => {
  const { handleSubmit, alertMsg } = useContext(VehicleRequirementReportContext);
  return <Form FromTitle='Vehicle Requisition Report' alert={alertMsg} handleSubmit={handleSubmit} />;
};

const VehicleRequirementReport = () => {
  return (
    <VehicleRequirementReportProvider>
      <VehicleRequirementReportContent />
    </VehicleRequirementReportProvider>
  );
};

export default VehicleRequirementReport;
