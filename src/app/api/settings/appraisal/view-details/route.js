import { NextResponse } from 'next/server'

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
  const modifiedby = 0

  try {
    const reqBody = await req.json()
    const { id } = reqBody
    const db = await createConnection()

    const sql = `SELECT * FROM hr_appraisal_configarations WHERE aprconid=?`

    const [rows] = await db.query(sql, [id])

    const [apprisalAccesser] = await db.query(
      `SELECT employee_type_name,employee_type FROM hr_module_employee_type WHERE employee_type IN(2,3) ORDER BY employee_type ASC`
    )

    const [apprisalModes] = await db.query(
      `SELECT apprisal_mode_id, parrtent_id, appraisal_name FROM hr_appraisal_mode WHERE parrtent_id=0 ORDER BY apprisal_mode_id ASC`
    )

    const [apprisalSubModes] = await db.query(
      `SELECT apprisal_mode_id, parrtent_id, appraisal_name FROM hr_appraisal_mode WHERE parrtent_id>0 ORDER BY apprisal_mode_id ASC`
    )

    const [employees] = await db.query(
      `SELECT id, prefix, firstname, lastname, employee_Id, emp_sap_id, role_type, email, business_unit, department, job_title, is_active FROM hr_employees WHERE is_active='1'`
    )

    return NextResponse.json({
      success: true,
      itemDetails: rows, // Return first row if exists
      apprisalAccesser: apprisalAccesser,
      apprisalModes: apprisalModes,
      apprisalSubModes: apprisalSubModes,
      employees: employees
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
