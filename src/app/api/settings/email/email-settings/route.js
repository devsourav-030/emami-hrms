import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const db = await createConnection()
    const sql = 'SELECT * FROM hr_email_settings where id=1'
    const [rows] = await db.query(sql)

    

    return NextResponse.json({
      message: 'Email Settings Fatched',
      success: true,
      status: 200,
      mailData: rows[0]
    })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
