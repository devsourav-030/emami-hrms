import { NextResponse } from 'next/server'

import { makeRequestID } from '@/libs/helpers/makeRequitionIDHelper.js'
import { ApproversList } from '@/libs/helpers/ModuleApproverSetterHelper.js'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  try {
    const reqBody = await req.json()

    const {
      employee_id,
      lastWorkingDay,
      requestReleaseDate,
      resignCause,
      resign_file,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()
    const sql = `INSERT INTO hr_resignation_register(employee_id, last_working_day, resignCause,request_release_date, status) VALUES (?,?,?,?,?)`
    const values = [employee_id, lastWorkingDay, resignCause, requestReleaseDate, 1]
    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Insert medical files (using for...of to handle async operations)
      if (resign_file && resign_file.length > 0) {
        for (const file of resign_file) {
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
