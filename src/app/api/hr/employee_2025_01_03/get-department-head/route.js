import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userID } = reqBody

    //console.log(reqBody);
    const db = await createConnection()

    const sql = `SELECT reporting_sap_employee_id FROM hr_employees  WHERE emp_sap_id=?`

    const [rows] = await db.query(sql, [userID])

    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
