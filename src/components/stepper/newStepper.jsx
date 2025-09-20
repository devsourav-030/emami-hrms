'use client';
import React from 'react';

import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Typography from '@mui/material/Typography';
import dayjs from 'dayjs';

const StepperComponent = ({ applicationDeteils, approvalHistory }) => {
  // Group history records by approval_leavel
  const groupedHistory = approvalHistory.reduce((acc, curr) => {
    const level = curr.approval_leavel;

    if (!acc[level]) {
      acc[level] = [];
    }

    acc[level].push(curr);

    return acc;
  }, {});

  // Create step entries from each approval level group
  const historySteps = Object.keys(groupedHistory)
    .sort((a, b) => Number(a) - Number(b)) // sort levels numerically
    .map((level) => {
      const records = groupedHistory[level];


      // Consider both 0 and 1 as pending
      const allPending = records.every(r =>
        [0, 1].includes(Number(r.is_approved))
      );

      // If more than one record exists and all are pending, show "Multiple Users"
      if (records.length > 1 && allPending) {
        const firstRecord = records[0];


        return {
          label: 'Multiple Users',
          value: firstRecord.is_approved,
          status: firstRecord.status_name,
          icon: <i className={`${firstRecord.icon_class} bg-gray-400`} />,
          description: ""

          // description: firstRecord.modified_at
          //   ? dayjs(firstRecord.modified_at).format('DD-MM-YYYY HH:mm:ss')
          //   : null,
        };
      } else {
        // Select the appropriate record based on priority:
        let chosen = records.find(r => Number(r.is_approved) === 2 && r.approval === 'Y');

        if (!chosen) {
          chosen = records.find(r => Number(r.is_approved) === 3 && r.approval === 'R');
        }

        if (!chosen) {
          chosen = records.find(r => Number(r.is_approved) === 5 && r.approval === 'B');
        }

        if (!chosen) {
          chosen = records[0]; // fallback (e.g. a single record even if pending)
        }

        // Construct the label text based on the chosen record
        let label = "";

        if (Number(chosen.is_approved) === 2 && chosen.approval === 'Y') {
          label = `${chosen.prefix} ${chosen.firstname} ${chosen.lastname} (${chosen.job_title})`;
        } else if (Number(chosen.is_approved) === 3 && chosen.approval === 'R') {
          label = `Rejected by ${chosen.prefix} ${chosen.firstname} ${chosen.lastname}`;
        } else if (Number(chosen.is_approved) === 5 && chosen.approval === 'B') {
          label = `Review by ${chosen.prefix} ${chosen.firstname} ${chosen.lastname}`;
        } else {
          label = `${chosen.prefix} ${chosen.firstname} ${chosen.lastname} (${chosen.job_title})`;
        }

        // Set the icon based on is_approved value, treating 0 and 1 as pending (gray)
        let icon = null;

        if ([0, 1].includes(Number(chosen.is_approved))) {
          icon = <i className={`${chosen.icon_class} bg-gray-400`} />;
        } else if (Number(chosen.is_approved) === 2) {
          icon = <i className={`${chosen.icon_class} bg-green-600`} />;
        } else if (Number(chosen.is_approved) === 3) {
          icon = <i className={`${chosen.icon_class} bg-red-600`} />;
        } else if (Number(chosen.is_approved) === 5) {
          icon = <i className={`${chosen.icon_class} bg-amber-600`} />;
        }

        return {
          label,
          value: chosen.is_approved,
          status: chosen.status_name,
          icon,
          description: Number(chosen.is_approved) > 1 && chosen.modified_at
            ? dayjs(chosen.modified_at).format('DD-MM-YYYY HH:mm:ss')
            : "",
        };
      }
    });

  // Include the initial application submission step at the beginning
  const steps = [
    {
      label: `${applicationDeteils[0].prefix} ${applicationDeteils[0].firstname} ${applicationDeteils[0].lastname} (${applicationDeteils[0].job_title})`,
      value: 0,
      status: 'Application Submitted',
      icon: <i className="ri-checkbox-circle-fill bg-green-600" />,
      description: dayjs(applicationDeteils[0].created_time).format('DD-MM-YYYY HH:mm:ss'),
    },
    ...historySteps,
  ];

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper alternativeLabel>
        {steps.map((step, index) => (
          <Step key={index}>
            <StepLabel
              icon={step.icon}
              optional={
                step.description ? (
                  <Typography variant="caption" color="textSecondary">
                    {step.description}
                  </Typography>
                ) : null
              }
            >
              <Typography className="text-sm font-medium text-slate-950">
                {step.label}
              </Typography>
              <Typography className="font-medium text-slate-600">
                {step.status || ''}
              </Typography>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

export default StepperComponent;
