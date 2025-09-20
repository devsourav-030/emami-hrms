'use client'
import * as React from 'react'

import Link from 'next/link'

import {
    Card,
    CardContent,
    CardActions,
    Typography,
    Stack,
    Box,
    Divider,
    Button
} from '@mui/material'

import { encode } from '@/configs/encryption'


const ApprisalCard = ({ row, tableHeader }) => {
    // if (!row || row.length === 0) {
    //     row = [{
    //         //name: 'NA',
    //         designation: 'NA',
    //         department: 'NA',
    //         financialyear: 'NA',
    //         status: 'NA',
    //         applied_on: 'NA',
    //         id: 'NA'
    //     }];
    // }

    return (
        <Card
            variant="outlined"
            sx={{
                // minWidth: 350,
                // maxWidth: 600,
                mx: 'auto',
                mt: 2,
                borderRadius: 2,
                boxShadow: 3,
                bgcolor: '#f9fafe',
                p: 2
            }}
        >
            <CardContent>
                <Typography variant="h5" fontWeight="bold" gutterBottom className='text-primary'>
                    {tableHeader}
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <Stack spacing={1.5}>

                    <Box display="flex" alignItems="center">
                        <i className="ri-user-line" style={{ marginRight: '8px' }} />
                        <Typography className='text-sm text-gray-900' >
                            <strong>Name:</strong> {row[0]?.name || 'NA'}
                        </Typography>
                    </Box>

                    <Box display="flex" alignItems="center">
                        <i className="ri-briefcase-line" style={{ marginRight: '8px' }} />
                        <Typography className='text-sm text-gray-900' >
                            <strong>Designation:</strong> {row[0]?.designation || 'NA'}
                        </Typography>
                    </Box>

                    <Box display="flex" alignItems="center">
                        <i className="ri-building-line" style={{ marginRight: '8px' }} />
                        <Typography className='text-sm text-gray-900' >
                            <strong>Department:</strong> {row[0]?.department || 'NA'}
                        </Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                        <i className="ri-calendar-line" style={{ marginRight: '8px' }} />
                        <Typography className='text-sm text-gray-900' >
                            <strong>Financial Year:</strong> {row[0]?.financialyear || 'NA'}
                        </Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                        <i className="ri-hourglass-line" style={{ marginRight: '8px' }} />
                        <Typography className='text-sm uppercase text-gray-900' >
                            <strong>Process Status:</strong> {row[0]?.status || 'NA'}
                        </Typography>
                    </Box>

                    <Box display="flex" alignItems="center">
                        <i className="ri-calendar-line" style={{ marginRight: '8px' }} />
                        <Typography className='text-sm text-gray-900' >
                            <strong>Created On:</strong> {row[0]?.applied_on || 'NA'}
                        </Typography>
                    </Box>

                </Stack>
            </CardContent>

            <Divider />

            <CardActions sx={{ justifyContent: 'flex-end', p: 2 }}>
                {
                    row[0] ? (<Link href={`/appraisal/view-apprisal-details?appid=${encode(row[0].id)}`} >
                        <Button variant='contained'>
                            View
                        </Button>
                    </Link>) : null
                }
            </CardActions>
        </Card>
    );
};


export default ApprisalCard
