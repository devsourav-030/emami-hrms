import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET(req) {
  //  console.log("ok boss");

  try {
    const db = await createConnection()
    const sql = 'SELECT * FROM hr_quarter_repaire_master'
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
