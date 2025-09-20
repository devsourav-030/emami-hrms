import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";
export async function POST(req) {
    try {
        const reqBody = await req.json();
      
        const db = await createConnection();
        const sql = `SELECT * FROM hr_travelling WHERE reporting_id=${reqBody.userid}  ORDER BY hr_travelling.id DESC`;
        const [rows] = await db.query(sql);
        return NextResponse.json(rows);

    } catch (error) {

        console.log(error);
        return NextResponse.json({ error: error.message })

    }
}
