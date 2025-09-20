'use client';

import React from 'react';

import { Grid, Typography } from '@mui/material';

import RatingTable from '@/views/hr/appraisal/bellCurve/ratingTable';
import PerformanceChart from '@/views/hr/appraisal/bellCurve/bellCurve';

const BellCurveView = ({ apprisalData }) => {
    if (!apprisalData || apprisalData.businessUnits.length === 0) {
        return (
            <Typography variant="h6" color="textSecondary" className="text-center py-8">
                No appraisal data available
            </Typography>
        );
    }

    const transformRatingData = (ratings, totalCount, isTotal = false) => {
        if (totalCount === 0) totalCount = 1;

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
    };

    // Create summary data for entire organization
    const summaryData = transformRatingData(
        apprisalData.total_data,
        apprisalData.total_data.total_apprisal_users,
        true
    );

    return (
        <>
            {/* Departments loop - only show non-officer and officer tables */}
            {apprisalData.businessUnits.map((department) => {
                const nonOfficerData = transformRatingData(
                    department.apprisal_users_nonofficer,
                    department.non_officer_no
                );

                const officerData = transformRatingData(
                    department.apprisal_users_officer,
                    department.officer_no
                );

                // Create group summary data for each department
                const groupRatings = {
                    rating5: department.apprisal_users_officer.rating5 + department.apprisal_users_nonofficer.rating5,
                    rating4: department.apprisal_users_officer.rating4 + department.apprisal_users_nonofficer.rating4,
                    rating3: department.apprisal_users_officer.rating3 + department.apprisal_users_nonofficer.rating3,
                    rating2: department.apprisal_users_officer.rating2 + department.apprisal_users_nonofficer.rating2,
                    rating1: department.apprisal_users_officer.rating1 + department.apprisal_users_nonofficer.rating1,
                };

                const GroupsummaryData = transformRatingData(
                    groupRatings,
                    department.total_apprisal_users
                );

                return (
                    <Grid container spacing={4} className="rounded-lg mt-2" key={department.id}>
                        <Grid item xs={12}>
                            <Typography component='h5' color='primary' className='text-center text-lg font-semibold'>
                                {department.bunit_name}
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
                                data={GroupsummaryData}
                                tableHead={`${department.bunit_name} - SUMMARY`}
                                totalCount={department.total_apprisal_users}
                            />
                        </Grid>
                        <Grid item md={6} xs={12} className='pt-12'>
                            <PerformanceChart
                                bellHd='Overall Performance Rating – Expected vs Actual'
                                summaryData={GroupsummaryData}

                            />
                        </Grid>
                    </Grid>
                );
            })}

            {/* Summary section - outside departments loop */}
            <Grid container spacing={4} className="rounded-lg mt-8">
                <Grid item xs={12}>
                    <Typography component='h5' color='primary' className='text-center text-lg font-semibold'>
                        ORGANIZATION SUMMARY
                    </Typography>
                </Grid>
                <Grid item md={6} xs={12}>
                    <RatingTable
                        data={summaryData}
                        tableHead='OVERALL EPML'
                        totalCount={apprisalData.total_data.total_apprisal_users}
                    />
                </Grid>
                <Grid item md={6} xs={12} className='pt-12'>
                    <PerformanceChart
                        bellHd='Overall Performance Rating – Expected vs Actual'
                        summaryData={summaryData}
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default BellCurveView;
