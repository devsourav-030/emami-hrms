import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { empid } = reqBody
    const db = await createConnection()
    const sql = `SELECT * FROM hr_employees  WHERE emp_sap_id=?`
    const [rows] = await db.query(sql, [empid])

    const response = NextResponse.json({
      success: true,
      status: 200,
      data: rows
    })

    return response
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
