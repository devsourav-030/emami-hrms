import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { business_unit_id, module_id, approval_leavel, approvar_user } = reqBody
    const db = await createConnection()
    const sql = `SELECT * FROM  hr_module_approval_access  WHERE  business_unit_id  = ${business_unit_id} AND  module_id  = '${module_id}' AND  module_levels  = '${approval_leavel}'`

    const [rows] = await db.query(sql)

    console.log(sql)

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
