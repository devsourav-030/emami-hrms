import { NextResponse } from 'next/server'

import { makeRequestID } from '@/libs/helpers/makeRequitionIDHelper.js'
import { ApproversList } from '@/libs/helpers/ModuleApproverSetterHelper.js'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      approvalYear,
      totalBillAmount,
      medical,
      employee_id,
      family_id,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    /*  const [checkFinancialYear] = await db.query(
      `SELECT mid FROM  hr_medical_reimbursement WHERE employee_id = ? AND approva_year = ?`,
      [employee_id, approvalYear]
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].mid > 0) {
        return NextResponse.json({
          message: 'Medical Reimbursement already applied for this year ' + approvalYear,
          success: false,
          status: 400
        })
      }
    } */

    // Insert into hr_medical_reimbursement
    const sql = `INSERT INTO hr_medical_reimbursement (total_bill_amount, employee_id, approva_year,patient_relation_id, status,createdby, modifiedby) 
                 VALUES (?, ?, ?, ?, ?,?,?)`

    const values = [totalBillAmount, employee_id, approvalYear, family_id, 1, employee_id, modifiedby]
    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Insert medical files (using for...of to handle async operations)
      if (medical && medical.length > 0) {
        for (const file of medical) {
          const fileInsertQuery = `INSERT INTO hr_module_upload_file_list (mid,module_item_id, upload_file_name) VALUES (?, ?,?)`

          await db.query(fileInsertQuery, [module_id, lastMID, file])
        }
      }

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
