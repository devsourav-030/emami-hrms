import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT COUNT(knid) as counter FROM hr_knowledge_centre WHERE parrent_id=? AND type='C'`

    const [rows] = await db.query(sql, [id])

    return NextResponse.json(rows)
  } catch (error) {
    console.error('Error while saving data:', error)

    return NextResponse.json({
      message: error.code,
      success: false,
      status: error.errno,
      error: error.message
    })
  }
}
