import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { QuaterID } = reqBody
  console.log(QuaterID)

  try {
    const db = await createConnection()

    const sql = `SELECT hr_quater_aloatment_history.type,hr_quater_aloatment_history.employee_id,hr_quater_aloatment_history.created_by,hr_quater_aloatment_history.created_time,hr_quarters.quater_name FROM hr_quater_aloatment_history LEFT JOIN hr_quarters ON hr_quater_aloatment_history.quater_id = hr_quarters.quater_id WHERE hr_quater_aloatment_history.quater_id=? ORDER BY hr_quater_aloatment_history.quater_id DESC`

    const [rows] = await db.query(sql, [QuaterID])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
