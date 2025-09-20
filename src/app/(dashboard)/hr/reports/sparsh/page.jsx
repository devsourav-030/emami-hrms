'use client'
import React, { useContext } from 'react';
import { SparshReportProvider, SparshReportContext } from '@/components/controller/hr/reports/sparshReports';
import Form from '@/views/hr/reports/serviceReport';

const SparshReportContent = () => {
  const { handleSubmit, alertMsg } = useContext(SparshReportContext);
  return <Form FromTitle='Sparsh Report' alert={alertMsg} handleSubmit={handleSubmit} />;
};

const SparshReport = () => {
  return (
    <SparshReportProvider>
      <SparshReportContent />
    </SparshReportProvider>
  );
};

export default SparshReport;
