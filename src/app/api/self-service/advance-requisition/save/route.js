import { NextResponse } from 'next/server'

import { makeRequestID } from '@/libs/helpers/makeRequitionIDHelper.js'
import { ApproversList } from '@/libs/helpers/ModuleApproverSetterHelper.js'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      total_bill_amount,
      employee_id,
      purpose,
      advance_type_id,
      installment_no,
      installment_amount,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    /*    const [checkFinancialYear] = await db.query(
      `SELECT advid FROM  hr_advance_requisition WHERE employee_id = ${employee_id} AND (status =1 OR status = 5)`
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].advid > 0) {
        return NextResponse.json({
          message: 'Advance requisition already applied',
          success: false,
          status: 400
        })
      }
    } */

    // Insert into hr_advance_requisition
    const sql = `INSERT INTO hr_advance_requisition ( installment_no,installment_amount,total_bill_amount,employee_id, purpose,advance_type_id, createdby, modifiedby, status) VALUES (?,?,?,?,?,?,?,?,?)`

    const values = [
      installment_no,
      installment_amount,
      total_bill_amount,
      employee_id,
      purpose,
      advance_type_id,
      employee_id,
      modifiedby,
      1
    ]

    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Get approver users
      await makeRequestID(db, lastMID, module_id, userBusinessUnitId)
      await ApproversList(
        db,
        lastMID,
        module_id,
        userBusinessUnitId,
        userFunctionHead,
        userDepartmentHead,
        userSectionHead,
        employee_id
      )
    }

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
