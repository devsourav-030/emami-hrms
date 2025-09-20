import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  let db
  const reqBody = await req.json()
  const { moduleID, formData, oldformData } = reqBody

  try {
    db = await createConnection()

    // Delete existing entries safely
    const deleteQuery = `DELETE FROM hr_module_approval_levels WHERE module_id = ?`

    await db.query(deleteQuery, [moduleID])

    const deleteQuery2 = `DELETE FROM hr_module_approval_access WHERE module_id = ?`

    await db.query(deleteQuery2, [moduleID])

    // Insert new records
    for (const item of formData) {
      const { approval_levels, bid } = item

      const insertQuery = `INSERT INTO hr_module_approval_levels (business_unit_id, module_id, approval_levels) VALUES (?, ?, ?)`

      const parameters = [bid, moduleID, approval_levels]

      await db.query(insertQuery, parameters)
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
