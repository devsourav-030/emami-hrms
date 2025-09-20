import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET() {
  try {
    const db = await createConnection()
    const sql = `SELECT jour_type_id,parrent_id,journy_type_name FROM hr_mode_of_journy WHERE is_active='1' AND parrent_id='0' ORDER BY jour_type_id ASC`
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
