import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  let db
  const reqBody = await req.json()

  try {
    db = await createConnection()

    // Use for...of to properly handle async/await
    for (const item of reqBody) {
      let business_unit_id = item.bid
      let module_id = item.module_id
      let approval_levels = item.approval_levels
      let SQLQUERY = `INSERT INTO hr_module_approval_levels (business_unit_id, module_id, approval_levels) VALUES (?,?,?)`
      let parameter = [business_unit_id, module_id, approval_levels]

      await db.query(SQLQUERY, parameter)
    }

    return NextResponse.json(
      {
        message: 'Data Saved Successfully',
        success: true
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error while processing data:', error)

    return NextResponse.json({ error: 'Failed to process data', message: error.message }, { status: 500 })
  }
}
