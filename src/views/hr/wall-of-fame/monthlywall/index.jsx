import React, { useEffect, useState } from "react";
import axios from 'axios';

import {
    TextField,
    MenuItem,
    Autocomplete,
    Button,
    Typography,
    Box,
    Grid,
    FormLabel,
    Divider,

    Paper,

} from "@mui/material";
//import CloseIcon from '@mui/icons-material/Close';
import AwardForm from "./table";

const WallOfFameForm = ({ eventfreq, eventTitle, eventDetails, empDetails, awardFreqHd }) => {

    return (
        <Paper elevation={3} sx={{ py: 8, mx: 'auto', borderRadius: 4 }} className="mt-4 px-10 shadow-[-7px_3px_20px_3px_#00000030]">
            <Typography variant="h4" color='primary' align="center" gutterBottom className="font-bold mb-4">
                Wall Of Fame - {awardFreqHd}
            </Typography>
            <Divider sx={{ mb: 4 }} />
            <AwardForm awardFreq={eventfreq}
                eventfreq={eventfreq}
                eventTitle={eventTitle}
                eventDetails={eventDetails}
                empDetails={empDetails}
                awardFreqHeading={awardFreqHd}
            />

        </Paper >
    );
};

export default WallOfFameForm;