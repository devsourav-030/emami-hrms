import { NextResponse } from 'next/server'

import { makeRequestID } from '@/libs/helpers/makeRequitionIDHelper.js'
import { ApproversList } from '@/libs/helpers/ModuleApproverSetterHelper.js'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      concernDetails,
      employee_id,
      alloted_quater_id,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    /*  const [checkFinancialYear] = await db.query(
      `SELECT qalterid FROM  hr_quarter_alter WHERE employee_id = ${employee_id} AND (status =1 OR status = 2 OR status = 4 OR status = 4)`
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].qalterid > 0) {
        return NextResponse.json({
          message: 'Chnage quarter request already applied',
          success: false,
          status: 400
        })
      }
    } */

    // Insert into hr_quarter_alter
    const sql = `INSERT INTO hr_quarter_alter ( alloted_quater_id,employee_id, description, createdby, modifiedby, status) VALUES (?,?,?,?,?,?)`

    const values = [alloted_quater_id, employee_id, concernDetails, employee_id, modifiedby, 1]
    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Insert medical files (using for...of to handle async operations)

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
