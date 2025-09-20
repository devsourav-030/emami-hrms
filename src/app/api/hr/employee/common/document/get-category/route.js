import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST() {
  try {

    //console.log(reqBody);
    const db = await createConnection()

    const sql = `SELECT * FROM hr_document_types WHERE is_active=1 AND is_training=0`

    const [rows] = await db.query(sql)
    //console.log(rows);
    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
