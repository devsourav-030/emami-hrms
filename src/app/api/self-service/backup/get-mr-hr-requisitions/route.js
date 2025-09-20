import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";
export async function POST(req) {
    try {
        const reqBody = await req.json();
        console.log(reqBody.user)
        const db = await createConnection();
        const sql = `SELECT * FROM hr_medical_reimbursement WHERE hr_reporting_id=${reqBody.user}  ORDER BY hr_medical_reimbursement.mid DESC`;
        const [rows] = await db.query(sql);
        return NextResponse.json(rows);

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
