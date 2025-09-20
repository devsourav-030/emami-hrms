import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  let db
  const reqBody = await req.json()
  const { moduleID, formData, oldformData } = reqBody

  try {
    db = await createConnection()

    for (const item of formData) {
      const { bid, approval_levels } = item

      // Find matching old record by bid
      const oldItem = oldformData.find(o => o.bid === bid)

      // If approval_levels is different, update
      if (!oldItem || oldItem.approval_levels !== approval_levels) {
        // Delete old entries first
        const deleteApprovalLevelQuery = `
          DELETE FROM hr_module_approval_levels WHERE module_id = ? AND business_unit_id = ?
        `

        const deleteAccessQuery = `
          DELETE FROM hr_module_approval_access WHERE module_id = ? AND business_unit_id = ?
        `

        await db.query(deleteApprovalLevelQuery, [moduleID, bid])
        await db.query(deleteAccessQuery, [moduleID, bid])

        // Insert updated approval_levels
        const insertQuery = `
          INSERT INTO hr_module_approval_levels (business_unit_id, module_id, approval_levels)
          VALUES (?, ?, ?)
        `

        await db.query(insertQuery, [bid, moduleID, approval_levels])

        // You can also reinsert hr_module_approver_list here if needed
        // await db.query("INSERT INTO hr_module_approver_list ...")
      }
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
