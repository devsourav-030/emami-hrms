import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { userId } = reqBody
    const db = await createConnection()
    
    // Insert into hr_advance_requisition
    const sql = `SELECT SUM(total_bill_amount) AS loan_amount FROM hr_advance_requisition WHERE advance_type_id!=6 AND status=2
     AND hr_advance_requisition.employee_id=? `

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
