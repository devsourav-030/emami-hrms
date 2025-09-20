import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET() {
  try {
    const db = await createConnection()
    const sql = `SELECT adv_type_id, type_name FROM hr_advance_type WHERE is_active='1' ORDER BY adv_type_id ASC`
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
