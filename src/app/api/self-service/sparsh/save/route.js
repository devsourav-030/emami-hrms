import { NextResponse } from 'next/server'

import { makeRequestID } from '@/libs/helpers/makeRequitionIDHelper.js'
import { ApproversList } from '@/libs/helpers/ModuleApproverSetterHelper.js'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      category,
      concern,
      contractorname,
      concernDetails,
      employee_id,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    // const [checkFinancialYear] = await db.query(
    //   `SELECT mid FROM  hr_sparsh WHERE employee_id = ? AND approva_year = ?`,
    //   [employee_id, approvalYear]
    // )

    // if (checkFinancialYear.length > 0) {
    //   if (checkFinancialYear[0].mid > 0) {
    //     return NextResponse.json({
    //       message: 'Medical Reimbursement already applied for this year ' + approvalYear,
    //       success: false,
    //       status: 400
    //     })
    //   }
    // }

    // Insert into hr_sparsh
    const sql = `INSERT INTO hr_sparsh (description, employee_id, contractorname, concern, category, createdby, modifiedby, status) 
                 VALUES (?, ?, ?, ?, ?,?,?,?)`

    const values = [concernDetails, employee_id, contractorname, concern, category, employee_id, modifiedby, 1]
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
        employee_id,
        concern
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
