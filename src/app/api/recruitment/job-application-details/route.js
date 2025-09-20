import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody

    //console.log(reqBody);
    const db = await createConnection()

    const sql = `SELECT * FROM hr_job_applications  WHERE id=?`

    //console.log(sql);
    const [rows] = await db.query(sql, [id])

    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
