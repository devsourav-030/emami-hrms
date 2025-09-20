import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userIDs } = reqBody

    //console.log(reqBody);
    const db = await createConnection()

    const sql = `SELECT * FROM hr_employees WHERE emp_sap_id IN (${userIDs})`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
