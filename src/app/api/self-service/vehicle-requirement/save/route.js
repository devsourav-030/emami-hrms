import { NextResponse } from 'next/server'

import { makeRequestID } from '@/libs/helpers/makeRequitionIDHelper.js'
import { ApproversList } from '@/libs/helpers/ModuleApproverSetterHelper.js'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      employee_id,
      purpose,
      visitor_number,
      journy_date,
      journy_start_on,
      train_number,
      starting_from,
      destination_to,
      return_visitor_number,
      return_journy_date,
      return_journy_start_on,
      return_train_number,
      return_starting_from,
      return_destination_to,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    /*  const [checkFinancialYear] = await db.query(
      `SELECT vhrid FROM  hr_vehicle_requirement WHERE employee_id = ${employee_id} AND (status =1 OR status = 2 OR status = 4 OR status = 4)`
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].vhrid > 0) {
        return NextResponse.json({
          message: 'Advance requisition already applied',
          success: false,
          status: 400
        })
      }
    } */

    // Insert into hr_vehicle_requirement
    const sql = `INSERT INTO hr_vehicle_requirement (employee_id, purpose, visitor_number, journy_date, journy_start_on, train_number, starting_from, destination_to, return_visitor_number, return_journy_date, return_journy_start_on, return_train_number, return_starting_from, return_destination_to, createdby, status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`

    const values = [
      employee_id,
      purpose,
      visitor_number,
      journy_date,
      journy_start_on,
      train_number,
      starting_from,
      destination_to,
      return_visitor_number,
      return_journy_date,
      return_journy_start_on,
      return_train_number,
      return_starting_from,
      return_destination_to,
      employee_id,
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
