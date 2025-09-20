import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const { reg_id, resign_file, userBusinessUnitId, module_id } = reqBody

    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_resignation_register SET status = ? WHERE reg_id = ?`
    const valuesUpdate = [1, reg_id]

    await db.query(sqlUpdate, valuesUpdate)

    if (resign_file && resign_file.length > 0) {
      for (const file of resign_file) {
        const fileInsertQuery = `INSERT INTO hr_module_upload_file_list (mid,module_item_id, upload_file_name) VALUES (?, ?,?)`

        await db.query(fileInsertQuery, [module_id, reg_id, file])
      }
    }

    const EPDSQL = `UPDATE hr_module_approver_list SET is_approved = '1' WHERE business_unit_id='${userBusinessUnitId}' AND module_item_id = '${reg_id}' AND is_approved='5' AND mid='${module_id}'`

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
