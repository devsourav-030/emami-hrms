import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { colonyID } = reqBody

  try {
    const db = await createConnection()

    const sql = `SELECT * FROM hr_quarter_buildings WHERE colony_id=? AND is_active=1 ORDER BY buildng_name`

    const [rows] = await db.query(sql, [colonyID])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
