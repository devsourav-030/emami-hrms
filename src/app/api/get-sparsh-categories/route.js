import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET() {
  try {
    const db = await createConnection()
    const sql = `SELECT scatid, cat_name FROM hr_sparsh_category WHERE is_active='1' ORDER BY scatid ASC`
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
