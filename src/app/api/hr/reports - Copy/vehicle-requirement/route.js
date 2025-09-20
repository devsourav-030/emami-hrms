import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { fromDate, toDate } = reqBody



  try {
    const db = await createConnection()

    const sql = `SELECT * FROM hr_vehicle_requirement  
WHERE hr_vehicle_requirement.createddate >= '${fromDate} 00:00:00'  
AND hr_vehicle_requirement.createddate <= '${toDate} 23:59:59'  
ORDER BY hr_vehicle_requirement.id DESC`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
