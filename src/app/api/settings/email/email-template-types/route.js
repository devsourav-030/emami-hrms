import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET() {
  try {
    const db = await createConnection()
    const sql = 'SELECT * FROM hr_mail_template_types'
    const [rows] = await db.query(sql)

    

    return NextResponse.json(rows)
  } catch (error) {
    console.log('Error while login user.', error)

    return NextResponse.json({ error: error.message })
  }
}
