'use client';
import * as React from 'react';

import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const StepperComponent = ({
    steps,
    initialActiveStep = 0,
    validationRules = [], // Array of integers: 0 (pending), 1 (approved), 2 (rejected)
}) => {
    const [activeStep, setActiveStep] = React.useState(initialActiveStep);

    // Determine step status based on validationRules
    const getStepStatus = (step) => {
        const value = validationRules[step];

        if (value === 1) return 'approved';
        if (value === 2) return 'rejected';
        if (value === 3) return 'cancelled';
        if (value === 4) return 'withdrawn';
        return 'pending';
    };

    // Determine if a step is failed dynamically
    const isStepFailed = (step) => {
        const status = getStepStatus(step);


        return status !== 'approved' && status !== 'pending';
    };

    // Check if the current step is valid
    const isStepValid = () => {
        return getStepStatus(activeStep) === 'approved';
    };

    // Handle Next logic
    const handleNext = () => {
        if (!isStepValid()) {
            console.log(
                `Step ${activeStep + 1} cannot proceed. Status: ${getStepStatus(
                    activeStep
                )}`
            );

            return;
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleReset = () => {
        setActiveStep(0);
    };

    // Automatically call handleNext when validationRules change and current step is valid
    React.useEffect(() => {
        if (isStepValid() && activeStep < steps.length) {
            handleNext();
        }
    }, [validationRules, activeStep]); // Re-run effect when validationRules or activeStep changes

    return (
        <Box sx={{ width: '100%' }}>
            <Stepper activeStep={activeStep} alternativeLabel>
                {steps.map((label, index) => {
                    const labelProps = {};

                    if (isStepFailed(index)) {
                        labelProps.error = true; // Mark failed steps with an error
                    }

                    return (
                        <Step key={label}>
                            <StepLabel {...labelProps}>
                                <Typography>{label}</Typography>
                                {index == 0 && ( // Conditionally render the status for steps after the first one
                                    <Typography className="font-semibold text-gray-950">
                                        Request Sent
                                    </Typography>
                                )}
                                {index > 0 && ( // Conditionally render the status for steps after the first one
                                    <Typography className="font-semibold text-gray-950">
                                        ({getStepStatus(index)})
                                    </Typography>
                                )}
                            </StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {activeStep === steps.length ? (
                <React.Fragment>
                    {/* Render content for completion */}
                </React.Fragment>
            ) : (
                <React.Fragment>
                    {/* Render content for active steps */}
                </React.Fragment>
            )}
        </Box>
    );
};

export default StepperComponent;
