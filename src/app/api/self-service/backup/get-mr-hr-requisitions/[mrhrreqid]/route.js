import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";




export async function GET(req, { params }) {
    console.log(params);

    const { mrhrreqid } = params;
    try {

        const db = await createConnection();
        const sql = "SELECT * FROM hr_medical_reimbursement where hr_reporting_id=?";
        const [rows] = await db.query(sql, [mrhrreqid]);
        console.log(rows)
        return NextResponse.json(rows[0]);
    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
