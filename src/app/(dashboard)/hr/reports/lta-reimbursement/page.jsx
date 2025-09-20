'use client'
import React, { useContext } from 'react';
import { LtaReportProvider, LtaReportContext } from '@/components/controller/hr/reports/ltaReports';
import Form from '@/views/hr/reports/serviceReport';

const LtaReportContent = () => {
  const { handleSubmit, alertMsg } = useContext(LtaReportContext);
  return <Form FromTitle='Lta Reimbursement Report' alert={alertMsg} handleSubmit={handleSubmit} />;
};

const LtaReport = () => {
  return (
    <LtaReportProvider>
      <LtaReportContent />
    </LtaReportProvider>
  );
};

export default LtaReport;
