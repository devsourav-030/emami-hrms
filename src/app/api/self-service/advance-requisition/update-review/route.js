import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      total_bill_amount,
      purpose,
      advance_type_id,
      installment_no,
      installment_amount,
      advid,
      userBusinessUnitId,
      user_objection_comment,
      module_id
    } = reqBody

    const db = await createConnection()

    const sqlUpdate = `UPDATE hr_advance_requisition SET user_objection_comment=?, installment_no=?,installment_amount=?,purpose= ?,total_bill_amount=?,status = ?,advance_type_id=? WHERE advid = ?`

    const valuesUpdate = [
      user_objection_comment,
      installment_no,
      installment_amount,
      purpose,
      total_bill_amount,
      1,
      advance_type_id,
      advid
    ]

    await db.query(sqlUpdate, valuesUpdate)

    const EPDSQL = `
    UPDATE hr_module_approver_list 
    SET is_approved = '1', approval = 'N' 
    WHERE business_unit_id = '${userBusinessUnitId}' 
      AND module_item_id = '${advid}' 
      AND approval_leavel = '1' 
      AND mid = '${module_id}'`

    const EPDSQL1 = `UPDATE hr_module_approver_list 
    SET is_approved = '0', approval = 'N' 
    WHERE business_unit_id = '${userBusinessUnitId}' 
      AND module_item_id = '${advid}' 
      AND approval_leavel != '1' 
      AND mid = '${module_id}'`

    const [userRow] = await db.query(EPDSQL)

    await db.query(EPDSQL1)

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
