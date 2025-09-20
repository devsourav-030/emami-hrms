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
      total_bill_amount,
      train_fare,
      visitor_number,
      holiday_from,
      holiday_upto,
      travel_from,
      travel_upto,
      journy_date,
      place_name,
      family,
      module_id,
      medical,
      is_return,
      return_place_name,
      return_journy_date,
      financial_year,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead
    } = reqBody

    const db = await createConnection()

    const [checkFinancialYear] = await db.query(
      `SELECT ltaid FROM  hr_lta_reimbursement WHERE employee_id = ? AND financial_year = ? AND status !=3`,
      [employee_id, financial_year]
    )

    if (checkFinancialYear.length > 0) {
      if (checkFinancialYear[0].ltaid > 0) {
        return NextResponse.json({
          message: 'LTA already applied for the financial year ' + financial_year,
          success: false,
          status: 400
        })
      }
    }

    // Insert into hr_medical_reimbursement
    const sql = `INSERT INTO hr_lta_reimbursement (employee_id, amount, train_fare, visitor_number, holiday_from,holiday_upto,travel_from, travel_upto, journy_date, place_name,is_return,return_place_name,return_journy_date, createdby, modifiedby, status,financial_year) 
                 VALUES (?, ?, ?, ?, ?,?,?,?,?,?,?,?,?,?,?,?,?)`

    const values = [
      employee_id,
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
      employee_id,
      modifiedby,
      1,
      financial_year
    ]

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

      if (family && family.length > 0) {
        for (const fid of family) {
          if (fid > 0) {
            const fileInsertQuery = `INSERT INTO hr_lta_families (ltaid,fid) VALUES (?, ?)`

            await db.query(fileInsertQuery, [lastMID, fid])
          }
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
