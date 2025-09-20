import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";




export async function GET(req, { params }) {
    console.log(params);

    const { medicalaccid } = params;
    try {

        const db = await createConnection();
        const sql = "SELECT * FROM hr_medical_reimbursement where mid=?";
        const [rows] = await db.query(sql, [medicalaccid]);
        console.log(rows)
        return NextResponse.json(rows[0]);
        // return NextResponse.json(jobid);

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
