import React, { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

import ApproverForm from '@/views/settings/module/approverForm';

const TabsComponent = ({
  tabList,
  moduleId,
  businessUnitId,
  employeeTypeOptions,
  onApprovalDataChange,

  // Accept initialData; default to an empty object if none provided.
  initialData = {},
}) => {
  // Using strings for tab keys.
  const [activeTab, setActiveTab] = useState('1');

  // Initialize the form data for each tab using the initialData prop.
  const [formData, setFormData] = useState(initialData);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Notify parent of formData changes.
  useEffect(() => {
    if (onApprovalDataChange) {
      onApprovalDataChange(formData);
    }
  }, [formData]);

  const tabs = [];
  const tabPanels = [];

  for (let i = 1; i <= tabList; i++) {
    const tabKey = String(i);

    tabs.push(<Tab label={`Approval ${i}`} value={tabKey} key={tabKey} />);
    tabPanels.push(
      <TabPanel value={tabKey} key={tabKey}>

        <ApproverForm
          moduleID={moduleId}
          businessUnitId={businessUnitId}
          employeeTypeOptions={employeeTypeOptions}

          // Pass in existing data for this tab, or an empty object if none.
          data={formData[tabKey] || {}}

          // Allow the form to update its corresponding data.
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
