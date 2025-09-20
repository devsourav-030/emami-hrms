import { NextResponse } from 'next/server'

import { makeRequestID } from '@/libs/helpers/makeRequitionIDHelper.js'
import { ApproversList } from '@/libs/helpers/ModuleApproverSetterHelper.js'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      alloted_quater_id,
      repaire_issue,
      concernDetails,
      employee_id,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    /* const [checkFinancialYear] = await db.query(
      `SELECT qrid FROM  hr_quarter_repaire WHERE employee_id = ${employee_id} AND (status =1 OR status = 2 OR status = 4 OR status = 4)`
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].qrid > 0) {
        return NextResponse.json({
          message: 'Repaire request already done',
          success: false,
          status: 400
        })
      }
    } */

    // Insert into hr_quarter_repaire
    const sql = `INSERT INTO hr_quarter_repaire ( alloted_quater_id,repaire_issue,employee_id, description, createdby, modifiedby, status) VALUES (?,?,?,?,?,?,?)`

    const values = [alloted_quater_id, repaire_issue, employee_id, concernDetails, employee_id, modifiedby, 1]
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
