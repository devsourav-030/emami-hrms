import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT hr_travel_expense_request.*,hr_employees.prefix,hr_employees.firstname,hr_employees.lastname,hr_employees.department,hr_employees.job_title,hr_approval_status.status_name,hr_approval_status.icon_class FROM hr_travel_expense_request 
    LEFT JOIN hr_employees ON hr_travel_expense_request.employee_id = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status ON hr_travel_expense_request.status = hr_approval_status.sid
     WHERE hr_travel_expense_request.travell_exp_id=?`

    const [rows] = await db.query(sql, [id])

    const [travelDetails] = await db.query('SELECT * FROM hr_travel_expense_traveldetails WHERE travell_exp_id=?', [id])
    let travellParrentCats = ''

    if (travelDetails.length > 0) {
      travelDetails.map(detail => {
        travellParrentCats += `${detail.journy_mode_id},`
      })

      travellParrentCats = travellParrentCats.slice(0, -1)
    }

    const travelDetailsFiles = await Promise.all(
      travelDetails.map(async detail => {
        const [files] = await db.query(
          'SELECT file_name FROM hr_travel_expense_traveldetails_files WHERE travell_exp_id = ? AND travell_detaiils_id = ?',
          [id, detail.travell_detaiils_id]
        )

        return {
          travell_detaiils_id: detail.travell_detaiils_id,
          files: files
        }
      })
    )

    const [boardingLodging] = await db.query('SELECT * FROM hr_travel_boarding WHERE travell_exp_id=?', [id])

    const boardingLodgingFiles = await Promise.all(
      boardingLodging.map(async boarding => {
        const [files] = await db.query(
          'SELECT file_name FROM hr_travel_boarding_files WHERE travell_exp_id = ? AND boarding_id = ?',
          [id, boarding.boarding_id]
        )

        return {
          boarding_id: boarding.boarding_id,
          files: files
        }
      })
    )

    const [conveyance] = await db.query('SELECT * FROM hr_travell_conveyance WHERE travell_exp_id=?', [id])

    const conveyanceFiles = await Promise.all(
      conveyance.map(async cnv => {
        const [files] = await db.query(
          'SELECT file_name FROM hr_travell_conveyance_files WHERE travell_exp_id = ? AND conveyance_id = ?',
          [id, cnv.conveyance_id]
        )

        return {
          conveyance_id: cnv.conveyance_id,
          files: files
        }
      })
    )

    const [miscellaneous] = await db.query('SELECT * FROM hr_travell_miscellaneous WHERE travell_exp_id=?', [id])

    const miscellaneousFiles = await Promise.all(
      miscellaneous.map(async MSC => {
        const [files] = await db.query(
          'SELECT file_name FROM hr_travell_miscellaneous_files WHERE travell_exp_id = ? AND miscellaneous_id = ?',
          [id, MSC.miscellaneous_id]
        )

        return {
          miscellaneous_id: MSC.miscellaneous_id,
          files: files
        }
      })
    )

    const [journyModeData] = await db.query(
      `SELECT jour_type_id,parrent_id,journy_type_name FROM hr_mode_of_journy WHERE is_active='1' AND parrent_id='0' ORDER BY jour_type_id ASC`
    )

    let [journyModeSubData] = []

    if (travellParrentCats.length > 0) {
      ;[journyModeSubData] = await db.query(
        `SELECT jour_type_id,parrent_id,journy_type_name FROM hr_mode_of_journy WHERE is_active='1' AND parrent_id IN(${travellParrentCats}) ORDER BY jour_type_id ASC`
      )
    } else {
      ;[journyModeSubData] = await db.query(
        `SELECT jour_type_id,parrent_id,journy_type_name FROM hr_mode_of_journy WHERE is_active='1' AND parrent_id>0 ORDER BY jour_type_id ASC`
      )
    }

    const [approvalDetails] = await db.query(
      `SELECT 
    hr_module_approver_list.*,
    hr_employees.prefix,
    hr_employees.firstname,
    hr_employees.lastname,
    hr_employees.department,
    hr_employees.job_title,
    hr_approval_status.status_name,
    hr_approval_status.icon_class
    FROM hr_module_approver_list 
    LEFT JOIN hr_employees 
        ON hr_module_approver_list.approvar_user = hr_employees.emp_sap_id
    LEFT JOIN hr_approval_status 
        ON hr_module_approver_list.is_approved = hr_approval_status.sid  
    WHERE hr_module_approver_list.module_item_id = ? 
      AND hr_module_approver_list.mid = 19 
    ORDER BY hr_module_approver_list.approval_leavel ASC`,
      [id]
    )
    const [outOfPocketData] = await db.query('SELECT * FROM hr_travel_outpocket_exp WHERE travell_exp_id=?', [id])
    return NextResponse.json({
      success: true,
      reimbursementDetails: rows, // Return first row if exists
      travelDetails: travelDetails,
      travelDetailsFiles: travelDetailsFiles,
      boardingLodging: boardingLodging,
      boardingLodgingFiles: boardingLodgingFiles,
      conveyance: conveyance,
      conveyanceFiles: conveyanceFiles,
      miscellaneous: miscellaneous,
      miscellaneousFiles: miscellaneousFiles,
      approvalHistory: approvalDetails,
      journyModeData: journyModeData,
      journyModeSubData: journyModeSubData,
      outOfPocketData: outOfPocketData,
    })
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
