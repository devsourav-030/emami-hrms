import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { userID } = reqBody

    //console.log(reqBody);
    const db = await createConnection()

    const sql = `SELECT hr_employees.*,hr_business_unit.hr_head,hr_business_unit.plant_head,hr_business_unit.ceo,hr_business_unit.account_head FROM hr_employees LEFT JOIN hr_business_unit ON hr_employees.business_unit_id = hr_business_unit.bid WHERE hr_employees.is_active>0 AND hr_employees.emp_sap_id=?`

    const [rows] = await db.query(sql, [userID])

    return NextResponse.json(rows)
  } catch (error) {
    //console.log(error);
    return NextResponse.json({ error: error.message })
  }
}
