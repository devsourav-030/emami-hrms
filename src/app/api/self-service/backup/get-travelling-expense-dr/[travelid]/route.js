import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";




export async function GET(req, { params }) {


    const { travelid } = params;

    try {

        const db = await createConnection();



        // Step 1: Get data from hr_travelling table
        const sql = "SELECT * FROM hr_travelling WHERE id = ?";
        const [rows] = await db.query(sql, [travelid]);


        // Step 2: Get data from hr_travelling_destination_details
        const sql1 = "SELECT * FROM hr_travelling_destination_details WHERE travelDetails_id = ?";
        const [rows1] = await db.query(sql1, [rows[0].id]);



        // Step 3: Get data from hr_travelling_boarding_lodging
        const sql2 = "SELECT * FROM hr_travelling_boarding_lodging WHERE destination_details_id = ?";
        const [rows2] = await db.query(sql2, [rows1[0].id]);


        // Step 4: Get data from hr_travelling_conveyance
        const sql3 = "SELECT * FROM hr_travelling_conveyance WHERE boarding_lodging_id = ?";
        const [rows3] = await db.query(sql3, [rows2[0].id]);


        // Step 5: Get data from hr_travelling_miscellaneous
        const sql4 = "SELECT * FROM hr_travelling_miscellaneous WHERE conveyance_id = ?";
        const [rows4] = await db.query(sql4, [rows3[0].id]);


        // Combine all data into a response object
        const responseData = {
            travel: rows,
            destinationDetails: rows1,
            boardingLodging: rows2,
            conveyance: rows3,
            miscellaneous: rows4,
        };

        // Step 6: Send response

        return NextResponse.json(responseData);
        // return NextResponse.json(jobid);

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
