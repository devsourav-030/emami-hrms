import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { jour_type_id } = reqBody
    const db = await createConnection()
    const sql = `SELECT jour_type_id,ta_per_km,journy_type_name FROM hr_mode_of_journy WHERE parrent_id=${jour_type_id} AND is_active='1' ORDER BY jour_type_id ASC`

    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
