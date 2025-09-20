'use client'
import React, { useContext } from 'react';
import { AdvanceRequisitionReportProvider, AdvanceRequisitionReportContext } from '@/components/controller/hr/reports/advanceRequisitionReports';
import Form from '@/views/hr/reports/serviceReport';

const AdvanceRequisitionReportContent = () => {
  const { handleSubmit, alertMsg } = useContext(AdvanceRequisitionReportContext);
  return <Form FromTitle='Advance Requisition Report' alert={alertMsg} handleSubmit={handleSubmit} />;
};

const AdvanceRequisitionReport = () => {
  return (
    <AdvanceRequisitionReportProvider>
      <AdvanceRequisitionReportContent />
    </AdvanceRequisitionReportProvider>
  );
};

export default AdvanceRequisitionReport;
