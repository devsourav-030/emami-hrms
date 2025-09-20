import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()

    const sql = `SELECT quater_col_id,colony_name,is_active FROM hr_quarter_colony WHERE is_active = 1`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
