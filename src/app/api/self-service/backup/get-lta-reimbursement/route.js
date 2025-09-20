import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";
export async function POST(req) {
    try {
        const reqBody = await req.json();
        const db = await createConnection();
        const sql = `SELECT * FROM hr_lta_reimbursement WHERE createdby=${reqBody.user}  ORDER BY hr_lta_reimbursement.id DESC`;
        const [rows] = await db.query(sql);
        return NextResponse.json(rows);

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
