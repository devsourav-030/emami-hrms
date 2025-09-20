import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function GET(req) {
  try {
    const db = await createConnection()
    const sql = 'SELECT * FROM `hr_business_unit` ORDER BY `hr_business_unit`.`bunit_name` ASC'
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
