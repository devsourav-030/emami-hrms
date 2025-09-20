// TabsComponent.jsx
import React, { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

import ApproverForm from '@views/settings/module/approverForm'

const TabsComponent = ({ tabList, moduleId, businessUnitId, employeeTypeOptions, onApprovalDataChange }) => {
  // Using strings for the TabContext value (you can convert numbers to strings)
  const [activeTab, setActiveTab] = useState('1');

  // This state will hold the data for each form (keyed by tab id)
  const [formData, setFormData] = useState({});

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Whenever formData changes, report it to the parent
  useEffect(() => {
    if (onApprovalDataChange) {
      onApprovalDataChange(formData);
    }
  }, [formData]);

  // Build an array of tabs and panels based on tabList
  const tabs = [];
  const tabPanels = [];

  for (let i = 1; i <= tabList; i++) {
    const tabKey = String(i);

    tabs.push(<Tab label={`Item ${i}`} value={tabKey} key={tabKey} />);
    tabPanels.push(
      <TabPanel value={tabKey} key={tabKey}>
        <ApproverForm
          moduleId={moduleId}
          businessUnitId={businessUnitId}
          employeeTypeOptions={employeeTypeOptions}

          // Pass in any existing data for this tab, or an empty object if none
          data={formData[tabKey] || {}}

          // Provide a callback so the form can update its data
          onDataChange={(newData) =>
            setFormData((prev) => ({ ...prev, [tabKey]: newData }))
          }
        />
      </TabPanel>
    );
  }

  return (
    <Box sx={{ width: '100%', typography: 'body1' }}>
      <TabContext value={activeTab}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleTabChange} aria-label="Dynamic Tabs">
            {tabs}
          </TabList>
        </Box>
        {tabPanels}
      </TabContext>
    </Box>
  );
};

export default TabsComponent;
