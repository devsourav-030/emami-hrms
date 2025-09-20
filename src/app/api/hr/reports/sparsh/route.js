import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { fromDate, toDate } = reqBody



  try {
    const db = await createConnection()

    const sql = `SELECT * FROM hr_sparsh  
WHERE hr_sparsh.created_time >= '${fromDate} 00:00:00'  
AND hr_sparsh.created_time <= '${toDate} 23:59:59'  
ORDER BY hr_sparsh.sid DESC`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
