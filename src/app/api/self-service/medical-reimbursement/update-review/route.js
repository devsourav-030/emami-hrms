import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const { mid, medical, userBusinessUnitId, module_id, user_objection_comment } = reqBody

    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_medical_reimbursement SET status = ?,user_objection_comment=? WHERE mid = ?`
    const valuesUpdate = [1, user_objection_comment, mid]

    await db.query(sqlUpdate, valuesUpdate)

    if (medical && medical.length > 0) {
      for (const file of medical) {
        const fileInsertQuery = `INSERT INTO hr_module_upload_file_list (mid,module_item_id, upload_file_name) VALUES (?, ?,?)`

        await db.query(fileInsertQuery, [module_id, mid, file])
      }
    }

    const EPDSQL = `UPDATE hr_module_approver_list SET is_approved = '1' WHERE business_unit_id='${userBusinessUnitId}' AND module_item_id = '${mid}' AND is_approved='5' AND mid='${module_id}'`
    const [userRow] = await db.query(EPDSQL)

    // Check if data was successfully inserted
    if (userRow.affectedRows > 0) {
      return NextResponse.json({
        message: 'Request successfuly saved',
        success: true,
        status: 200
      })
    } else {
      return NextResponse.json({
        message: 'Unable to save request',
        success: false,
        status: 400
      })
    }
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
