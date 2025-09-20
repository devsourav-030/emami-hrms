import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { minValue, maxValue } = reqBody
    const db = await createConnection()

    const sql = `SELECT * FROM hr_job_opening_status WHERE sid  BETWEEN ${minValue} AND ${maxValue}`
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
