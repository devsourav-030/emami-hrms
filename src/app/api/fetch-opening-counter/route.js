import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";




export async function GET(req) {
    //  console.log("ok boss");
    try {
        const db = await createConnection();
        const sql = `SELECT COUNT(*) AS total_openings, 
        SUM(CASE WHEN status = 1 THEN 1 ELSE 0 END) AS approved_openings, 
        SUM(CASE WHEN status = 3 THEN 1 ELSE 0 END) AS rejected_openings
        FROM hr_job_openings`;
        const [rows] = await db.query(sql);
        return NextResponse.json(rows);

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
