import { createConnection } from "@configs/dbConnect";

import { NextResponse } from "next/server";




export async function GET(req, { params }) {
  // console.log(params);

  const { advancerequisitionid } = params;
  try {

    const db = await createConnection();
    const sql = "SELECT * FROM hr_advance_requisition where id=?";
    const [rows] = await db.query(sql, [advancerequisitionid]);
    //  console.log(rows)
    return NextResponse.json(rows[0]);
    // return NextResponse.json(jobid);

  } catch (error) {

    console.log(error);
    return NextResponse.json({ error: error.message })

  }
}
