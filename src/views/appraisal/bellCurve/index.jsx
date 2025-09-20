'use client';

import React from 'react';

import { Grid, Typography } from '@mui/material';

import RatingTable from '@/views/appraisal/bellCurve/ratingTable';
import PerformanceChart from '@/views/appraisal/bellCurve/bellCurve';

const BellCurveView = ({ apprisalData }) => {
  // If no data provided, return empty state
  if (!apprisalData || apprisalData.departments.length === 0) {
    return (
      <Typography variant="h6" color="textSecondary" className="text-center py-8">
        No appraisal data available
      </Typography>
    );
  }

  // Function to transform rating data
  const transformRatingData = (ratings, totalCount, isTotal = false) => {
    // if (totalCount === 0) totalCount = 1; // Prevent division by zero
    if (Number(totalCount) > 0) {
      return [
        {
          rating: 5,
          description: 'Far Exceeds Expectations',
          ideal: 10,
          actual: isTotal ?
            (ratings.total_rating5 / totalCount) * 100 :
            (ratings.rating5 / totalCount) * 100,
          idealCount: Math.round(totalCount * 0.1),
          actualCount: isTotal ? ratings.total_rating5 : ratings.rating5
        },
        {
          rating: 4,
          description: 'Exceeds Expectations',
          ideal: 10,
          actual: isTotal ?
            (ratings.total_rating4 / totalCount) * 100 :
            (ratings.rating4 / totalCount) * 100,
          idealCount: Math.round(totalCount * 0.1),
          actualCount: isTotal ? ratings.total_rating4 : ratings.rating4
        },
        {
          rating: 3,
          description: 'Meets Expectations',
          ideal: 70,
          actual: isTotal ?
            (ratings.total_rating3 / totalCount) * 100 :
            (ratings.rating3 / totalCount) * 100,
          idealCount: Math.round(totalCount * 0.7),
          actualCount: isTotal ? ratings.total_rating3 : ratings.rating3
        },
        {
          rating: 2,
          description: 'Partially Meets Expectations',
          ideal: 5,
          actual: isTotal ?
            (ratings.total_rating2 / totalCount) * 100 :
            (ratings.rating2 / totalCount) * 100,
          idealCount: Math.round(totalCount * 0.05),
          actualCount: isTotal ? ratings.total_rating2 : ratings.rating2
        },
        {
          rating: 1,
          description: 'Below Expectations',
          ideal: 5,
          actual: isTotal ?
            (ratings.total_rating1 / totalCount) * 100 :
            (ratings.rating1 / totalCount) * 100,
          idealCount: Math.round(totalCount * 0.05),
          actualCount: isTotal ? ratings.total_rating1 : ratings.rating1
        }
      ];
    }
    else {
      return [
        {
          rating: 5,
          description: 'Far Exceeds Expectations',
          ideal: 10,
          actual: 0,
          idealCount: 0,
          actualCount: 0
        },
        {
          rating: 4,
          description: 'Exceeds Expectations',
          ideal: 10,
          actual: 0,
          idealCount: 0,
          actualCount: 0
        },
        {
          rating: 3,
          description: 'Meets Expectations',
          ideal: 70,
          actual: 0,
          idealCount: 0,
          actualCount: 0
        },
        {
          rating: 2,
          description: 'Partially Meets Expectations',
          ideal: 5,
          actual: 0,
          idealCount: 0,
          actualCount: 0
        },
        {
          rating: 1,
          description: 'Below Expectations',
          ideal: 5,
          actual: 0,
          idealCount: 0,
          actualCount: 0
        }
      ]
    }
  };

  return (
    <>
      {apprisalData.departments.map((department) => {
        const nonOfficerData = transformRatingData(
          department.apprisal_users_nonofficer,
          department.non_officer_no
        );

        const officerData = transformRatingData(
          department.apprisal_users_officer,
          department.officer_no
        );

        const summaryData = transformRatingData(
          apprisalData.total_data,
          department.toal_apprisal_users,
          true
        );

        return (
          <Grid container spacing={4} className="rounded-lg mt-2" key={department.id}>
            <Grid item xs={12}>
              <Typography component='h5' color='primary' className='text-center text-lg font-semibold'>
                DEPARTMENT - {department.deptname}
              </Typography>
            </Grid>
            <Grid item md={6} xs={12}>
              <RatingTable
                data={nonOfficerData}
                tableHead='BELOW ASST MANAGER'
                totalCount={department.non_officer_no}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <RatingTable
                data={officerData}
                tableHead='ASST MANAGER & ABOVE'
                totalCount={department.officer_no}
              />
            </Grid>
            <Grid item md={6} xs={12}>
              <RatingTable
                data={summaryData}
                tableHead={`SUMMARY - ${department.deptname}`}
                totalCount={department.toal_apprisal_users}
              />
            </Grid>
            <Grid item md={6} xs={12} className='pt-12'>
              <PerformanceChart
                bellHd='Overall Performance Rating – Expected vs Actual'
                summaryData={summaryData}

              />
            </Grid>
          </Grid>
        );
      })}
    </>
  );
};

export default BellCurveView;
