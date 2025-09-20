import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userId, FY } = reqBody
    const db = await createConnection()
    const formattedFY = `${FY.map(year => `'${year}'`).join(', ')}`

    const sql = `SELECT * FROM hr_employee_appraisal_approver_rating WHERE emp_sap_id = 90001050 AND financial_year IN ( ${formattedFY} )`

    const [rows] = await db.query(sql, [userId])

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while fatching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}
