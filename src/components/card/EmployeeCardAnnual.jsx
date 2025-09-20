import React from "react";
import { Card, Typography, Box, CardContent, useMediaQuery } from "@mui/material";

const EmployeeCard = ({ role, name, designation, image }) => {
    const isSmallScreen = useMediaQuery('(max-width:600px)') // Mobile
    const isMediumScreen = useMediaQuery('(max-width:1366px)') // Tablet
    const isLargeScreen = useMediaQuery('(max-width:1660px)') // Desktop
    return (
        <Card
            sx={{
                width: isSmallScreen ? '100%' : isMediumScreen ? '100%' : '100%',
                height: isSmallScreen ? 'auto' : isMediumScreen ? '310px' : isLargeScreen ? '310px' : '310px',
                '&:hover .hover-text': {
                    color: '#000000' // Change to your desired hover color
                }
            }}
            className='rounded-none bg-gradient-to-b from-purple-900 to-primary p-0'
        >
            <Typography
                variant="subtitle1"
                sx={{
                    color: "white",

                }}
                className="text-sm px-0 py-3  font-semibold "
            >
                {role}
            </Typography>


            <CardContent className="px-0 py-0">
                <Box className="flex justify-center items-center bg-yellow-400 py-3 mx-4 px-3">
                    <img
                        src={image}
                        alt={name}
                        style={{
                            maxWidth: '100%',
                            //height: '100%',
                            height: isSmallScreen ? '130px' : isMediumScreen ? '160px' : '180px',
                            objectFit: 'cover'
                        }}
                        className='bottom-6 m-auto block border-4 border-slate-900 rounded-none'
                    />
                </Box>
                <Box className="flex flex-col items-center justify-center py-2 px-1" >
                    <Typography
                        variant="body1"
                        fontWeight="bold"
                        className="text-sm text-white capitalize"
                        sx={{ whiteSpace: 'pre-line' }} // This ensures \n is rendered as line breaks
                    >
                        {name}
                    </Typography>

                    <Typography variant="body2" className="text-sm text-white capitalize ">
                        {designation}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    )
}
export default EmployeeCard;