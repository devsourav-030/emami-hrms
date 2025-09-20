import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";




export async function GET(req, { params }) {
    console.log(params);

    const { sparshid } = params;
    try {

        const db = await createConnection();
        const sql = "SELECT * FROM hr_sparsh where sid=?";
        const [rows] = await db.query(sql, [sparshid]);
        console.log(rows)
        return NextResponse.json(rows[0]);
        // return NextResponse.json(jobid);

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
