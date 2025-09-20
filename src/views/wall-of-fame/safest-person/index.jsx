import React from "react";
import EmployeeCard from "@components/card/EmployeeCard";
import { Box } from '@mui/material'

const employees = {
    existingPlant: [
        {
            role: "STAFF",
            name: "SRI MANILAL BHAR",
            designation: "MECHANICAL - III",
            image: "/upload/wall-of-fame/manilal_bhar.jpg",
        },
        {
            role: "COMPANY WORKER",
            name: "SRI ANIL KU SAHOO",
            designation: "CENTRAL WORKSHOP",
            image: "/upload/wall-of-fame/anil_sahoo.jpg",
        },
        {
            role: "CONTRACT WORKER",
            name: "SRI TAPAN KU NAYAK",
            designation: "M/S MAA TARINI",
            image: "/upload/wall-of-fame/tapan_nayak.jpg",
        },
    ],
    boardPlant: [
        {
            role: "STAFF",
            name: "SRI RASHMI RANJAN BEHERA",
            designation: "BM - MECHANICAL",
            image: "/upload/wall-of-fame/rashmi_behera.jpg",
        },
        {
            role: "COMPANY WORKER",
            name: "SRI DEEPAK KU SAHU",
            designation: "BM - PROCESS",
            image: "/upload/wall-of-fame/deepak_sahu.jpg",
        },
        {
            role: "CONTRACT WORKER",
            name: "SRI BIJAY BEHERA",
            designation: "M/S DESMESH ENTERPRISES",
            image: "/upload/wall-of-fame/bijay_behera.jpg",
        },
    ],
};

const PlantSection = ({ title, data }) => (
    <Box  className="my-8 text-center rounded-lg overflow-hidden mb-5 bg-gradient-to-b from-gray-100 to-slate-300 pb-10 shadow-[inset_0px_4px_19px_4px_rgba(0,_0,_0,_0.2)]">
        <h2 className="text-2xl font-bold bg-gradient-to-b from-primary to-purple-900 block px-4 py-2 shadow-md capitalize text-white">
            {title}
        </h2>
        <Box className="flex flex-wrap justify-center mt-6 mx-2 ">
            {data.map((employee, index) => (
                <Box
                    key={index}
                    className="transform transition-transform hover:scale-105 mx-3 my-3"
                    sx={{ width: { xs: '100%', sm: '46%', md: '30%', lg: '30%' } }}
                >
                    <EmployeeCard {...employee} />
                </Box>
            ))}
        </Box>
    </Box>
);

const EmployeeGrid = () => {
    return (
        <Box sx={{ width: { xs: '100%', sm: '100%', md: '90%', lg: '90%' } }} className="block mx-auto">
            <PlantSection title="Exisiting Plant" data={employees.existingPlant} />
            <PlantSection title="Board Plant" data={employees.boardPlant} />
            <p className="text-lg font-bold text-center mt-8 text-primary">
                “WE CAN, WE WILL, {" "}
                <span className="text-orange-600 font-extrabold">WE ARE ONE
                TEAM</span> ”
            </p>
        </Box>
    );
};

export default EmployeeGrid;
