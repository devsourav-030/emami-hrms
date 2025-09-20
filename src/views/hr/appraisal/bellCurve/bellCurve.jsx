import * as React from 'react';

import { LineChart } from '@mui/x-charts/LineChart';
import { Card, CardContent, Typography, Box } from '@mui/material';

const PerformanceChart = ({ bellHd, summaryData }) => {
    const xLabels = ['A', 'B', 'C', 'D', 'E'];
    const idealGraphData = summaryData.map(item => item.ideal);

    // Extract actual values
    const actualData = summaryData.map(item => item.actual);


    return (
        <Box className='p-6 bg-white rounded shadow-md'>
            <Typography variant="h5" align="center" gutterBottom className='mb-4'>
                {bellHd}
            </Typography>
            <Box sx={{ position: 'relative', width: '100%', paddingTop: '56.25%' }} className='m-2'>

                <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                    <LineChart
                        xAxis={[{ scaleType: 'point', data: xLabels, label: 'Rating Scale' }]}
                        yAxis={[{ label: 'Percentage (%)' }]}
                        series={[
                            {
                                data: idealGraphData,
                                label: 'IDEAL',
                                color: '#1e88e5',
                                showMark: true,
                            },
                            {
                                data: actualData,
                                label: 'ACTUAL',
                                color: '#f57c00',
                                showMark: true,
                            },
                        ]}
                        height={undefined}
                        width={undefined}
                        sx={{
                            width: '90%',
                            height: '100%',
                            '& .MuiChartsAxis-left .MuiChartsAxis-label': {
                                transform: 'translateX(-10px)',
                            },
                        }}

                        // Required for responsive charts
                        margin={{ top: 40, bottom: 40, left: 30, right: 20 }}
                        grid={{ vertical: true, horizontal: true }}
                    />
                </Box>
            </Box>
        </Box>

    );
};

export default PerformanceChart;
