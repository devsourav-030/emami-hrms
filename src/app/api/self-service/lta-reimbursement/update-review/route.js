import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      ltaid,
      total_bill_amount,
      train_fare,
      visitor_number,
      holiday_from,
      holiday_upto,
      travel_from,
      travel_upto,
      journy_date,
      place_name,
      is_return,
      return_place_name,
      return_journy_date,
      medical,
      family,
      user_objection_comment,
      userBusinessUnitId,
      module_id
    } = reqBody

    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_lta_reimbursement SET user_objection_comment=?,amount=?,train_fare=?, visitor_number=?, holiday_from=?,holiday_upto=?,travel_from=?, travel_upto=?, journy_date=?,place_name=?,is_return=?,return_place_name=?,return_journy_date=?, status = ? WHERE ltaid = ?`

    const valuesUpdate = [
      user_objection_comment,
      total_bill_amount,
      train_fare,
      visitor_number,
      holiday_from,
      holiday_upto,
      travel_from,
      travel_upto,
      journy_date,
      place_name,
      is_return,
      return_place_name,
      return_journy_date,
      1,
      ltaid
    ]

    await db.query(sqlUpdate, valuesUpdate)

    if (medical && medical.length > 0) {
      for (const file of medical) {
        const fileInsertQuery = `INSERT INTO hr_module_upload_file_list (mid,module_item_id, upload_file_name) VALUES (?, ?,?)`

        await db.query(fileInsertQuery, [16, ltaid, file])
      }
    }

    // DROP FAMILY MEMBER
    await db.query(`DELETE FROM  hr_lta_families WHERE ltaid=?`, [ltaid])

    if (family && family.length > 0) {
      for (const fid of family) {
        if (fid > 0) {
          const fileInsertQuery = `INSERT INTO hr_lta_families (ltaid,fid) VALUES (?, ?)`

          await db.query(fileInsertQuery, [ltaid, fid])
        }
      }
    }

    const EPDSQL = `UPDATE hr_module_approver_list SET is_approved = '1' WHERE business_unit_id='${userBusinessUnitId}' AND module_item_id = '${ltaid}' AND is_approved='5' AND mid='${module_id}'`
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
