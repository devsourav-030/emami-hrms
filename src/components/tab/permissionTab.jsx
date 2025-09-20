import React, { useState } from 'react';

import { Box, Divider, Typography, Tabs, Tab } from '@mui/material';
import dayjs from 'dayjs';

const PermissionTab = ({ approvalHistory }) => {
  const [currentTab, setCurrentTab] = useState(0);

  // Group approvalHistory by approval_leavel
  const groups = approvalHistory.reduce((acc, record) => {
    const level = record.approval_leavel;

    if (!acc[level]) {
      acc[level] = [];
    }

    acc[level].push(record);

    return acc;
  }, {});

  // Create an array of levels sorted numerically
  const sortedLevels = Object.keys(groups).sort((a, b) => Number(a) - Number(b));

  // For each level, determine what to display:
  const groupDetails = sortedLevels.map(level => {
    const records = groups[level];
    const allPending = records.every(r => Number(r.is_approved) === 1);

    // When there are multiple records and all are pending, show "Multiple Approver"
    if (records.length > 1 && allPending) {
      return {
        level,
        chosen: null,
        message: "Multiple Approver"
      };
    } else {
      // Select the appropriate record based on priority:
      let chosen = records.find(r => Number(r.is_approved) === 2 && r.approval === "Y");

      if (!chosen) {
        chosen = records.find(r => Number(r.is_approved) === 3 && r.approval === "R");
      }

      if (!chosen) {
        chosen = records.find(r => Number(r.is_approved) === 5 && r.approval === "B");
      }


      // Fallback: if none of the above conditions apply (e.g. a single pending record), choose the first record.
      if (!chosen) {
        chosen = records[0];
      }


      return {
        level,
        chosen,
        message: null
      };
    }
  });

  // Handle tab change
  const handleChangeTab = (event, newValue) => {
    setCurrentTab(newValue);
  };

  return (
    <>
      <Divider className="my-5">
        <Typography color="primary" className="font-medium text-slate-900 text-lg">
          Permission Status
        </Typography>
      </Divider>
      <Box className="border rounded-lg p-4">
        {/* Tabs */}
        <Tabs
          value={currentTab}
          onChange={handleChangeTab}
          variant="scrollable"
          scrollButtons="auto"
        >
          {groupDetails.map((group, index) => (
            <Tab key={group.level} label={`Level ${group.level}`} id={`tab-${index}`} />
          ))}
        </Tabs>

        {/* Tab Panels */}
        {groupDetails.map((group, index) => (
          <Box
            key={group.level}
            role="tabpanel"
            hidden={currentTab !== index}
            id={`tabpanel-${index}`}
            aria-labelledby={`tab-${index}`}
            sx={{ mt: 3 }}
          >
            {currentTab === index && (
              <Box>
                {group.chosen ? (
                  <>
                    <Typography variant="h6" className="mb-2">
                      {`${group.chosen.prefix} ${group.chosen.firstname} ${group.chosen.lastname}`}
                    </Typography>
                    <Typography variant="body1" className="mb-2">
                      <span className="font-semibold text-slate-800">Department: </span>
                      {group.chosen.department}
                    </Typography>
                    <Typography variant="body1" className="mb-2">
                      <span className="font-semibold text-slate-800">Position: </span>
                      {group.chosen.job_title}
                    </Typography>
                    <Typography variant="body1" className="mb-2">
                      <span className="font-semibold text-slate-800">Status: </span>
                      {group.chosen.status_name}
                    </Typography>
                    <Typography variant="body1" className="mb-2">
                      <span className="font-semibold text-slate-800">Status Time: </span>
                      {Number(group.chosen.is_approved) > 1 && group.chosen.modified_at
                        ? dayjs(group.chosen.modified_at).format('DD-MM-YYYY HH:mm:ss')
                        : ""}
                    </Typography>
                    <Typography variant="body1" className="mb-2">
                      <span className="font-semibold text-slate-800">Comment: </span>
                      {group.chosen.user_comment || ''}
                    </Typography>
                  </>
                ) : (
                  <Typography variant="h6" color="textSecondary">
                    {group.message}
                  </Typography>
                )}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </>
  );
};

export default PermissionTab;
