import { NextResponse } from 'next/server'

import { makeRequestID } from '@/libs/helpers/makeRequitionIDHelper.js'
import { ApproversList } from '@/libs/helpers/ModuleApproverSetterHelper.js'
import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()

    const {
      
      from_date,
      to_date,
      total_duration,
      travelDetails,
      boardingLodging,
      conveyance,
      miscellaneous,
      outofpocket,
      total_amount,
      employee_id,
      module_id,
      userBusinessUnitId,
      userFunctionHead,
      userDepartmentHead,
      userSectionHead,
      advreqno,
      adjusted_amount,
      adv_amount
    } = reqBody

    const db = await createConnection()

    // Insert into hr_travel_expense_request
    const sql = `INSERT INTO hr_travel_expense_request 
      (advid, employee_id, from_date, to_date, total_duration, total_amount, adjested_amount, adavnce_amount , created_by, modifiedby, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?,?,?,?)`

    const values = [advreqno, employee_id, from_date, to_date, total_duration, total_amount, adjusted_amount,adv_amount,employee_id, modifiedby, 1]
    const [userRow] = await db.query(sql, values)
    const lastMID = userRow.insertId

    if (lastMID > 0) {
      // Insert Travel Details
      if (travelDetails && travelDetails.length > 0) {
        for (let i = 0; i < travelDetails.length; i++) {
          const td = travelDetails[i]

          const travelDetailsSql = `INSERT INTO hr_travel_expense_traveldetails 
            (travell_exp_id, from_place, to_place, journey_date, mode_class, fare, amount,journy_mode_id,journy_sub_mode_id,km_run,ta_per_km)
            VALUES (?, ?, ?, ?, ?, ?, ?,?,?,?,?)`

          const travelDetailsValues = [
            lastMID,
            td.from,
            td.to,
            td.journeyDate,
            td.modeClass,
            td.fare,
            td.amount,
            td.journy_mode_id,
            td.journy_sub_mode_id,
            td.km_run,
            td.ta_per_km
          ]

          const [travelDetailsRow] = await db.query(travelDetailsSql, travelDetailsValues)
          const travell_details_id = travelDetailsRow.insertId

          // Insert files for this travel detail row
          if (td.travellingfile && td.travellingfile.length > 0) {
            for (const file of td.travellingfile) {
              const fileInsertQuery = `INSERT INTO hr_travel_expense_traveldetails_files 
                (travell_detaiils_id, travell_exp_id, file_name) VALUES (?, ?, ?)`

              await db.query(fileInsertQuery, [travell_details_id, lastMID, file])
            }
          }
        }
      }

      // Insert boardingLodging
      if (boardingLodging && boardingLodging.length > 0) {
        for (let i = 0; i < boardingLodging.length; i++) {
          const LB = boardingLodging[i]

          const boardingLodgingSql = `INSERT INTO hr_travel_boarding 
              (travell_exp_id, from_date, to_date, place, duration, bording_total)
              VALUES (?, ?, ?, ?, ?, ?)`

          const boardingLodgingValues = [lastMID, LB.from_date_boarding, LB.to_date_boarding, LB.place, LB.duration, LB.bording_total]

          const [boardingLodgingRow] = await db.query(boardingLodgingSql, boardingLodgingValues)
          const boarding_id = boardingLodgingRow.insertId

          // Insert files
          if (LB.boardinglodgingfile && LB.boardinglodgingfile.length > 0) {
            for (const file of LB.boardinglodgingfile) {
              const fileInsertQuery = `INSERT INTO hr_travel_boarding_files 
                (boarding_id, travell_exp_id, file_name) VALUES (?, ?, ?)`

              await db.query(fileInsertQuery, [boarding_id, lastMID, file])
            }
          }
        }
      }

      // Insert conveyance
      if (conveyance && conveyance.length > 0) {
        for (let i = 0; i < conveyance.length; i++) {
          const CV = conveyance[i]

          const conveyanceSql = `INSERT INTO hr_travell_conveyance 
              (travell_exp_id,source_place,destination_place, expenses)
              VALUES (?, ?,?,?)`

          const conveyanceValues = [lastMID, CV.source_place, CV.destination_place, CV.expenses]

          const [conveyanceRow] = await db.query(conveyanceSql, conveyanceValues)
          const conveyance_id = conveyanceRow.insertId

          // Insert files
          if (CV.conveyancefile && CV.conveyancefile.length > 0) {
            for (const file of CV.conveyancefile) {
              const fileInsertQuery = `INSERT INTO hr_travell_conveyance_files 
                  (conveyance_id, travell_exp_id, file_name) VALUES (?, ?, ?)`

              await db.query(fileInsertQuery, [conveyance_id, lastMID, file])
            }
          }
        }
      }

      // Insert miscellaneous
      if (miscellaneous && miscellaneous.length > 0) {
        for (let i = 0; i < miscellaneous.length; i++) {
          const MC = miscellaneous[i]

          const miscellaneousSql = `INSERT INTO hr_travell_miscellaneous 
              (travell_exp_id,misc_for,mesc_amount)
              VALUES (?, ?, ?)`

          const miscellaneousValues = [lastMID, MC.miscellaneoustype, MC.miscellaneousamount]

          const [miscellaneousRow] = await db.query(miscellaneousSql, miscellaneousValues)
          const miscellaneous_id = miscellaneousRow.insertId

          // Insert files
          if (MC.miscellaneousfile && MC.miscellaneousfile.length > 0) {
            for (const file of MC.miscellaneousfile) {
              const fileInsertQuery = `INSERT INTO hr_travell_miscellaneous_files 
                  (miscellaneous_id, travell_exp_id, file_name) VALUES (?, ?, ?)`

              await db.query(fileInsertQuery, [miscellaneous_id, lastMID, file])
            }
          }
        }
      }

      // Insert outofpocket
      if (outofpocket && outofpocket.length > 0) {
        for (let i = 0; i < outofpocket.length; i++) {
          const MC = outofpocket[i]

          const outofpocketSql = `INSERT INTO hr_travel_outpocket_exp 
              (travell_exp_id, journey_start_time, journey_end_time, duration, alloted_amount)
              VALUES (?, ?, ?, ?, ?)`

          const outofpocketValues = [lastMID, MC.journy_start_on, MC.journy_end_on, MC.outofpockettime, MC.outofpocketamount]

          const [outofpocketRow] = await db.query(outofpocketSql, outofpocketValues)
          const outofpocket_id = outofpocketRow.insertId

          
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
        message: 'Request successfully saved',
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
