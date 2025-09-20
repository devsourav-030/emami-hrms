import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    
    const db = await createConnection()

    const sql = `SELECT hr_holidays.* , hr_business_unit.bunit_name FROM hr_holidays RIGHT JOIN hr_business_unit ON hr_holidays.business_unit_id=hr_business_unit.bid ORDER BY id DESC`

    //const [rows] = await db.query(sql, [username])
    const [rows] = await db.query(sql)

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
