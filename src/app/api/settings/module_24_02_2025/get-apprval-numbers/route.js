import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()
    const SQL = `SELECT hr_business_unit.bid, hr_business_unit.bunit_name, COALESCE(hr_module_approval_levels.approval_levels, 0) AS approval_levels FROM hr_business_unit LEFT JOIN hr_module_approval_levels ON hr_business_unit.bid = hr_module_approval_levels.business_unit_id AND hr_module_approval_levels.module_id=${id}`
    const [rows] = await db.query(SQL)
    const sqlModule = `SELECT id, name as module_name FROM hr_module WHERE id = ?`
    const [ModuleRows] = await db.query(sqlModule, [id])

    return NextResponse.json({
      approvalNumbers: rows,
      ModuleData: ModuleRows
    })
  } catch (error) {
    console.log(error)

    return NextResponse.json({ error: error.message })
  }
}
