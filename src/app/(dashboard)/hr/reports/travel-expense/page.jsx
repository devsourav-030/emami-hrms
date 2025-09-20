'use client'
import React, { useContext } from 'react';
import { TravelExpenseReportProvider, TravelExpenseReportContext } from '@/components/controller/hr/reports/travelExpenseReports';
import Form from '@/views/hr/reports/serviceReport';

const TravelExpenseReportContent = () => {
  const { handleSubmit, alertMsg } = useContext(TravelExpenseReportContext);
  return <Form FromTitle='Travel Expense Report' alert={alertMsg} handleSubmit={handleSubmit} />;
};

const TravelExpenseReport = () => {
  return (
    <TravelExpenseReportProvider>
      <TravelExpenseReportContent />
    </TravelExpenseReportProvider>
  );
};

export default TravelExpenseReport;
