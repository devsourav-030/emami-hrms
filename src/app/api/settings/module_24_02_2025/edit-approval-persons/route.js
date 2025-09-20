import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  let db
  const reqBody = await req.json()
  const { moduleID, formData } = reqBody

  try {
    db = await createConnection()

    // Delete existing entries safely
    const deleteQuery = `DELETE FROM hr_module_approval_access WHERE module_id = ?`

    await db.query(deleteQuery, [moduleID])

    // Insert new records
    for (const item of formData) {
      const { bid, module_levels, emp_sap_id, employee_type } = item

      const insertQuery = `INSERT INTO hr_module_approval_access (business_unit_id, module_id, module_levels,employee_type,emp_sap_id) VALUES (?, ?, ?, ?,?)`

      const parameters = [bid, moduleID, module_levels, employee_type, emp_sap_id]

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
