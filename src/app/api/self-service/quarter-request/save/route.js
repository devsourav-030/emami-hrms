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
      present_address,
      permanent_address,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    const [checkFinancialYear] = await db.query(
      `SELECT qaid FROM  hr_quarter_alloatements WHERE employee_id = ${employee_id} AND (status =1 OR status = 2 OR status = 5)`
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].qaid > 0) {
        return NextResponse.json({
          message: 'Quarter alloatment already applied',
          success: false,
          status: 400
        })
      }
    }

    // Insert into hr_quarter_alloatements
    const sql = `INSERT INTO hr_quarter_alloatements ( employee_id, description,present_address,permanent_address, createdby, modifiedby, status) VALUES (?,?,?,?,?,?,?)`

    const values = [employee_id, concernDetails, present_address, permanent_address, employee_id, modifiedby, 1]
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
