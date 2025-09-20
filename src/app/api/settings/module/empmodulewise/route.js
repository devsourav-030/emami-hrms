import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const reqBody = await req.json()
  const { businessId, moduletId, employeeType } = reqBody

  try {
    const db = await createConnection()

    // const sql = `SELECT prefix, firstname, lastname, emp_sap_id FROM hr_employees WHERE business_unit_id=?`
    const sql = `SELECT prefix, firstname, lastname, emp_sap_id FROM hr_employees WHERE is_active='1'`
    const [rows] = await db.query(sql, [businessId])

    return NextResponse.json(rows)
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
