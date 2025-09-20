import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import {
    Tab,
    Tabs,
    Typography,
    Grid,
    Button,
    TextField,
    FormLabel,
    Box,
    Autocomplete,
    Select,
    MenuItem,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Link,
    IconButton,
    Tooltip
} from '@mui/material';
import axios from 'axios';

import { encode } from '@configs/encryption';
import Loader from '@/components/loder';
import SettingTab from '@/components/tab/settingTab';
import DialogModal from '@/components/dialog/dialog';

const AddApprovalForm = ({ openingID, allCount, ApproveCount, holdCount, rejectedCount }) => {
    const router = useRouter();



    return (
        <Grid container sx={{ height: '60vh', width: '80vw', maxWidth: '1080px' }} className="p-4">
            <Grid item xs={12}>
                <Box>
                    <Divider>

                        <Typography variant="h5" sx={{ mb: 2 }}>
                            Candidates
                        </Typography>

                    </Divider>

                </Box>

                <Box className='flex justify-center item-center'>
                    <Link href={`/recruitment/candidates?jobID=${encode(openingID)}&type=All&utype=HR`} className='me-6'>
                        <Button size='small' variant='contained' sx={{ padding: '8px 16px', marginLeft: '8px', marginBottom: '8px' }}>
                            All Candidates ({allCount})
                        </Button>
                    </Link>
                    <Link href={`/recruitment/candidates?jobID=${encode(openingID)}&type=Approved&utype=HR`} className='me-6'>
                        <Button size='small' variant='contained' sx={{ padding: '8px 16px', marginLeft: '8px', marginBottom: '8px' }}>
                            Shortlisted Candidates ({ApproveCount})
                        </Button>
                    </Link>
                    <Link href={`/recruitment/candidates?jobID=${encode(openingID)}&type=Hold&utype=HR`} className='me-6'>
                        <Button size='small' variant='contained' sx={{ padding: '8px 16px', marginLeft: '8px', marginBottom: '8px' }}>
                            Hold Candidates ({holdCount})
                        </Button>
                    </Link>
                    <Link href={`/recruitment/candidates?jobID=${encode(openingID)}&type=Rejected&utype=HR`} className='me-6'>
                        <Button size='small' variant='contained' sx={{ padding: '8px 16px', marginLeft: '8px', marginBottom: '8px' }}>
                            Rejected Candidates ({rejectedCount})
                        </Button>
                    </Link>






                </Box>


            </Grid>
        </Grid >
    );
};

export default AddApprovalForm;
