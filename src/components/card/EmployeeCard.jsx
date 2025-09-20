import React from "react";
import { Card, Typography, Box, CardContent } from "@mui/material";

const EmployeeCard = ({ role, name, designation, image }) => (
    <Card >
        <Typography
            variant="subtitle1"
            sx={{
                //bgcolor: "rgba(255, 255, 255, 0.2)",
                color: "white",
                //background: "linear-gradient(135deg, #1568B6 0%, #2575fc 100%)"
            }}
            className="p-2 font-semibold mb-3 bg-gradient-to-b from-orange-400 to-orange-600"
        >
            {role}
        </Typography>
        <Box
            component="img"
            src={image}
            alt={name}
            sx={{
                width: 150,
                height: 150,
                borderRadius: "50%",
                mt: 2,
                border: "2px solid white",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
            }}
        />
        <CardContent>
            <Typography variant="body1" color='primary' fontWeight="bold">
                {name}
            </Typography>
            <Typography variant="body2" color='secondary' className="text-gray-800">
                {designation}
            </Typography>
        </CardContent>
    </Card>
);

export default EmployeeCard;