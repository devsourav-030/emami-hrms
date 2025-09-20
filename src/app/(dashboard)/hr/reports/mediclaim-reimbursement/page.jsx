'use client'
import React, { useContext } from 'react';
import { MediclaimReportProvider, MediclaimReportContext } from '@/components/controller/hr/reports/mediclaimReports';
import Form from '@/views/hr/reports/serviceReport';

const MediclaimReportContent = () => {
  const { handleSubmit, alertMsg } = useContext(MediclaimReportContext);
  return <Form FromTitle='Mediclaim Report' alert={alertMsg} handleSubmit={handleSubmit} />;
};

const MediclaimReport = () => {
  return (
    <MediclaimReportProvider>
      <MediclaimReportContent />
    </MediclaimReportProvider>
  );
};

export default MediclaimReport;
