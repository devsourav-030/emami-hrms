import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { fromDate, toDate } = reqBody



  try {
    const db = await createConnection()

    const sql = `SELECT * FROM hr_travel_expense_request  
WHERE hr_travel_expense_request.created_time >= '${fromDate} 00:00:00'  
AND hr_travel_expense_request.created_time <= '${toDate} 23:59:59'  
ORDER BY hr_travel_expense_request.travell_exp_id DESC`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
