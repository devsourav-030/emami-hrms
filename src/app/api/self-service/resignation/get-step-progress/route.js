import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()
    const sql = `SELECT forow_id, access_user, is_approved FROM hr_resignation_forowarding WHERE reg_id=? ORDER BY forow_id ASC`

    const [rows] = await db.query(sql, [id])

    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
