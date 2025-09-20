import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { userID } = reqBody

  try {
    const db = await createConnection()
    const sql = `SELECT status,reg_id FROM hr_resignation_register WHERE hr_resignation_register.employee_id=? ORDER BY hr_resignation_register.reg_id DESC LIMIT 1`
    const [rows] = await db.query(sql, [userID])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
