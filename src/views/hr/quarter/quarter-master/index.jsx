'use client';
import React, { useState, useEffect } from 'react';

import axios from 'axios'

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Paper,
} from '@mui/material';

import Loader from '@components/loder';


import BuildingDetails from '@/views/hr/quarter/quarter-master/buildingDetails';


const DynamicAccordion = ({ Colonies, level = 0, heading }) => {
  const [expanded, setExpanded] = useState(false);
  const [buidingData, setBuidingData] = useState([]);
  const [loading, setLoading] = React.useState(false);

  const handleChange = (panel, colonyID) => (_event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);

    if (isExpanded === true) {
      getBuildingsFromColony(colonyID);
    }

  };

  const getBuildingsFromColony = (colonyID) => {
    setLoading(true);
    axios.post('/api/hr/quarter-master/get-building-from-colony', { colonyID: colonyID })
      .then((response) => {
        if (Array.isArray(response.data)) {
          const mappedData = response.data.map(item => ({
            title: item.buildng_name,
            content: item.buildng_id,
            colonyID: colonyID,
          }));

          setBuidingData(mappedData);
        } else {
          setBuidingData([]);
        }
      })
      .catch((error) => {
        console.error('Error fetching buildings:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  const isAccordionArray = (content) =>
    Array.isArray(content) && content.every((item) => typeof item.title === 'string');



  return (
    <Paper className='rounded-lg shadow-md p-4 m-4 bg-slate-50'>
      <Typography variant="h5" align="left" gutterBottom className='text-lg font-medium text-primary m-3'>
        {heading}
      </Typography>
      <Box>
        {Colonies.map((item, index) => {
          const panelId = `panel-${level}-${index}`;
          const content = item.content;
          const colonyID = item.content;

          return (
            <Accordion
              key={panelId}
              expanded={expanded === panelId}
              onChange={handleChange(panelId, colonyID)}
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
                {loading ? (
                  <Loader />
                ) :
                  (<BuildingDetails buidingData={buidingData} />
                  )}

              </AccordionDetails>
            </Accordion>
          );
        })}
      </Box>
    </Paper>
  );
};

export default DynamicAccordion;
