import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()
    const sql = 'SELECT * FROM hr_appraisal_ratings where is_active=1'
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
