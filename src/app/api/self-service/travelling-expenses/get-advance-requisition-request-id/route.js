import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { advId } = reqBody
    const db = await createConnection()
   
    const sql = `SELECT * FROM hr_advance_requisition WHERE advid=? AND advance_type_id=6`

    const [rows] = await db.query(sql, [advId])

   
    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while fatching data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}

