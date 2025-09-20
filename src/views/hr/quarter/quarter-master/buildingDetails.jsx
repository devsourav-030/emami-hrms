'use client';
import React, { useState, useEffect } from 'react';



import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Paper,
} from '@mui/material';



import QuarterTable from '@/views/hr/quarter/quarter-master/quarterTable';



const DynamicAccordion = ({ buidingData, level = 0 }) => {
  const [expanded, setExpanded] = useState(false);
  

  const handleChange = (panel) => (_event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);

  };

  const isAccordionArray = (content) =>
    Array.isArray(content) && content.every((item) => typeof item.title === 'string');

  return (
    <Paper className='rounded-lg shadow-md p-4 m-4 bg-slate-50'>
      <Typography variant="h5" align="left" gutterBottom className='text-lg font-medium text-primary m-3'>
        Building Details
      </Typography>
      <Box>
        {buidingData.map((item, index) => {
          const panelId = `panel-${level}-${index}`;
          const content = item.content;
          const colonyID = item.colonyID;
          const BuildingId = item.content;


          return (
            <Accordion
              key={panelId}
              expanded={expanded === panelId}
              onChange={handleChange(panelId)}
              sx={{ ml: level * 2 }}
            >
              <AccordionSummary
                expandIcon={<i className='ri-arrow-down-s-line' />}
                aria-controls={`${panelId}-content`}
                id={`${panelId}-header`}
              >
                <Typography variant="subtitle1">{item.title}</Typography>
              </AccordionSummary>
              <AccordionDetails className='bg-gray-100 p-2'>
                <QuarterTable BuildingId={BuildingId} colonyID={colonyID} />
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Box>
    </Paper>
  );
};

export default DynamicAccordion;
