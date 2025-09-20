import { createConnection } from "@configs/dbConnect";
import { NextResponse } from "next/server";
export async function POST(req) {
  try {
    const reqBody = await req.json();
    const {
      fromDate,
      toDate
    } = reqBody.formData


    const db = await createConnection();
    // const sql = `SELECT * FROM 	hr_advance_requisition WHERE created_time >= '${fromDate}' AND created_time <= '${toDate + " 23:59:59"}' AND hr_reporting_id= ${reqBody.username}`;
    const sql = `SELECT * FROM 	hr_advance_requisition WHERE created_time >= '${fromDate}' AND created_time <= '${toDate + " 23:59:59"}'`;
    const [rows] = await db.query(sql);
    if (rows.length <= 0) {
      return NextResponse.json({ erroemessage: "Result Not Found" })
    } else {

      return NextResponse.json(rows);

    }
  } catch (error) {

    console.log(error);
    return NextResponse.json({ error: error.message })

  }
}
