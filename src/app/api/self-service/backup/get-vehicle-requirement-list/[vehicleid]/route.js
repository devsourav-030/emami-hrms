import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";




export async function GET(req, { params }) {
    console.log(params);

    const { vehicleid } = params;
    try {

        const db = await createConnection();
        const sql = "SELECT * FROM hr_vehicle_request where id=?";
        const [rows] = await db.query(sql, [vehicleid]);
        console.log(rows)
        return NextResponse.json(rows[0]);
        // return NextResponse.json(jobid);

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
